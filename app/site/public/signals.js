// Local events for the player and brief. Aggregate counts on the live domain only.
(() => {
  const layer = (window.dataLayer ||= []);
  if (location.hostname === "boldtake.studio" && !navigator.webdriver &&
      navigator.doNotTrack !== "1" && !navigator.globalPrivacyControl) {
    import("/counts.js").then(m => m.setup()).catch(() => {});
  }
  const video = document.querySelector("#player video,video[data-work]");
  let work, started, watched;
  function emit(event, id = work) {
    const detail = id ? { event, work_id: id } : { event };
    layer.push(detail);
    document.dispatchEvent(new CustomEvent("studio-action", { detail }));
  }
  function view(id) {
    work = id;
    started = watched = false;
    emit("project_open");
  }
  document.addEventListener("work-open", (e) => view(e.detail));
  if (video?.dataset.work) view(video.dataset.work);
  video?.addEventListener("playing", () => {
    if (!started && work) {
      emit("video_start");
      started = true;
    }
  });
  function progress() {
    if (
      !started ||
      watched ||
      !Number.isFinite(video.duration) ||
      !video.duration
    )
      return;
    let seen = 0;
    for (let i = 0; i < video.played.length; i++)
      seen += video.played.end(i) - video.played.start(i);
    if (seen >= video.duration * 0.75) {
      watched = true;
      emit("video_75");
    }
  }
  video?.addEventListener("timeupdate", progress);
  video?.addEventListener("ended", progress);
  const form = document.querySelector("#contact form");
  const chosen = () => form?.dataset.work || null;
  if (form) {
    let entered = false;
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        if (!entered && entries.some((e) => e.isIntersecting)) {
          entered = true;
          emit("brief_view", chosen());
          observer.disconnect();
        }
      });
      observer.observe(form);
    }
    form.addEventListener(
      "input",
      () => {
        if (!entered) {
          entered = true;
          emit("brief_view", chosen());
        }
        emit("brief_start", chosen());
      },
      { once: true },
    );
    form
      .querySelector("#send")
      .addEventListener("click", () => emit("telegram_open", chosen()));
  }
})();
