/*
 * you.js — helper layer for me.js
 * Loaded before me.js. Provides every identifier used by the song-code.
 */
(() => {
  const output = () => document.querySelector("#consoleOutput");

  function log(message, kind = "") {
    const target = output();
    if (!target) return;
    const line = document.createElement("p");
    if (kind) line.className = kind;
    line.textContent = "> " + message;
    target.appendChild(line);
    target.scrollTop = target.scrollHeight;
  }

  function describe(value) {
    if (value === me) return "me";
    if (value === you) return "you";
    if (value && value.kind === "loving") return `loving ${describe(value.person)}`;
    if (value && value.kind === "of") return `of ${describe(value.person)}`;
    return String(value);
  }

  const me = {
    name: "me",
    wannaSeeIt: () => ({ in: place => (log(`me wants to see it in ${place}.`), true) }),
    feel: thing => log(`me feels ${thing}.`),
    wasMadeFor: other => log(`me was made for ${describe(other)}.`),
    cantGetEnough: (thing, endearment) => log(`me can't get enough ${describe(thing)}${endearment ? " " + endearment : ""}.`),
    cantGiveItAll: () => ({ to: (other, endearment) => log(`me can't give it all to ${describe(other)}${endearment ? " " + endearment : ""}.`) }),
    love: other => log(`me loves ${describe(other)}.`)
  };

  const you = {
    name: "you",
    wereMadeFor: other => log(`you were made for ${describe(other)}.`),
    love: other => log(`you love ${describe(other)}.`)
  };

  const your = { eyes: "your eyes" };
  const the = { magic: "the magic" };
  const something = {
    drives: person => ({
      wild: () => log(`something drives ${describe(person)} wild.`)
    })
  };
  const we = {
    makeItAll: () => ({
      comeTrue: () => log("we make it all come true.")
    })
  };
  const baby = "baby";

  function loving(person) { return { kind: "loving", person }; }
  function of(person) { return { kind: "of", person }; }
  function can(person) {
    return {
      getEnoughOf: other => (log(`can ${describe(person)} get enough of ${describe(other)}?`), true),
      giveItAllTo: other => (log(`can ${describe(person)} give it all to ${describe(other)}?`), true)
    };
  }
  function track(artist, title, subtitle) {
    log(`Now playing: ${artist} — ${title} ${subtitle}`, "accent");
  }

  Object.assign(window, {
    i: me, me, you, your, the, something, we, baby,
    loving, of, can, track
  });

  // Scripts are deferred, so the document and button already exist here.
  // Attach directly instead of waiting for DOMContentLoaded (which can make
  // the button handler miss its event in some preview environments).
  const button = document.querySelector("#runButton");
  if (button) {
    button.addEventListener("click", () => {
      const stage = document.querySelector("#stage");
      const status = document.querySelector("#consoleStatus");
      const footer = document.querySelector("#footerStatus");
      const target = output();

      if (status) status.textContent = "RUNNING";
      if (stage) stage.classList.add("active");
      const mergeLabel = document.querySelector("#mergeLabel");
      if (mergeLabel) mergeLabel.textContent = "ME + YOU · IN SYNC";

      // Keep the output from tonight() and andTonight() visible.
      log("Continuing the song…", "dim");

      try {
        const run = name => {
          const fn = window[name];
          if (typeof fn !== "function") {
            throw new Error(`${name}() was not found. Check that me.js loaded after you.js.`);
          }
          fn();
        };

        run("chorus");
        run("enough");
        run("giveItAll");

        log("Both files are working together.", "success");
        if (status) status.textContent = "SUCCESS";
        if (footer) footer.textContent = "0 conflicts · helpers supplied by you.js";
      } catch (error) {
        log(`JavaScript error: ${error.message}`, "error");
        if (status) status.textContent = "ERROR";
      }
    });
  } else {
    log("Run button not found — check index.html.", "error");
  }

  const trackAudio = document.querySelector("#trackAudio");
  const muteButton = document.querySelector("#muteButton");

  if (trackAudio && muteButton) {
    const muteIcon = muteButton.querySelector(".mute-icon");
    const muteText = muteButton.querySelector(".mute-text");

    const updateMuteButton = () => {
      const muted = trackAudio.muted;
      if (muteIcon) muteIcon.textContent = muted ? "🔇" : "🔊";
      if (muteText) muteText.textContent = muted ? "Unmute" : "Mute";
      muteButton.setAttribute("aria-label", muted ? "Geluid inschakelen" : "Geluid dempen");
      muteButton.setAttribute("aria-pressed", String(muted));
    };

    muteButton.addEventListener("click", async () => {
      trackAudio.muted = !trackAudio.muted;
      try {
        await trackAudio.play();
      } catch (error) {
        log("Het nummer kon niet worden afgespeeld.", "error");
      }
      updateMuteButton();
    });

    trackAudio.play().catch(() => {
      // Browsers can require a user gesture before starting an audible track.
    });
    updateMuteButton();
  }
})();
