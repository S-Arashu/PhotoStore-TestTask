import Header from "./Header.mjs";
import Main from "./Main.mjs";
import Nav from "./Nav.mjs";
import SearchBlock from "./SearchBlock.mjs";

export const body = document.querySelector("body");
let openSearchField = false;

document.addEventListener("DOMContentLoaded", () => {
  body.append(Header());
  body.append(Nav());
  body.append(Main());

  const width = window.innerWidth;

  if (width <= 320) {
    mobileContent();
  } else if (width <= 768) {
    tablet2Content();
  } else if (width <= 1024) {
    tablet1Content();
  } else if (width > 1024) {
    laptopContent();
  }

  window.addEventListener("resize", () => {
    const newWidth = window.innerWidth;

    if (newWidth <= 320) {
      mobileContent();
    } else if (newWidth <= 768) {
      tablet2Content();
    } else if (newWidth <= 1024) {
      tablet1Content();
    } else if (newWidth > 1024) {
      laptopContent();
    }
  });
});

function tablet1Content() {
  const mainImg = document.querySelector(".main__main-description");
  const elements = document.querySelectorAll(".main__item");
  const elementsNone = document.querySelectorAll(
    '.main__item[style="display: none;"]'
  );
  elementsNone.forEach((el) => {
    el.style.display = "flex";
  });
  mainImg.innerText = `Полнокадровая цифровая зеркальная камера, предназначенная для опытных любителей профессиональных фотографов и видеооператоров. Преемник успешной модели EOS 5D Mark II. Фотоаппарат имеет 22.3 Мп. \n CMOS-сенсор размером 36х24 мм, \n 14-битный процессор DIGIC 5+, \n 61-точечный автофокус.`;

  for (let k = 0; k < elements.length; k += 1) {
    if (k > 6) {
      elements[k].style.display = "none";
    }
  }

  const items = document.querySelectorAll(".main__description");
  for (let i = 0; i < items.length; i += 1) {
    if (i === 2) {
      items[i].innerText = "Полнокадровая цифровая зеркальная камера.";
    } else {
      items[i].innerText =
        "Полнокадровая цифровая зеркальная камера, предназначенная для опытных любителей.";
    }
  }
}

function laptopContent() {
  const mainImg = document.querySelector(".main__main-description");
  const elements = document.querySelectorAll(
    '.main__item[style="display: none;"]'
  );
  elements.forEach((el) => {
    el.style.display = "flex";
  });
  mainImg.innerText = `Полнокадровая цифровая зеркальная камера, предназначенная для опытных любителей профессиональных фотографов и видеооператоров. Преемник успешной модели EOS 5D Mark II. Фотоаппарат имеет 22.3 Мп. CMOS-сенсор размером 36х24 мм, 14-битный процессор DIGIC 5+, 61-точечный автофокус.`;

  const items = document.querySelectorAll(".main__description");
  for (let i = 0; i < items.length; i += 1) {
    if (i === 4) {
      items[i].innerText =
        "Полно кадловая цифровая зеркальная камера, предназначенная для опытных любителей.";
    } else if (i === 5) {
      items[i].innerText = "Полнокадровая цифровая зеркальная камера.";
    } else {
      items[i].innerText =
        "Полнокадровая цифровая зеркальная камера, предназначенная для опытных любителей, профессиональных фотографов.";
    }
  }
}

function tablet2Content() {
  const mainImg = document.querySelector(".main__main-description");
  const elements = document.querySelectorAll(".main__item");
  const elementsNone = document.querySelectorAll(
    '.main__item[style="display: none;"]'
  );
  elementsNone.forEach((el) => {
    el.style.display = "flex";
  });
  mainImg.innerText = `Полнокадровая цифровая зеркальная камера, предназначенная для опытных любителей профессиональных фотографов и видеооператоров. Преемник успешной модели EOS 5D Mark II. Фотоаппарат имеет 22.3 Мп. CMOS-сенсор размером 36х24 мм, 14-битный процессор DIGIC 5+, 61-точечный автофокус.`;

  for (let k = 0; k < elements.length; k += 1) {
    if (k > 3) {
      elements[k].style.display = "none";
    }
  }

  const items = document.querySelectorAll(".main__description");
  for (let i = 0; i < items.length; i += 1) {
    items[i].innerText =
      "Полнокадровая цифровая зеркальная камера, предназначенная для опытных любителей.";
  }
}

function mobileContent() {
  const mainImg = document.querySelector(".main__main-description");
  const elements = document.querySelectorAll(".main__item");
  const elementsNone = document.querySelectorAll(
    '.main__item[style="display: none;"]'
  );
  elementsNone.forEach((el) => {
    el.style.display = "flex";
  });
  mainImg.innerText = `Полнокадровая цифровая зеркальная камера, предназначенная для опытных любителей профессиональных фотографов и видеооператоров. Преемник успешной модели EOS 5D Mark II. Фотоаппарат имеет 22.3 Мп.`;

  for (let k = 0; k < elements.length; k += 1) {
    if (k > 1) {
      elements[k].style.display = "none";
    }
  }

  const items = document.querySelectorAll(".main__description");
  for (let i = 0; i < items.length; i += 1) {
    if (i === 0) {
      items[i].innerText =
        "Полнокадровая цифровая зеркальная камера, предназначенная для опытных любителей.";
    } else if (i === 1) {
      items[i].innerText = "Полнокадровая цифровая зеркальная камера.";
    }
  }

  const imgSearch = document.querySelector(".header__img");
  const imgBasket = document.querySelector(".header__img-basket");

  imgSearch.addEventListener(
    "mouseover",
    (e) => (imgSearch.src = "./assets/img/search-icon-yellow.png")
  );
  imgSearch.addEventListener(
    "mouseout",
    (e) => (imgSearch.src = "./assets/img/search-icon.png")
  );

  imgBasket.addEventListener(
    "mouseover",
    (e) => (imgBasket.src = "./assets/img/basket-icon-yellow.png")
  );
  imgBasket.addEventListener(
    "mouseout",
    (e) => (imgBasket.src = "./assets/img/basket-icon-white.png")
  );

  imgSearch.addEventListener("click", () => {
    if (!openSearchField) {
      const header = document.querySelector(".header-container");
      header.after(SearchBlock());
      openSearchField = true;
    } else {
      const searchField = document.querySelector(".search-block");
      searchField.remove();
      openSearchField = false;
    }
  });
}
