const loader = document.getElementById('loader');
const itemsContainer = document.getElementById('items');

const item = document.createElement('div');
item.className = 'item';

const itemCode = document.createElement('div');
itemCode.className = 'item__code';
itemCode.textContent = 'USD';
item.appendChild(itemCode);

const itemValue = document.createElement('div');
itemValue.className = 'item__value';
itemValue.textContent = '32';
item.appendChild(itemValue);

const itemCurrency = document.createElement('div');
itemCurrency.className = 'item__currency';
itemCurrency.textContent = 'руб.';
item.appendChild(itemCurrency);

itemsContainer.appendChild(item);