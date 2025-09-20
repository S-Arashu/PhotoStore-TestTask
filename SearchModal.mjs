import createElement from "./createElement.mjs";
import { body } from "./index.mjs";

function SearchModal() {
  const background = createElement("div", "background_modal", body);

  const filter = createElement("div", "filter_modal", background);

  const cross = createElement("img", "close_modal", filter);
  cross.setAttribute("alt", "");
  cross.setAttribute("src", "./assets/img/cross.png");

  const inputs = createElement("div", "main__inputs", filter);

  const inputWrapper = createElement("div", "filter-wrapper-logo", inputs);

  const inputLogo = createElement("div", "filter__logo_modal", inputWrapper);
  const inputLogoText = createElement("p", "filter__logo-text", inputLogo);
  inputLogoText.innerText = "Любого логотипа";
  const optionsWrapper = createElement(
    "div",
    "options-wrapper_modal",
    inputWrapper
  );
  const logos = [
    "Компакт-камера",
    "Беззеркальная",
    "Зеркальная",
    "Среднеформатная",
  ];
  for (let i = 0; i < logos.length; i += 1) {
    const option = createElement("div", "option_modal", optionsWrapper);
    const optionText = createElement("p", "option-text", option);
    optionText.innerText = logos[i];
  }

  const inputWrapperBrand = createElement("div", "filter-wrapper", inputs);
  const inputBrand = createElement(
    "div",
    "filter__brand_modal",
    inputWrapperBrand
  );
  const inputBrandText = createElement("p", "filter__brand-text", inputBrand);
  inputBrandText.innerText = "Любого бренда";
  const listBrand = createElement(
    "div",
    "filter__brand-list_modal",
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
    const optionBrand = createElement("div", "option_modal", listBrand);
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

  const button = createElement("button", "button_modal", filter);
  button.innerText = "ПРИМЕНИТЬ";

  return background;
}

export default SearchModal;
