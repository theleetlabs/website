// The letters at the bottom of every page. Drag one, brush past them or tap, and they spring back.
// Playing with them shows a message that points to the fonts.
{
  const mark = document.querySelector(".wordmark"), toast = document.getElementById("toast");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  mark.querySelectorAll("span").forEach(word => {
    word.innerHTML = [...word.textContent].map(c => `<b>${c}</b>`).join("");
  });
  const letters = [...mark.querySelectorAll("b")].map(el => ({ el, x: 0, y: 0, vx: 0, vy: 0 }));
  let held = null, frame = 0, closed = false, timer = 0;
  const brushed = new Set();

  function move(now) {
    let busy = false;
    letters.forEach((l, i) => {
      if (held && held.i === i) { l.x = held.x; l.y = held.y; l.vx = l.vy = 0; busy = true; }
      else {
        // Neighbours follow the held letter a little
        const pull = held ? .4 ** Math.abs(held.i - i) * .7 : 0;
        l.vx = (l.vx + ((held ? held.x * pull : 0) - l.x) * .09) * .86;
        l.vy = (l.vy + ((held ? held.y * pull : 0) - l.y) * .09) * .86;
        l.x += l.vx; l.y += l.vy;
        if (Math.abs(l.x) + Math.abs(l.y) + Math.abs(l.vx) + Math.abs(l.vy) > .1) busy = true;
        else l.x = l.y = l.vx = l.vy = 0;
      }
      l.el.style.transform = l.x || l.y ? `translate(${l.x.toFixed(1)}px,${l.y.toFixed(1)}px) rotate(${(l.x * .12).toFixed(1)}deg)` : "";
    });
    frame = busy ? requestAnimationFrame(move) : 0;
  }
  const wake = () => { if (!frame && !still) frame = requestAnimationFrame(move); };

  function hop(i, power) {
    letters.forEach((l, j) => { l.vy -= power * .5 ** Math.abs(i - j); });
    wake();
  }

  function tell() {
    if (closed || toast.classList.contains("on")) return;
    toast.innerHTML = `<p>You're playing with Leet Grid, one of our free fonts. <a href="https://github.com/theleetlabs/leet-type">Check out the fonts repo</a></p><button type="button" aria-label="Close">×</button>`;
    toast.querySelector("button").onclick = () => { closed = true; hide(); };
    toast.classList.add("on");
    wait();
  }
  const hide = () => { clearTimeout(timer); toast.classList.remove("on"); };
  const wait = () => { clearTimeout(timer); timer = setTimeout(hide, 10000); };
  // Don't take the message away while someone is on it
  ["pointerenter", "focusin"].forEach(e => toast.addEventListener(e, () => clearTimeout(timer)));
  ["pointerleave", "focusout"].forEach(e => toast.addEventListener(e, wait));

  letters.forEach((l, i) => {
    l.el.addEventListener("pointerdown", e => {
      held = { i, x: l.x, y: l.y, startX: e.clientX - l.x, startY: e.clientY - l.y, far: 0 };
      l.el.setPointerCapture(e.pointerId);
      l.el.classList.add("held");
      if (!still) wake();
      tell();
    });
    l.el.addEventListener("pointermove", e => {
      if (!held || held.i !== i) return;
      held.x = e.clientX - held.startX;
      held.y = e.clientY - held.startY;
      held.far = Math.max(held.far, Math.hypot(held.x, held.y));
    });
    const drop = () => {
      if (!held || held.i !== i) return;
      const tap = held.far < 6;
      held = null;
      l.el.classList.remove("held");
      if (tap) hop(i, l.el.offsetHeight * .14);
    };
    l.el.addEventListener("pointerup", drop);
    l.el.addEventListener("pointercancel", drop);
    // Brushing past with a mouse
    l.el.addEventListener("pointerenter", e => {
      if (held || e.pointerType !== "mouse") return;
      l.vx += Math.max(-14, Math.min(14, e.movementX || 0));
      l.vy += Math.max(-14, Math.min(14, e.movementY || 0));
      wake();
      brushed.add(i);
      if (brushed.size > 3) tell();
    });
  });
  // From the keyboard, a wave runs through the letters
  mark.addEventListener("click", e => {
    if (e.detail) return;
    letters.forEach((l, i) => setTimeout(() => { l.vy -= l.el.offsetHeight * .1; wake(); }, i * 45));
    tell();
  });
}
