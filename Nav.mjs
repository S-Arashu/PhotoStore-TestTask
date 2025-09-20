import createElement from "./createElement.mjs";
import { body } from "./index.mjs";

const NAV = [
  "МОБИЛЬНЫЕ ТЕЛЕФОНЫ",
  "ПЛАНШЕТЫ",
  "ФОТОТЕХНИКА",
  "НОУТБУКИ",
  "ТЕЛЕВИЗОРЫ",
];

function Nav() {
  const nav = createElement("div", "nav", body);

  const container = createElement("div", "container", nav);
  container.classList.add("container-nav");

  const navigation = createElement("div", "nav__wrapper", container);
  const ul = createElement("ul", "nav__list", navigation);

  for (let i = 0; i < NAV.length; i += 1) {
    const elem = createElement("li", "nav__elem", ul);
    const link = createElement("a", "nav__link", elem);
    link.setAttribute("href", "##");
    link.innerText = `${NAV[i]}`;
  }

  const basket = createElement("div", "nav__basket", container);

  const img = createElement("div", "basket__img", basket);
  img.setAttribute("alt", "");
  // img.setAttribute("src", "./assets/img/basket-icon-white.png");

  const basketTitle = createElement("p", "basket__title", basket);
  basketTitle.innerText = "КОРЗИНА";

  return nav;
}

export default Nav;
