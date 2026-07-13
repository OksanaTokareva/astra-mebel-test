const defaults = {
  width: 1200,
  height: 2200,
  depth: 600,
  ldspPrice: 1450,
  hdfPrice: 420,
  mdfPrice: 3600,
  hardware: 8500,
  service: 6000,
  orderType: 'standard',
  minProfit: 10000,
};

const profitRates = {
  standard: 0.4,
  complex: 0.5,
};

const fields = Object.keys(defaults).reduce((acc, key) => {
  acc[key] = document.getElementById(key);
  return acc;
}, {});

const output = {
  ldspArea: document.getElementById('ldspArea'),
  hdfArea: document.getElementById('hdfArea'),
  mdfArea: document.getElementById('mdfArea'),
  ldspCost: document.getElementById('ldspCost'),
  hdfCost: document.getElementById('hdfCost'),
  mdfCost: document.getElementById('mdfCost'),
  hardwareCost: document.getElementById('hardwareCost'),
  serviceCost: document.getElementById('serviceCost'),
  baseCost: document.getElementById('baseCost'),
  profitValue: document.getElementById('profitValue'),
  priceBeforeRounding: document.getElementById('priceBeforeRounding'),
  roundingValue: document.getElementById('roundingValue'),
  priceAfterRounding: document.getElementById('priceAfterRounding'),
  totalPrice: document.getElementById('totalPrice'),
};

const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
});

const square = new Intl.NumberFormat('ru-RU', {
  maximumFractionDigits: 2,
});

function valueOf(key) {
  return Number(fields[key].value) || 0;
}

function money(value) {
  return currency.format(Math.round(value));
}

function roundUpToHundred(value) {
  return Math.ceil(value / 100) * 100;
}

function renderCalculation() {
  const width = valueOf('width') / 1000;
  const height = valueOf('height') / 1000;
  const depth = valueOf('depth') / 1000;

  const ldspArea = height * depth * 2 + width * depth * 2;
  const hdfArea = width * height;
  const mdfArea = width * height;

  const ldspCost = ldspArea * valueOf('ldspPrice');
  const hdfCost = hdfArea * valueOf('hdfPrice');
  const mdfCost = mdfArea * valueOf('mdfPrice');
  const hardwareCost = valueOf('hardware');
  const serviceCost = valueOf('service');
  const baseCost = ldspCost + hdfCost + mdfCost + hardwareCost + serviceCost;

  const profitRate = profitRates[fields.orderType.value] || profitRates.standard;
  const calculatedProfit = baseCost * profitRate;
  const profitValue = Math.max(calculatedProfit, valueOf('minProfit'));
  const priceBeforeRounding = baseCost + profitValue;
  const priceAfterRounding = roundUpToHundred(priceBeforeRounding);
  const roundingValue = priceAfterRounding - priceBeforeRounding;

  output.ldspArea.textContent = `${square.format(ldspArea)} м²`;
  output.hdfArea.textContent = `${square.format(hdfArea)} м²`;
  output.mdfArea.textContent = `${square.format(mdfArea)} м²`;
  output.ldspCost.textContent = money(ldspCost);
  output.hdfCost.textContent = money(hdfCost);
  output.mdfCost.textContent = money(mdfCost);
  output.hardwareCost.textContent = money(hardwareCost);
  output.serviceCost.textContent = money(serviceCost);
  output.baseCost.textContent = money(baseCost);
  output.profitValue.textContent = `${money(profitValue)} (${Math.round(profitRate * 100)}%)`;
  output.priceBeforeRounding.textContent = money(priceBeforeRounding);
  output.roundingValue.textContent = money(roundingValue);
  output.priceAfterRounding.textContent = money(priceAfterRounding);
  output.totalPrice.textContent = money(priceAfterRounding);
}

function resetDefaults() {
  Object.entries(defaults).forEach(([key, value]) => {
    fields[key].value = value;
  });
  renderCalculation();
}

Object.values(fields).forEach((field) => {
  field.addEventListener('input', renderCalculation);
  field.addEventListener('change', renderCalculation);
});

document.getElementById('resetButton').addEventListener('click', resetDefaults);

renderCalculation();
