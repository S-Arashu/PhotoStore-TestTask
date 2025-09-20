import BurgerMenu from "./BurgerMenu.mjs";
import createElement from "./createElement.mjs";
import { body } from "./index.mjs";

export let isOpen = false;

function Header() {
  const header = createElement("div", "header", body);

  const headerContainer = createElement("div", "container", header);
  headerContainer.classList.add("header-container");

  const burger = createElement("div", "burger-menu", headerContainer);
  const BURGER = 3; /* count of lines in burger */
  for (let i = 0; i < BURGER; i += 1) {
    const line = createElement("span", "burger-item", burger);
  }

  burger.addEventListener("click", () => {
    if (isOpen === false) {
      header.after(BurgerMenu());
      isOpen = true;
    } else {
      const burger = document.querySelector(".burger");
      burger.remove();
      isOpen = false;
    }
  });

  const logo = createElement("h1", "header__logo", headerContainer);
  logo.innerText = "Логотип";

  const phone = createElement("a", "header__phone", headerContainer);
  phone.setAttribute("href", "tel:88007775050");
  phone.innerText = "8 800 777 50 50";

  const div = createElement("div", "search__wrapper", headerContainer);

  const icon = createElement("img", "header__img", div);
  icon.setAttribute("alt", "");
  icon.setAttribute("src", "./assets/img/search-icon.png");

  const search = createElement("input", "header-search", div);
  search.setAttribute("type", "search");
  search.setAttribute("name", "search");
  search.setAttribute("placeholder", "Поиск товаров");

  const iconBasket = createElement(
    "img",
    "header__img-basket",
    headerContainer
  );
  iconBasket.setAttribute("alt", "");
  iconBasket.setAttribute("src", "./assets/img/basket-icon-white.png");

  const a = createElement("a", "header__text", headerContainer);
  a.innerText = "Доставка и оплата";
  a.setAttribute("href", "##");

  return header;
}

export default Header;
