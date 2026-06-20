const currencies = {
    USD: "United States Dollar",
    EUR: "Euro",
    GBP: "British Pound",
    INR: "Indian Rupee",
    AUD: "Australian Dollar",
    CAD: "Canadian Dollar",
    SGD: "Singapore Dollar",
    JPY: "Japanese Yen",
    CNY: "Chinese Yuan",
    CHF: "Swiss Franc",
    NZD: "New Zealand Dollar",
    AED: "UAE Dirham",
    SAR: "Saudi Riyal",
    ZAR: "South African Rand",
    BRL: "Brazilian Real",
    MXN: "Mexican Peso"
};

const fallbackRates = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.78,
    INR: 83.47,
    AUD: 1.51,
    CAD: 1.36,
    SGD: 1.35,
    JPY: 157.2,
    CNY: 7.25,
    CHF: 0.89,
    NZD: 1.64,
    AED: 3.67,
    SAR: 3.75,
    ZAR: 18.14,
    BRL: 5.42,
    MXN: 18.36
};

const amountInput = document.getElementById("amount");
const fromSelect = document.getElementById("from-currency");
const toSelect = document.getElementById("to-currency");
const swapButton = document.getElementById("swap-button");
const converterForm = document.getElementById("converter-form");
const resultValue = document.getElementById("result-value");
const rateLine = document.getElementById("rate-line");
const rateStatus = document.getElementById("rate-status");

let rates = { ...fallbackRates };
let ratesLoaded = false;

function buildCurrencyOptions() {
    Object.entries(currencies).forEach(([code, name]) => {
        const fromOption = new Option(`${code} - ${name}`, code);
        const toOption = new Option(`${code} - ${name}`, code);

        fromSelect.add(fromOption);
        toSelect.add(toOption);
    });

    fromSelect.value = "USD";
    toSelect.value = "INR";
}

function formatMoney(value, currencyCode) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: currencyCode,
        maximumFractionDigits: value >= 1000 ? 2 : 4
    }).format(value);
}

function calculateRate(fromCurrency, toCurrency) {
    return rates[toCurrency] / rates[fromCurrency];
}

function updateResult() {
    const amount = Number(amountInput.value);
    const fromCurrency = fromSelect.value;
    const toCurrency = toSelect.value;

    if (!amountInput.value || Number.isNaN(amount) || amount < 0) {
        resultValue.textContent = "Enter a valid amount";
        rateLine.textContent = "";
        return;
    }

    const rate = calculateRate(fromCurrency, toCurrency);
    const convertedAmount = amount * rate;

    resultValue.textContent = `${formatMoney(amount, fromCurrency)} = ${formatMoney(convertedAmount, toCurrency)}`;
    rateLine.textContent = `1 ${fromCurrency} = ${rate.toFixed(4)} ${toCurrency}`;
}

async function loadLatestRates() {
    rateStatus.textContent = "Updating...";

    try {
        const response = await fetch("https://open.er-api.com/v6/latest/USD");

        if (!response.ok) {
            throw new Error("Could not load exchange rates.");
        }

        const data = await response.json();
        const nextRates = {};

        Object.keys(currencies).forEach((code) => {
            if (data.rates[code]) {
                nextRates[code] = data.rates[code];
            }
        });

        rates = { ...fallbackRates, ...nextRates };
        ratesLoaded = true;
        rateStatus.textContent = "Live rates";
    } catch (error) {
        rates = { ...fallbackRates };
        ratesLoaded = false;
        rateStatus.textContent = "Offline rates";
    }

    updateResult();
}

converterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    updateResult();
});

amountInput.addEventListener("input", updateResult);
fromSelect.addEventListener("change", updateResult);
toSelect.addEventListener("change", updateResult);

swapButton.addEventListener("click", () => {
    const currentFrom = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = currentFrom;
    updateResult();
});

buildCurrencyOptions();
updateResult();
loadLatestRates();
