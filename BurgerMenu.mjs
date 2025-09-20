import createElement from "./createElement.mjs";
import { body } from "./index.mjs";

function BurgerMenu() {
  const burger = createElement("div", "burger", body);

  const container = createElement("div", "container", burger);
  container.classList.add("burger-container");

  const items = [
    "МОБИЛЬНЫЕ ТЕЛЕФОНЫ",
    "ПЛАНШЕТЫ",
    "ФОТОТЕХНИКА",
    "НОУТБУКИ",
    "ТЕЛЕВИЗОРЫ",
  ];
  for (let i = 0; i < items.length; i += 1) {
    const option = createElement("div", "option", container);
    option.classList.add("burger-option");
    const optionText = createElement("p", "option-text", option);
    optionText.classList.add("burger-option-text");
    optionText.innerText = items[i];
  }

  return burger;
}

export default BurgerMenu;
