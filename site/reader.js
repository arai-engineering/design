const find = selector => document.querySelector(selector);
const amount = find("#amount");
const artwork = find(".print");
const compare = find(".compare");
const image = find(".proof");
const enlarge = find(".enlarge");

function reveal() {
  const value = amount.value + "%";
  artwork.style.setProperty("--colour", value);
  artwork.classList.toggle("split", amount.valueAsNumber > 0 && amount.valueAsNumber < 100);
  amount.setAttribute("aria-valuetext", value + (document.documentElement.lang === "en" ? " colour" : " en color"));
}

function imageReady() {
  if (image.naturalWidth) {
    compare.hidden = false;
    reveal();
  } else {
    artwork.classList.add("missing");
    find(".print-tools").hidden = true;
  }
}

amount.addEventListener("input", reveal);
for (const button of compare.querySelectorAll("button")) {
  button.addEventListener("click", () => {
    amount.value = button.dataset.value;
    reveal();
  });
}
window.addEventListener("pageshow", reveal);
if (image.complete) imageReady();
else {
  image.addEventListener("load", imageReady, { once: true });
  image.addEventListener("error", imageReady, { once: true });
}

const reader = find("#reader");
const detail = find("#detail");
if (typeof reader.showModal === "function") {
  const story = find("#story");
  const read = find("#read");
  const smaller = find("#smaller");
  const larger = find("#larger");
  let size = 100;
  const resize = delta => {
    size += delta;
    smaller.disabled = size <= 80;
    larger.disabled = size >= 200;
    story.style.setProperty("--type-size", size + "%");
    find("#size").value = size + "%";
  };
  smaller.addEventListener("click", () => resize(-20));
  larger.addEventListener("click", () => resize(20));

  reader.append(story);
  find(".reading-tools").hidden = false;
  read.setAttribute("aria-haspopup", "dialog");
  read.addEventListener("click", event => {
    event.preventDefault();
    reader.showModal();
  });
  if (location.hash === "#story") reader.showModal();

  // Reuse the same input and images so the enlarged print keeps the exact split.
  enlarge.setAttribute("aria-haspopup", "dialog");
  enlarge.addEventListener("click", event => {
    event.preventDefault();
    detail.append(artwork, compare);
    detail.showModal();
  });
  detail.addEventListener("close", () => {
    find(".mount").append(artwork);
    enlarge.before(compare);
  });
  for (const dialog of [reader, detail]) {
    dialog.querySelector(".close-dialog").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  }
}
