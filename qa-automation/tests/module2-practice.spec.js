import { test } from '@playwright/test';

test('тестові дані для перевірки логіну', async () => {
  const testEmails = ['user@example.com', 'chef@example.com', 'invalid-email', 'user@', ''];
  console.log('До:', testEmails);
  testEmails.push('another@example.com');
  console.log('Після:', testEmails);
  let checksPassed = 0; // let, бо лічильник змінюється під час перевірок
  console.log('Перевірено:', checksPassed);
});

test('перевірка кількості знайдених рецептів', async () => {
  const recipesFoundText = '12';
  const recipesFound = Number(recipesFoundText);
  if (recipesFound === 0) {
    console.log('Рецептів не знайдено');
  } else if (recipesFound === 12) {
    console.log('Знайдено очікувану кількість рецептів');
  } else {
    console.log('Знайдено іншу кількість рецептів:', recipesFound);
  }
  const recipeAuthor = null;
  console.log(recipeAuthor || 'Автор невідомий');
});

test('перебір email через continue і break', async () => {
  const testEmails = ['user@example.com', '', 'chef@example.com', 'invalid-email', '', 'user@'];
  testEmails.push('another@example.com');
  let checksPassed = 0;

  for (const email of testEmails) {
    if (email === '') {
      console.log('Порожній email пропущено');
      continue;
    }
    if (email === 'another@example.com') {
      console.log('Знайдено another@example.com, зупинка');
      break;
    }
    checksPassed++;
    console.log('Перевірено:', email);
  }
  console.log('Кількість перевірених:', checksPassed);
});

test('зменшення часу приготування через цикли', async () => {
  let cookingTime = 90;
  while (cookingTime >= 30) {
    cookingTime = cookingTime - 10;
    console.log('while:', cookingTime);
  }

  cookingTime = 90;
  do {
    cookingTime = cookingTime - 10;
    console.log('do...while:', cookingTime);
  } while (cookingTime >= 30);
});
