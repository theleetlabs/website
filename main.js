// Leet Type gallery. Without this, each picture is a plain link to its full size.
{
  const links = [...document.querySelectorAll("#gallery a")];
  const viewer = document.getElementById("viewer");
  const big = viewer.querySelector("img");
  let at = 0;

  function show(i) {
    at = (i + links.length) % links.length;
    big.src = links[at].href;
    big.alt = links[at].querySelector("img").alt;
    viewer.querySelector("p").textContent = links[at].parentElement.querySelector("figcaption").textContent;
  }

  links.forEach((a, i) => a.addEventListener("click", e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // let people open it in a new tab
    e.preventDefault();
    show(i);
    viewer.showModal();
  }));
  viewer.addEventListener("click", e => {
    const { step } = e.target.dataset;
    if (step) show(at + Number(step));
    else if (e.target === viewer || "close" in e.target.dataset) viewer.close();
  });
  viewer.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") show(at - 1);
    if (e.key === "ArrowRight") show(at + 1);
  });
}

// Leet Type playground
{
  const samples = {
    Grid: { size: 112, text: "Player 1 ready" },
    Sans: { size: 44, text: "Type anything you like here. Try a sentence with accents, like “Łódź” or “São Paulo”, and see how it reads." },
    Mono: { size: 22, text: "for (let lap = 1; lap <= 3; lap++) {\n  race.start({ lap, rain: lap === 3 });\n}\n\n┌─────┬──────┐\n│ Lap │ Rain │\n├─────┼──────┤\n│   3 │ yes  │\n└─────┴──────┘" },
  };
  const $ = id => document.getElementById("play" + id);
  const form = $(""), box = $("-text"), size = $("-size"), note = $("-note");
  let edited = false;
  const chosen = () => form.querySelector("[name=font]:checked");

  function fit() {
    const { value: font, dataset } = chosen();
    // Big sizes shrink on small screens; text sizes stay as they are.
    const fit = size.value > 48 ? Math.max(48 / size.value, Math.min(1, box.clientWidth / 1100)) : 1;
    box.style.setProperty("--fit", fit);
    box.style.setProperty("--size", size.value);
    $("-px").textContent = Math.round(size.value * fit) + " px";
    box.style.height = "auto";
    box.style.height = box.scrollHeight + "px";

    // data-has lists the font's code points as hex ranges, from its coverage.json.
    const has = dataset.has.split(" ").map(r => r.split("-").map(n => parseInt(n, 16)));
    const inFont = ch => ch === "\n" || has.some(([from, to = from]) => ch.codePointAt(0) >= from && ch.codePointAt(0) <= to);
    const missing = [...new Set(box.value.normalize("NFC"))].filter(ch => !inFont(ch));
    const text = missing.length
      ? `Leet ${font} doesn't have ${missing.slice(0, 5).join(" ")}${missing.length > 5 ? " and others" : ""}, so your device is using another font there.` : "";
    if (note.textContent !== text) note.textContent = text;
  }

  function pick() {
    const font = chosen().value;
    box.className = "f-" + font.toLowerCase();
    box.wrap = font === "Mono" ? "off" : "soft";
    $("-weights").hidden = font !== "Mono"; // the other fonts only have Regular
    size.value = samples[font].size;
    if (!edited) box.value = samples[font].text; // keep what the visitor typed
    fit();
  }

  form.addEventListener("submit", e => e.preventDefault());
  function setWeight(value) {
    form.querySelector(`[name=weight][value="${value}"]`).checked = true;
    box.style.setProperty("--weight", value);
  }

  form.querySelectorAll("[name=font]").forEach(r => r.addEventListener("change", pick));
  form.querySelectorAll("[name=weight]").forEach(r => r.addEventListener("change", () => setWeight(r.value)));
  box.addEventListener("input", () => { edited = true; fit(); });
  size.addEventListener("input", fit);
  $("-reset").onclick = () => { edited = false; setWeight(400); pick(); };
  $("-theme").onclick = () => {
    const light = form.dataset.theme !== "light";
    form.dataset.theme = light ? "light" : "dark";
    $("-theme").textContent = light ? "Dark background" : "Light background";
  };
  addEventListener("resize", fit);
  document.fonts.ready.then(fit);
  setWeight(form.querySelector("[name=weight]:checked").value); // browsers restore choices on reload
  pick();
}
