import createElement from "./createElement.mjs";
import { body } from "./index.mjs";
import SearchModal from "./SearchModal.mjs";

let isModalOpen = false;

function Main() {
  const main = createElement("div", "main", body);

  const container = createElement("div", "container", main);
  container.classList.add("container-main");

  const filterTablet = createElement("div", "main__filter_tablet", container);
  const filterTabletText = createElement(
    "p",
    "main__filter-text_tablet",
    filterTablet
  );
  filterTabletText.innerText = "ФОТОТЕХНИКА";
  const filterTabletIcon = createElement(
    "img",
    "main__filter-icon_tablet",
    filterTablet
  );
  filterTabletIcon.setAttribute("alt", "Filter");
  filterTabletIcon.setAttribute("src", "./assets/img/filter.png");

  filterTabletIcon.addEventListener("click", () => {
    body.append(SearchModal());
    isModalOpen = true;
    document.body.style.overflow = "hidden";

    const close = document.querySelector(".close_modal");

    close.addEventListener("click", () => {
      const background = document.querySelector(".background_modal");
      background.remove();
      isModalOpen = false;
      document.body.style.overflow = "";
    });
  });

  const filter = createElement("div", "main__filter", container);

  const inputs = createElement("div", "main__inputs", filter);

  const inputWrapper = createElement("div", "filter-wrapper-logo", inputs);

  const inputLogo = createElement("div", "filter__logo", inputWrapper);
  const inputLogoText = createElement("p", "filter__logo-text", inputLogo);
  inputLogoText.innerText = "Любого логотипа";
  const optionsWrapper = createElement("div", "options-wrapper", inputWrapper);
  const logos = [
    "Компакт-камера",
    "Беззеркальная",
    "Зеркальная",
    "Среднеформатная",
  ];
  for (let i = 0; i < logos.length; i += 1) {
    const option = createElement("div", "option", optionsWrapper);
    const optionText = createElement("p", "option-text", option);
    optionText.innerText = logos[i];
  }

  const inputWrapperBrand = createElement("div", "filter-wrapper", inputs);
  const inputBrand = createElement("div", "filter__brand", inputWrapperBrand);
  const inputBrandText = createElement("p", "filter__brand-text", inputBrand);
  inputBrandText.innerText = "Любого бренда";
  const listBrand = createElement(
    "div",
    "filter__brand-list",
    inputWrapperBrand
  );
  const optionsBrand = [
    "Canon",
    "Nikon",
    "Sony",
    "Fujifilm",
    "Samsung",
    "Olympus",
  ];
  for (let i = 0; i < optionsBrand.length; i += 1) {
    const optionBrand = createElement("div", "option", listBrand);
    const optionBrandText = createElement(
      "p",
      "option-brand-text",
      optionBrand
    );
    optionBrandText.innerText = optionsBrand[i];
  }

  const filterCostWrapper = createElement("div", "filter-cost-wrapper", filter);

  const costFrom = createElement("div", "filter__cost-from", filterCostWrapper);

  const labelCostFrom = createElement("label", "from__label", costFrom);
  labelCostFrom.setAttribute("for", "from");
  labelCostFrom.innerText = "ПО ЦЕНЕ";

  const costField = createElement("div", "cost-field__from", costFrom);

  const costFieldInput = createElement(
    "input",
    "cost-field-input__from",
    costField
  );
  costFieldInput.setAttribute("id", "from");
  costFieldInput.setAttribute("placeholder", "500 000");
  costFieldInput.setAttribute("value", "500 000");

  const costTo = createElement("div", "filter__cost-to", filterCostWrapper);

  const labelCostTo = createElement("label", "to__label", costTo);
  labelCostTo.setAttribute("for", "to");
  labelCostTo.innerText = "РУБЛЕЙ";

  const costFieldTo = createElement("div", "cost-field__to", costTo);

  const costFieldInputTo = createElement(
    "input",
    "cost-field-input__to",
    costFieldTo
  );
  costFieldInputTo.setAttribute("id", "to");
  costFieldInputTo.setAttribute("placeholder", "25 000 000");
  costFieldInputTo.setAttribute("value", "25 000 000");

  const items = createElement("div", "main__items", container);

  const mainItem = createElement("div", "main__main-item", items);
  const imgWrapper = createElement("div", "main__img-wrapper", mainItem);
  const mainItemImg = createElement("img", "main__main-img", imgWrapper);
  mainItemImg.setAttribute("alt", "Main image");
  mainItemImg.setAttribute("src", "./assets/img/camera-img.png");
  mainItemImg.setAttribute("width", "250");
  mainItemImg.setAttribute("height", "250");
  const mainItemDesc = createElement("div", "main__main-desc", mainItem);
  const mainItemTitle = createElement("h2", "main__main-title", mainItemDesc);
  mainItemTitle.innerText = "Canon EOS 5D Mark III Body";
  const mainItemDescription = createElement(
    "p",
    "main__main-description",
    mainItemDesc
  );
  mainItemDescription.innerText =
    "Полнокадровая цифровая зеркальная камера, предназначенная для опытных любителей профессиональных фотографов и видеооператоров. Преемник успешной модели EOS 5D Mark II. Фотоаппарат имеет 22.3 Мп. CMOS-сенсор размером 36х24 мм, 14-битный процессор DIGIC 5+, 61-точечный автофокус.";
  const mainItemPrevCost = createElement(
    "p",
    "main__main-prev-cost",
    mainItemDesc
  );
  mainItemPrevCost.innerText = "4 400,00 руб.";
  const mainItemTotalCost = createElement(
    "div",
    "main__main-total-cost",
    mainItemDesc
  );
  const mainItemTotalCostText = createElement(
    "p",
    "main__main-total-cost-text",
    mainItemTotalCost
  );
  mainItemTotalCostText.innerText = "3 200,00 руб.";
  const mainItemTotalCostBasket = createElement(
    "img",
    "main__main-total-cost-img",
    mainItemTotalCost
  );
  mainItemTotalCostBasket.setAttribute("alt", "Icon Basket");
  mainItemTotalCostBasket.setAttribute(
    "src",
    "./assets/img/basket-icon-red.png"
  );

  const COUNT_ITEMS = 10;

  for (let i = 0; i < COUNT_ITEMS; i += 1) {
    const item = createElement("div", "main__item", items);
    const imgWrapper = createElement("div", "img-wrapper", item);
    const itemImg = createElement("img", "main__img", imgWrapper);
    itemImg.setAttribute("alt", "Image");
    itemImg.setAttribute("src", "./assets/img/camera-img.png");
    itemImg.setAttribute("width", "160");
    itemImg.setAttribute("height", "160");
    const itemDesc = createElement("div", "main__desc", item);
    const itemTitle = createElement("h2", "main__title", itemDesc);
    itemTitle.innerText = "Canon EOS 5D Mark III Body";
    const itemDescription = createElement("p", "main__description", itemDesc);
    if (i === 4) {
      itemDescription.innerText =
        "Полно кадловая цифровая зеркальная камера, предназначенная для опытных любителей.";
    } else if (i === 5) {
      itemDescription.innerText = "Полнокадровая цифровая зеркальная камера.";
    } else {
      itemDescription.innerText =
        "Полнокадровая цифровая зеркальная камера, предназначенная для опытных любителей, профессиональных фотографов.";
    }

    const itemTotalCost = createElement("div", "main__total-cost", itemDesc);
    const itemTotalCostText = createElement(
      "p",
      "main__total-cost-text",
      itemTotalCost
    );
    itemTotalCostText.innerText = "3 200,00 руб.";
    const itemTotalCostBasket = createElement(
      "img",
      "main__total-cost-img",
      itemTotalCost
    );
    itemTotalCostBasket.setAttribute("alt", "Icon Basket");
    itemTotalCostBasket.setAttribute("src", "./assets/img/basket-icon.png");
  }
  return main;
}

export default Main;
