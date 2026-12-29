const root = 'SQL and PostgreSQL Engineering/';
export const sqlIndex = root + '00.00 - SQL and PostgreSQL Engineering - Reading Index';

function lesson(id, title, path, predict, explain) {
  return {
    docId: root + path,
    title,
    criteria: [
      {id: `topic:postgres:${id}:predict`, label: predict},
      {id: `topic:postgres:${id}:explain`, label: explain},
    ],
  };
}

export const sqlChapters = [
  {title: 'Checkout schema and queries', topics: [
    lesson('checkout-schema', 'From spreadsheet to schema',
      '01 Building Correct Databases/01.01 - SQL and PostgreSQL Engineering - From Spreadsheet to Schema',
      'I explained what one order and one order line represent and predicted the order, line and unit counts.',
      'I traced the receipt to its saved sale price and explained why repricing the product must leave it unchanged.'),
    lesson('reporting-grain', 'Reading and reporting patterns',
      '07 SQL Query Patterns/07.01 - SQL and PostgreSQL Engineering - Reading and Reporting Patterns',
      'I kept one row per order when adding another one-to-many relationship and explained why pre-aggregation prevents double counting.',
      'I showed how an unresolved order survives the report and why its unknown total cannot be counted as zero.'),
  ]},
  {title: 'Transactions and diagnosis', topics: [
    lesson('last-unit', 'Reserving the last unit',
      '01 Building Correct Databases/01.09 - SQL and PostgreSQL Engineering - Reserving the Last Unit',
      'I traced both stock updates and explained why the second transaction receives no row after the first commits.',
      'I explained which writes roll back for a partial basket and why repeating a cancellation must not release stock twice.'),
    lesson('checkout-alert', 'Diagnosing a checkout alert',
      '23 Production Database Engineering/23.02 - SQL and PostgreSQL Engineering - Diagnosing a checkout alert',
      'I traced the blocking payment transaction through stock lock waits and the connection pool to unrelated requests.',
      'I chose a first mitigation that preserves completed work and explained how to verify recovery without resending an uncertain charge.'),
  ]},
];
