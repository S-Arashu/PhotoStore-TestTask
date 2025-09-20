import createElement from "./createElement.mjs";
import { body } from "./index.mjs";

function SearchBlock() {
  const search = createElement("div", "search-block", body);

  const searchField = createElement("input", "header-search-field", search);
  searchField.setAttribute("type", "search");
  searchField.setAttribute("name", "search");
  searchField.setAttribute("placeholder", "Поиск товаров");

  return search;
}

export default SearchBlock;
