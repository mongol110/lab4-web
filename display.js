/* global dishes */

// Создаёт элемент с нужным тегом, классом и текстом
function createElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}

// Создаёт карточку одного блюда
function createDishCard(dish) {
  const card = createElement('div', 'dish');
  card.dataset.dish = dish.keyword;

  const image = createElement('img', 'dish-img');
  image.src = `${dish.image}.jpg`;
  image.alt = dish.name;

  const button = createElement('button', 'dish-btn', 'Добавить');
  button.type = 'button';

  card.append(
    image,
    createElement('p', 'dish-price', `${dish.price}₽`),
    createElement('p', 'dish-name', dish.name),
    createElement('p', 'dish-weight', dish.count),
    button
  );

  return card;
}

// Сортирует блюда категории по алфавиту и выводит их в свой блок
function displayDishes() {
  const containers = document.querySelectorAll('.dishes[data-category]');

  containers.forEach((container) => {
    const category = container.dataset.category;

    dishes
      .filter((dish) => dish.category === category)
      .sort((a, b) => a.name.localeCompare(b.name, 'ru'))
      .forEach((dish) => {
        container.append(createDishCard(dish));
      });
  });
}

displayDishes();
