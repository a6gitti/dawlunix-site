/* Play the showcase clip unless the visitor asked for less motion.
   Without this script, or with reduced motion, the poster frame stays put.
   The clip carries the demo's own audio; autoplay stays muted (browser
   policy), and the sound button unmutes it on a click. */
(function () {
  var video = document.getElementById("showcase-video");
  if (!video || !window.matchMedia) return;

  var query = window.matchMedia("(prefers-reduced-motion: reduce)");
  var soundButton = document.getElementById("showcase-sound");
  var soundOn = false;

  function still() {
    video.autoplay = false;
    video.removeAttribute("autoplay");
    video.controls = true;
    video.pause();
    if (video.currentTime > 0) {
      video.preload = "none";
      video.load();
    } else {
      video.preload = "none";
    }
    if (soundButton) soundButton.hidden = true;
  }

  function play() {
    video.controls = false;
    video.muted = true;
    video.loop = true;
    video.preload = "auto";
    video.autoplay = true;
    var pending = video.play();
    if (pending && pending.catch) {
      pending.catch(function () {
        video.controls = true;
      });
    }
  }

  function apply() {
    if (query.matches) still();
    else play();
  }

  if (soundButton) {
    soundButton.addEventListener("click", function () {
      if (soundOn) {
        video.muted = true;
        soundButton.textContent = "Play with sound";
        soundOn = false;
      } else {
        video.muted = false;
        video.controls = false;
        video.loop = true;
        video.preload = "auto";
        video.currentTime = 0;
        var pending = video.play();
        if (pending && pending.catch) {
          pending.catch(function () {
            video.controls = true;
          });
        }
        soundButton.textContent = "Mute";
        soundOn = true;
      }
    });
  }

  apply();
  if (query.addEventListener) query.addEventListener("change", apply);
  else if (query.addListener) query.addListener(apply);
})();
