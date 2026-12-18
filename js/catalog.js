
'use strict';

// Элементы страницы каталога.
const productsContainer = document.querySelector(
  '[data-products-container]'
);

const searchInput = document.querySelector('#catalog-search');
const categorySelect = document.querySelector('#catalog-category');
const sortSelect = document.querySelector('#catalog-sort');
const availableCheckbox = document.querySelector('#catalog-available');
const catalogMessage = document.querySelector('#catalog-message');
const catalogEmpty = document.querySelector('#catalog-empty');

// Состояние каталога.
const catalogState = {
  query: '',
  category: 'all',
  sort: 'default',
  availableOnly: false
};

// Создание карточки товара.
function createProductCard(product) {
  const card = document.createElement('article');
  card.classList.add('product-card', 'kr4-product-card');

  // Изображение.
  const image = document.createElement('img');
  image.classList.add('product-card__image', 'kr4-product-image');
  image.src = product.image;
  image.alt = product.title;
  image.width = 640;
  image.height = 480;
  image.loading = 'lazy';

  // Название товара.
  const title = document.createElement('h3');
  title.classList.add('kr4-product-title');
  title.textContent = product.title;

  // Рейтинг и наличие в одной строке.
  const infoRow = document.createElement('div');
  infoRow.classList.add('kr4-product-info');

  const rating = document.createElement('span');
  rating.classList.add('kr4-product-rating');
  rating.textContent = `★ ${product.rating.toFixed(1)}`;

  const status = document.createElement('span');
  status.classList.add('kr4-product-status');
  status.textContent = getProductStatus(product);

  if (product.isAvailable) {
    status.classList.add('is-available');
  } else {
    status.classList.add('is-unavailable');
  }

  infoRow.append(rating, status);

  // Блок с ценами.
  const priceBlock = document.createElement('div');
  priceBlock.classList.add('kr4-product-prices');

  const finalPrice = calculateFinalPrice(
    product.price,
    product.discountPercent
  );

  const currentPrice = document.createElement('span');
  currentPrice.classList.add('kr4-current-price');
  currentPrice.textContent = formatPrice(finalPrice);

  priceBlock.append(currentPrice);

  // Старая цена и скидка.
  if (product.discountPercent > 0) {
    const oldPrice = document.createElement('span');
    oldPrice.classList.add('kr4-old-price');
    oldPrice.textContent = formatPrice(product.price);

    priceBlock.append(oldPrice);
  }

  const discountRow = document.createElement('div');
  discountRow.classList.add('kr4-discount-row');

  if (product.discountPercent > 0) {
    const discount = document.createElement('span');
    discount.classList.add('kr4-discount');
    discount.textContent = `Скидка ${product.discountPercent}%`;

    discountRow.append(discount);
  }

  // Кнопка оформления заявки.
  const button = document.createElement('button');
  button.type = 'button';
  button.classList.add('button', 'kr4-product-button');
  button.dataset.action = 'order';
  button.dataset.productId = String(product.id);
  button.textContent = product.isAvailable
    ? 'Оформить заявку'
    : 'Нет в наличии';

  button.disabled = !product.isAvailable;

  // Нижняя часть карточки.
  const bottom = document.createElement('div');
  bottom.classList.add('kr4-product-bottom');

  bottom.append(priceBlock, discountRow, button);

  // Собираем карточку.
  card.append(image, title, infoRow, bottom);

  return card;
}

// Получение товаров с учётом фильтров.
function getVisibleProducts() {
  let result = searchProducts(
    products,
    catalogState.query
  );

  result = filterProductsByCategory(
    result,
    catalogState.category
  );

  if (catalogState.availableOnly) {
    result = filterAvailableProducts(result);
  }

  result = sortProducts(result, catalogState.sort);

  return result;
}

// Вывод товаров на страницу.
function renderProducts() {
  if (!productsContainer) {
    return;
  }

  const visibleProducts = getVisibleProducts();

  // Очищаем старые карточки.
  productsContainer.replaceChildren();

  // Создаём новые карточки.
  const fragment = document.createDocumentFragment();

  visibleProducts.forEach((product) => {
    const card = createProductCard(product);
    fragment.append(card);
  });

  productsContainer.append(fragment);

  // Показываем количество товаров.
  if (catalogMessage) {
    catalogMessage.textContent =
      `Найдено товаров: ${visibleProducts.length}`;
  }

  // Сообщение при отсутствии результатов.
  if (catalogEmpty) {
    catalogEmpty.hidden = visibleProducts.length !== 0;
  }
}

// Подключение событий.
if (productsContainer) {

  // Поиск.
  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      catalogState.query = event.target.value;
      renderProducts();
    });
  }

  // Фильтрация по категории.
  if (categorySelect) {
    categorySelect.addEventListener('change', (event) => {
      catalogState.category = event.target.value;
      renderProducts();
    });
  }

  // Сортировка.
  if (sortSelect) {
    sortSelect.addEventListener('change', (event) => {
      catalogState.sort = event.target.value;
      renderProducts();
    });
  }

  // Показывать только товары в наличии.
  if (availableCheckbox) {
    availableCheckbox.addEventListener('change', (event) => {
      catalogState.availableOnly = event.target.checked;
      renderProducts();
    });
  }

  // Обработка нажатия на кнопку товара.
  productsContainer.addEventListener('click', (event) => {
    const button = event.target.closest(
      '[data-action="order"]'
    );

    if (!button) {
      return;
    }

    const productId = Number(button.dataset.productId);
    const product = findProductById(products, productId);

    if (!product || !product.isAvailable) {
      return;
    }

    // Запоминаем выбранный товар.
    try {
      localStorage.setItem(
        'kr4-selected-product',
        product.title
      );
    } catch (error) {
      console.warn('localStorage недоступен:', error);
    }

    // Переходим на страницу заявки.
    window.location.href = 'order.html';
  });

  // Первоначальный вывод каталога.
  renderProducts();
}
