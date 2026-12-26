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
