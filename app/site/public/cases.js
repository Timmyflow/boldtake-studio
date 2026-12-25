(() => {
  const picker = document.querySelector(".picker");
  if (picker) {
    const choices = picker.querySelector("select"),
      collection = document.querySelector(".collection");
    const modes = [...picker.querySelectorAll("button")];
    picker.hidden = false;
    function select(value, mode) {
      choices.value = value;
      const filter = choices.value;
      const list = mode === "list";
      collection.classList.toggle("list", list);
      modes.forEach((b) =>
        b.setAttribute(
          "aria-pressed",
          b.dataset.mode === (list ? "list" : "grid"),
        ),
      );
      for (const item of collection.children)
        item.hidden = !!filter && filter !== item.dataset.sector;
      history.replaceState({ filter, list }, "");
    }
    select(history.state?.filter || "", history.state?.list ? "list" : "grid");
    choices.onchange = () =>
      select(
        choices.value,
        collection.classList.contains("list") ? "list" : "grid",
      );
    modes.forEach(
      (b) => (b.onclick = () => select(choices.value, b.dataset.mode)),
    );
  }
  const video = document.querySelector("video[data-work]");
  if (!video) return;
  const shots = document.querySelector(".timestamps");
  shots.hidden = false;
  let pending = null;
  const sync = () => {
    let current = shots.firstElementChild;
    for (const btn of shots.children) {
      if (video.currentTime >= Number(btn.dataset.sec) - 0.04) current = btn;
    }
    if (current.hasAttribute("aria-current")) return;
    for (const btn of shots.children) btn.removeAttribute("aria-current");
    current.setAttribute("aria-current", "true");
  };
  function jump() {
    if (pending !== null && video.readyState >= 1) {
      video.currentTime = pending;
      pending = null;
    }
  }
  for (const btn of shots.children) {
    btn.onclick = () => {
      pending = Number(btn.dataset.sec);
      jump();
      video.play().catch(() => {});
      if (video.getBoundingClientRect().top < 0)
        video.scrollIntoView({
          block: "nearest",
          behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
            ? "instant"
            : "smooth",
        });
    };
  }
  video.addEventListener("loadedmetadata", jump);
  const shot = /^#shot-([1-3])$/.exec(location.hash);
  if (shot && shots.children[shot[1] - 1]) {
    pending = Number(shots.children[shot[1] - 1].dataset.sec);
    jump();
  }
  video.addEventListener("timeupdate", sync);
  sync();
})();
