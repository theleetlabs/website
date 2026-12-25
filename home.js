const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

// The headline and its size slider. Shrinking the headline fills the space around it with copies.
{
  const SMALLEST = 14;
  const stage = document.getElementById("stage"), wall = stage.querySelector(".wall");
  const phrase = wall.querySelector(".phrase"), slider = document.getElementById("size");
  const out = document.querySelector("#sizer output");
  let full, wide, tall, frame = 0;

  function measure() {
    full = parseFloat(getComputedStyle(stage).fontSize);
    stage.style.setProperty("--z", 1);
    // In ems, including the gaps set in style.css
    wide = phrase.getBoundingClientRect().width / full + .4;
    tall = phrase.getBoundingClientRect().height / full + .3;
    draw();
  }

  function draw() {
    const px = SMALLEST * (full / SMALLEST) ** (slider.value / 100);
    const z = px / full;
    const cols = z > .995 ? 1 : Math.ceil(stage.clientWidth / (wide * px));
    const rows = z > .995 ? 1 : Math.ceil(stage.clientHeight / (tall * px));
    const need = cols * rows;
    while (wall.children.length < need) {
      const copy = document.createElement("span");
      copy.className = "phrase";
      copy.setAttribute("aria-hidden", "true");
      copy.innerHTML = phrase.innerHTML;
      wall.append(copy);
    }
    while (wall.children.length > need) wall.lastChild.remove();
    stage.style.setProperty("--z", z);
    stage.style.setProperty("--cols", cols);
    stage.style.setProperty("--copies", Math.min(1, (1 - z) / .15));
    out.textContent = Math.round(px) + " px";
    slider.setAttribute("aria-valuetext", out.textContent);
  }

  document.getElementById("sizer").hidden = false;
  slider.value = 100;
  slider.addEventListener("input", () => { cancelAnimationFrame(frame); draw(); });
  slider.addEventListener("pointerdown", () => cancelAnimationFrame(frame));
  addEventListener("resize", measure);

  document.fonts.ready.then(() => {
    measure();
    if (still) return;
    // One opening move, which also shows what the slider does
    const start = performance.now(), from = 30, time = 1300;
    const step = now => {
      const t = Math.min(1, Math.max(0, now - start) / time);
      slider.value = from + (100 - from) * (t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
      draw();
      if (t < 1) frame = requestAnimationFrame(step);
    };
    step(start);
  });
}

// Leet Grid: a lap timer
{
  const face = document.getElementById("timer"), go = document.getElementById("timer-go");
  let ms = 58310, last = 0, frame = 0;
  const tick = now => {
    ms = (ms + now - last) % 600000;
    last = now;
    const s = Math.floor(ms / 1000);
    face.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}.${String(Math.floor(ms % 1000 / 10)).padStart(2, "0")}`;
    frame = requestAnimationFrame(tick);
  };
  go.addEventListener("click", () => {
    if (frame) { cancelAnimationFrame(frame); frame = 0; }
    else { last = performance.now(); frame = requestAnimationFrame(tick); }
    go.textContent = frame ? "Stop the timer" : "Start the timer";
  });
}

// Leet Mono: weights
{
  const code = document.getElementById("code"), weights = document.getElementById("weights");
  const set = () => { code.style.fontWeight = weights.querySelector(":checked").value; };
  weights.addEventListener("change", set);
  set(); // browsers restore choices on reload
}

// Leet Sans: hello in a few languages
{
  const words = [["Cześć!", "pl", "Polish"], ["Dobrý den!", "cs", "Czech"], ["¡Buenas!", "es", "Spanish"], ["Olá!", "pt", "Portuguese"], ["Günaydın!", "tr", "Turkish"]];
  const hello = document.getElementById("hello"), go = document.getElementById("hello-go");
  let at = 0;
  go.addEventListener("click", () => {
    at = (at + 1) % words.length;
    [hello.textContent, hello.lang] = words[at];
    go.textContent = "Say it in " + words[(at + 1) % words.length][2];
  });
}
