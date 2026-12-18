
'use strict';

// Практика №15: данные, типы и функции.
// Практика №16: массивы, поиск, фильтрация, расчёты.

const products = [
  {
    id: 1,
    title: 'Классика тимберланд1',
    category: 'polo',
    price: 1000,
    discountPercent: 10,
    rating: 4.7,
    isAvailable: true,
    image: 'images/product1-640.jpg'
  },
  {
    id: 2,
    title: 'Полуботинки тимберланд синии1',
    category: 'shirts',
    price: 1500,
    discountPercent: 0,
    rating: 4.8,
    isAvailable: true,
    image: 'images/product2-640.jpg'
  },
  {
    id: 3,
    title: 'Зимняя обувь тимберленд черные1',
    category: 'bags',
    price: 2000,
    discountPercent: 15,
    rating: 4.9,
    isAvailable: true,
    image: 'images/product3-640.jpg'
  },
  {
    id: 4,
    title: 'Классика тимберланд2',
    category: 'polo',
    price: 1200,
    discountPercent: 5,
    rating: 4.5,
    isAvailable: true,
    image: 'images/product1-640.jpg'
  },
  {
    id: 5,
    title: 'Полуботинки тимберланд синии2',
    category: 'shirts',
    price: 1800,
    discountPercent: 10,
    rating: 4.6,
    isAvailable: false,
    image: 'images/product2-640.jpg'
  },
  {
    id: 6,
    title: 'Зимняя обувь тимберленд черные2',
    category: 'bags',
    price: 2500,
    discountPercent: 0,
    rating: 4.7,
    isAvailable: true,
    image: 'images/product3-640.jpg'
  },
  {
    id: 7,
    title: 'Классика тимберланд3',
    category: 'polo',
    price: 1400,
    discountPercent: 20,
    rating: 4.8,
    isAvailable: true,
    image: 'images/product1-640.jpg'
  },
  {
    id: 8,
    title: 'Полуботинки тимберланд синии3',
    category: 'shirts',
    price: 2100,
    discountPercent: 5,
    rating: 4.4,
    isAvailable: false,
    image: 'images/product2-640.jpg'
  },
  {
    id: 9,
    title: 'Зимняя обувь тимберленд черные3',
    category: 'bags',
    price: 2300,
    discountPercent: 10,
    rating: 4.9,
    isAvailable: true,
    image: 'images/product3-640.jpg'
  }
];

// Форматирование цены.
function formatPrice(price) {
  return `${price.toLocaleString('ru-RU')} руб.`;
}

// Размер скидки.
function calculateDiscount(price, percent) {
  return price * percent / 100;
}

// Итоговая цена.
function calculateFinalPrice(price, percent) {
  return price - calculateDiscount(price, percent);
}

// Статус наличия.
function getProductStatus(product) {
  if (product.isAvailable) {
    return 'В наличии';
  }
  return 'Нет в наличии';
}

// Краткое описание.
function createProductSummary(product) {
  const finalPrice = calculateFinalPrice(
    product.price,
    product.discountPercent
  );

  return `${product.title}: ${formatPrice(finalPrice)}. ` +
    `Статус: ${getProductStatus(product)}.`;
}

// Поиск по названию.
function searchProducts(items, query) {
  const normalized = query.trim().toLowerCase();

  if (normalized === '') {
    return [...items];
  }

  return items.filter((item) =>
    item.title.toLowerCase().includes(normalized)
  );
}

// Фильтр по категории.
function filterProductsByCategory(items, category) {
  if (category === 'all') {
    return [...items];
  }

  return items.filter((item) => item.category === category);
}

// Фильтр по наличию.
function filterAvailableProducts(items) {
  return items.filter((item) => item.isAvailable);
}

// Сортировка по цене или названию.
// Копируем массив, чтобы не менять исходные данные.
function sortProducts(items, direction = 'default') {
  const copy = [...items];

  if (direction === 'asc') {
    return copy.sort((a, b) =>
      calculateFinalPrice(a.price, a.discountPercent) -
      calculateFinalPrice(b.price, b.discountPercent)
    );
  }

  if (direction === 'desc') {
    return copy.sort((a, b) =>
      calculateFinalPrice(b.price, b.discountPercent) -
      calculateFinalPrice(a.price, a.discountPercent)
    );
  }

  if (direction === 'name') {
    return copy.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  }

  return copy;
}

// Найти один товар по идентификатору.
function findProductById(items, id) {
  return items.find((item) => item.id === id);
}

// Количество товаров в наличии.
function countAvailableProducts(items) {
  return filterAvailableProducts(items).length;
}

// Общая стоимость с учётом скидок.
function calculateTotalPrice(items) {
  return items.reduce((sum, item) => {
    return sum + calculateFinalPrice(
      item.price,
      item.discountPercent
    );
  }, 0);
}

// Средняя цена без скидок.
function calculateAveragePrice(items) {
  if (items.length === 0) {
    return 0;
  }

  const sum = items.reduce((total, item) => total + item.price, 0);
  return sum / items.length;
}

// Демонстрация операторов и методов массивов.
const firstProduct = products[0];
const canBuy = firstProduct.price > 0 && firstProduct.isAvailable;
const hasDiscount = firstProduct.discountPercent !== 0;

console.log('Практика №15');
console.table(firstProduct);
console.log('Можно купить:', canBuy);
console.log('Есть скидка:', hasDiscount);
console.log('Размер скидки:', calculateDiscount(
  firstProduct.price,
  firstProduct.discountPercent
));
console.log('Описание:', createProductSummary(firstProduct));

console.log('Практика №16');
console.log('Всего товаров:', products.length);
console.log('В наличии:', countAvailableProducts(products));
console.log('Средняя цена:', calculateAveragePrice(products));
console.log('Общая стоимость:', calculateTotalPrice(products));
console.log('Поиск:', searchProducts(products, 'поло'));
console.log('Категория:', filterProductsByCategory(products, 'bags'));
console.log('Сортировка:', sortProducts(products, 'asc'));
console.log('Поиск по id:', findProductById(products, 2));

// for, for...of, forEach, map.
for (let i = 0; i < products.length; i += 1) {
  console.log('for:', products[i].title);
}

for (const item of products) {
  console.log('for...of:', item.title);
}

products.forEach((item) => console.log('forEach:', item.id));

const productTitles = products.map((item) => item.title);
console.log('map:', productTitles);
