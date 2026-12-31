// The addresses behind the game buttons, kept in one place. Change them here and every page follows.
const links = {
  senetDemo: "https://sunboatgames.itch.io/place-of-truth-senet",            // the free browser demo
  senetFull: "https://sunboatgames.itch.io/place-of-truth-senet/purchase",   // the full game
  countTrial: "https://sunboatgames.itch.io",                                // the free trial of The Count: put its own page here
};
for (const button of document.querySelectorAll("[data-link]")) {
  button.href = links[button.dataset.link];
}

// The five boards of Senet: one picture at a time, chosen by its name. Without this script all five are shown.
const boards = document.querySelector("#boards");
if (boards) {
  const pictures = [...boards.querySelectorAll("figure")];
  const tabs = boards.querySelector(".tabs");
  const show = (chosen) => {
    pictures.forEach((picture, index) => { picture.hidden = index !== chosen; });
    [...tabs.children].forEach((tab, index) => tab.setAttribute("aria-pressed", index === chosen));
  };
  pictures.forEach((picture, index) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.textContent = picture.dataset.name;
    tab.addEventListener("click", () => show(index));
    tabs.append(tab);
  });
  tabs.hidden = false;
  show(0);
}
