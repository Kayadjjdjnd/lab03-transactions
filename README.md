# Лабораторная работа №3 — Основы работы с массивами, функциями и объектами

**Студент:** Снопчук Эмилия  
**Группа:** IAFR2503R  
**Дата:** май 2026

---

## Инструкции по запуску

1. Клонировать репозиторий:
git clone https://github.com/Kayadjjdjnd/lab03-transactions.git
2. Перейти в папку:
cd Lab03
3. Запустить:
node main.js

---

## Описание

Консольное приложение для анализа транзакций. Реализованы функции для фильтрации, подсчёта и анализа массива объектов-транзакций.

---

## Структура проекта

lab01-javascript/
├── index.html   # HTML-страница с подключением скрипта
├── script.js    # Основной JavaScript-файл
└── README.md    # Отчёт


---

## Реализованные функции

| Функция | Описание |
|---|---|
| `getUniqueTransactionTypes` | Уникальные типы транзакций (Set) |
| `calculateTotalAmount` | Сумма всех транзакций |
| `calculateTotalAmountByDate` | Сумма за год/месяц/день [extra] |
| `getTransactionByType` | Фильтр по типу (debit/credit) |
| `getTransactionsInDateRange` | Фильтр по диапазону дат |
| `getTransactionsByMerchant` | Фильтр по магазину |
| `calculateAverageTransactionAmount` | Среднее значение |
| `getTransactionsByAmountRange` | Фильтр по диапазону сумм |
| `calculateTotalDebitAmount` | Сумма дебетовых транзакций |
| `findMostTransactionsMonth` | Месяц с наибольшим числом транзакций |
| `findMostDebitTransactionMonth` | Месяц с наибольшим числом дебетовых |
| `mostTransactionTypes` | Какой тип преобладает |
| `getTransactionsBeforeDate` | Транзакции до указанной даты |
| `findTransactionById` | Поиск по ID |
| `mapTransactionDescriptions` | Массив описаний |

---

## Примеры

```js
// Уникальные типы
getUniqueTransactionTypes(transactions); // ['debit', 'credit']

// Общая сумма
calculateTotalAmount(transactions); // 7759.99

// Только дебетовые
getTransactionByType(transactions, "debit");

// Сумма за февраль 2024
calculateTotalAmountByDate(transactions, 2024, 2); // 2409.99

// Преобладающий тип
mostTransactionTypes(transactions); // 'debit'
```

---

## Ответы на контрольные вопросы

**1. Какие методы массивов можно использовать для обработки объектов?**

`map()` — преобразование каждого объекта, `filter()` — отбор по условию, `reduce()` — накопление результата, `find()` — поиск первого совпадения, `forEach()` — перебор без возврата, `some()`/`every()` — проверка условий. Все они принимают колбэк, что позволяет гибко работать со свойствами объектов.

**2. Как сравнивать даты в строковом формате?**

Если дата записана в формате `YYYY-MM-DD`, её можно сравнивать напрямую как строку через `>`, `<`, `>=`, `<=` — лексикографическое сравнение работает корректно для этого формата. Например: `"2024-03-01" > "2024-01-15"` вернёт `true`.

**3. В чём разница между `map()`, `filter()` и `reduce()`?**

- `map()` — преобразует каждый элемент, возвращает новый массив той же длины
- `filter()` — отбирает элементы по условию, возвращает массив меньшей или равной длины
- `reduce()` — сворачивает массив в одно значение (число, строку, объект), накапливая результат через аккумулятор

---

## Источники

1. [MDN — Array methods](https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Array)
2. [JavaScript.info — Массивы](https://javascript.info/array-methods)
3. [MDN — Set](https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Set)
