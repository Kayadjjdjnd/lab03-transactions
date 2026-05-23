/**
 * Массив транзакций для тестирования
 * @type {Array<Object>}
 */
const transactions = [
  {
    transaction_id: "1",
    transaction_date: "2024-01-15",
    transaction_amount: 250.00,
    transaction_type: "debit",
    transaction_description: "Покупка продуктов",
    merchant_name: "SuperMarket",
    card_type: "debit"
  },
  {
    transaction_id: "2",
    transaction_date: "2024-01-20",
    transaction_amount: 1500.00,
    transaction_type: "credit",
    transaction_description: "Зарплата",
    merchant_name: "WorkCorp",
    card_type: "credit"
  },
  {
    transaction_id: "3",
    transaction_date: "2024-02-05",
    transaction_amount: 89.99,
    transaction_type: "debit",
    transaction_description: "Кино",
    merchant_name: "CinemaPlus",
    card_type: "debit"
  },
  {
    transaction_id: "4",
    transaction_date: "2024-02-14",
    transaction_amount: 320.00,
    transaction_type: "debit",
    transaction_description: "Ресторан",
    merchant_name: "RestaurantA",
    card_type: "credit"
  },
  {
    transaction_id: "5",
    transaction_date: "2024-02-20",
    transaction_amount: 2000.00,
    transaction_type: "credit",
    transaction_description: "Фриланс",
    merchant_name: "FreelancePlatform",
    card_type: "credit"
  },
  {
    transaction_id: "6",
    transaction_date: "2024-03-01",
    transaction_amount: 150.00,
    transaction_type: "debit",
    transaction_description: "Аптека",
    merchant_name: "Pharmacy",
    card_type: "debit"
  },
  {
    transaction_id: "7",
    transaction_date: "2024-03-10",
    transaction_amount: 450.00,
    transaction_type: "debit",
    transaction_description: "Одежда",
    merchant_name: "SuperMarket",
    card_type: "debit"
  },
  {
    transaction_id: "8",
    transaction_date: "2024-03-15",
    transaction_amount: 3000.00,
    transaction_type: "credit",
    transaction_description: "Бонус",
    merchant_name: "WorkCorp",
    card_type: "credit"
  }
];

// ─── ФУНКЦИИ ───────────────────────────────────────────────

/**
 * Возвращает массив уникальных типов транзакций
 * @param {Array<Object>} transactions - массив транзакций
 * @returns {Array<string>} массив уникальных типов
 */
function getUniqueTransactionTypes(transactions) {
  return [...new Set(transactions.map(t => t.transaction_type))];
}

/**
 * Вычисляет сумму всех транзакций
 * @param {Array<Object>} transactions - массив транзакций
 * @returns {number} общая сумма
 */
function calculateTotalAmount(transactions) {
  return transactions.reduce((sum, t) => sum + t.transaction_amount, 0);
}

/**
 * Вычисляет общую сумму транзакций за указанный год, месяц и/или день
 * @param {Array<Object>} transactions - массив транзакций
 * @param {number} [year] - год
 * @param {number} [month] - месяц (1-12)
 * @param {number} [day] - день
 * @returns {number} сумма транзакций за указанный период
 */
function calculateTotalAmountByDate(transactions, year, month, day) {
  const filtered = transactions.filter(t => {
    const [y, m, d] = t.transaction_date.split("-").map(Number);
    if (year && y !== year) return false;
    if (month && m !== month) return false;
    if (day && d !== day) return false;
    return true;
  });
  return filtered.reduce((sum, t) => sum + t.transaction_amount, 0);
}

/**
 * Возвращает транзакции указанного типа
 * @param {Array<Object>} transactions - массив транзакций
 * @param {string} type - тип транзакции ("debit" или "credit")
 * @returns {Array<Object>} отфильтрованные транзакции
 */
function getTransactionByType(transactions, type) {
  return transactions.filter(t => t.transaction_type === type);
}

/**
 * Возвращает транзакции в диапазоне дат
 * @param {Array<Object>} transactions - массив транзакций
 * @param {string} startDate - начальная дата (YYYY-MM-DD)
 * @param {string} endDate - конечная дата (YYYY-MM-DD)
 * @returns {Array<Object>} транзакции в диапазоне
 */
function getTransactionsInDateRange(transactions, startDate, endDate) {
  return transactions.filter(t =>
    t.transaction_date >= startDate && t.transaction_date <= endDate
  );
}

/**
 * Возвращает транзакции по названию магазина
 * @param {Array<Object>} transactions - массив транзакций
 * @param {string} merchantName - название магазина
 * @returns {Array<Object>} транзакции указанного магазина
 */
function getTransactionsByMerchant(transactions, merchantName) {
  return transactions.filter(t => t.merchant_name === merchantName);
}

/**
 * Возвращает среднее значение транзакций
 * @param {Array<Object>} transactions - массив транзакций
 * @returns {number} среднее значение
 */
function calculateAverageTransactionAmount(transactions) {
  if (transactions.length === 0) return 0;
  return calculateTotalAmount(transactions) / transactions.length;
}

/**
 * Возвращает транзакции с суммой в заданном диапазоне
 * @param {Array<Object>} transactions - массив транзакций
 * @param {number} minAmount - минимальная сумма
 * @param {number} maxAmount - максимальная сумма
 * @returns {Array<Object>} транзакции в диапазоне сумм
 */
function getTransactionsByAmountRange(transactions, minAmount, maxAmount) {
  return transactions.filter(t =>
    t.transaction_amount >= minAmount && t.transaction_amount <= maxAmount
  );
}

/**
 * Вычисляет общую сумму дебетовых транзакций
 * @param {Array<Object>} transactions - массив транзакций
 * @returns {number} сумма дебетовых транзакций
 */
function calculateTotalDebitAmount(transactions) {
  return transactions
    .filter(t => t.transaction_type === "debit")
    .reduce((sum, t) => sum + t.transaction_amount, 0);
}

/**
 * Возвращает месяц с наибольшим количеством транзакций
 * @param {Array<Object>} transactions - массив транзакций
 * @returns {number} номер месяца (1-12)
 */
function findMostTransactionsMonth(transactions) {
  const counts = {};
  transactions.forEach(t => {
    const month = Number(t.transaction_date.split("-")[1]);
    counts[month] = (counts[month] || 0) + 1;
  });
  return Number(Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b));
}

/**
 * Возвращает месяц с наибольшим количеством дебетовых транзакций
 * @param {Array<Object>} transactions - массив транзакций
 * @returns {number} номер месяца (1-12)
 */
function findMostDebitTransactionMonth(transactions) {
  const debits = transactions.filter(t => t.transaction_type === "debit");
  return findMostTransactionsMonth(debits);
}

/**
 * Возвращает какой тип транзакций преобладает
 * @param {Array<Object>} transactions - массив транзакций
 * @returns {string} "debit", "credit" или "equal"
 */
function mostTransactionTypes(transactions) {
  const debitCount = transactions.filter(t => t.transaction_type === "debit").length;
  const creditCount = transactions.filter(t => t.transaction_type === "credit").length;
  if (debitCount > creditCount) return "debit";
  if (creditCount > debitCount) return "credit";
  return "equal";
}

/**
 * Возвращает транзакции, совершённые до указанной даты
 * @param {Array<Object>} transactions - массив транзакций
 * @param {string} date - дата (YYYY-MM-DD)
 * @returns {Array<Object>} транзакции до указанной даты
 */
function getTransactionsBeforeDate(transactions, date) {
  return transactions.filter(t => t.transaction_date < date);
}

/**
 * Возвращает транзакцию по её уникальному идентификатору
 * @param {Array<Object>} transactions - массив транзакций
 * @param {string} id - идентификатор транзакции
 * @returns {Object|null} найденная транзакция или null
 */
function findTransactionById(transactions, id) {
  return transactions.find(t => t.transaction_id === id) || null;
}

/**
 * Возвращает массив описаний всех транзакций
 * @param {Array<Object>} transactions - массив транзакций
 * @returns {Array<string>} массив описаний
 */
function mapTransactionDescriptions(transactions) {
  return transactions.map(t => t.transaction_description);
}

// ─── ТЕСТЫ ───────────────────────────────────────────────

console.log("=== getUniqueTransactionTypes ===");
console.log(getUniqueTransactionTypes(transactions)); // ['debit', 'credit']

console.log("=== calculateTotalAmount ===");
console.log(calculateTotalAmount(transactions)); // 7759.99

console.log("=== calculateTotalAmountByDate (год 2024, месяц 2) ===");
console.log(calculateTotalAmountByDate(transactions, 2024, 2)); // 2409.99

console.log("=== getTransactionByType debit ===");
console.log(getTransactionByType(transactions, "debit"));

console.log("=== getTransactionsInDateRange ===");
console.log(getTransactionsInDateRange(transactions, "2024-01-01", "2024-02-28"));

console.log("=== getTransactionsByMerchant SuperMarket ===");
console.log(getTransactionsByMerchant(transactions, "SuperMarket"));

console.log("=== calculateAverageTransactionAmount ===");
console.log(calculateAverageTransactionAmount(transactions));

console.log("=== getTransactionsByAmountRange 100-500 ===");
console.log(getTransactionsByAmountRange(transactions, 100, 500));

console.log("=== calculateTotalDebitAmount ===");
console.log(calculateTotalDebitAmount(transactions)); // 1259.99

console.log("=== findMostTransactionsMonth ===");
console.log(findMostTransactionsMonth(transactions)); // 2 или 3

console.log("=== findMostDebitTransactionMonth ===");
console.log(findMostDebitTransactionMonth(transactions));

console.log("=== mostTransactionTypes ===");
console.log(mostTransactionTypes(transactions)); // debit

console.log("=== getTransactionsBeforeDate 2024-02-01 ===");
console.log(getTransactionsBeforeDate(transactions, "2024-02-01"));

console.log("=== findTransactionById '3' ===");
console.log(findTransactionById(transactions, "3"));

console.log("=== mapTransactionDescriptions ===");
console.log(mapTransactionDescriptions(transactions));

// ─── EXTRA: пустой массив ───────────────────────────────
console.log("\n=== EXTRA: пустой массив ===");
console.log(calculateTotalAmount([]));             // 0
console.log(calculateAverageTransactionAmount([])); // 0
console.log(getUniqueTransactionTypes([]));         // []
console.log(findTransactionById([], "1"));          // null

// ─── EXTRA: массив с одной транзакцией ─────────────────
console.log("\n=== EXTRA: одна транзакция ===");
const single = [transactions[0]];
console.log(calculateTotalAmount(single));          // 250
console.log(mostTransactionTypes(single));          // debit
console.log(findMostTransactionsMonth(single));     // 1