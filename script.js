// --- Constants and Selectors ---
const API_URL = 'https://api.exchangerate-api.com/v4/latest/';
const amountInput = document.getElementById('amount');
const fromCurrencySelect = document.getElementById('from-currency');
const toCurrencySelect = document.getElementById('to-currency');
const convertButton = document.getElementById('convert-button');
const swapButton = document.getElementById('swap-button');
const resultText = document.getElementById('result-text');

// --- Helper Functions ---

/**
 * Fetches the list of supported currency codes and populates the dropdowns.
 */
async function getCurrencyCodes() {
    try {
        // Fetch rates for a common base like USD to get a list of all available codes
        const response = await fetch(`${API_URL}USD`);
        const data = await response.json();
        
        if (data && data.rates) {
            const codes = Object.keys(data.rates).sort();
            populateDropdowns(codes);
        } else {
            resultText.textContent = 'Error fetching currency list.';
        }
    } catch (error) {
        console.error('Error fetching currency codes:', error);
        resultText.textContent = 'Could not connect to the exchange rate API.';
    }
}

/**
 * Populates the two currency dropdowns with the list of codes.
 * @param {string[]} codes - Array of currency codes (e.g., ['USD', 'EUR']).
 */
function populateDropdowns(codes) {
    codes.forEach(code => {
        const option1 = document.createElement('option');
        option1.value = code;
        option1.textContent = code;
        
        const option2 = document.createElement('option');
        option2.value = code;
        option2.textContent = code;

        fromCurrencySelect.appendChild(option1);
        toCurrencySelect.appendChild(option2);
    });

    // Set default values
    fromCurrencySelect.value = 'USD';
    toCurrencySelect.value = 'EUR';
}

/**
 * Handles the currency conversion logic.
 */
async function convertCurrency() {
    const amount = parseFloat(amountInput.value);
    const fromCurrency = fromCurrencySelect.value;
    const toCurrency = toCurrencySelect.value;

    if (isNaN(amount) || amount <= 0) {
        resultText.textContent = 'Please enter a valid amount.';
        return;
    }

    if (fromCurrency === toCurrency) {
        const result = amount.toFixed(2);
        resultText.textContent = `${amount} ${fromCurrency} = ${result} ${toCurrency}`;
        return;
    }

    resultText.textContent = 'Fetching rate...';

    try {
        // Fetch the rates with the 'from' currency as the base
        const response = await fetch(`${API_URL}${fromCurrency}`);
        const data = await response.json();
        
        if (data && data.rates && data.rates[toCurrency]) {
            const rate = data.rates[toCurrency];
            const convertedAmount = amount * rate;
            
            // Format the result for display
            const formattedResult = convertedAmount.toFixed(2);
            resultText.textContent = `${amount} ${fromCurrency} = ${formattedResult} ${toCurrency}`;
        } else {
            resultText.textContent = `Rate for ${toCurrency} not found.`;
        }

    } catch (error) {
        console.error('Conversion error:', error);
        resultText.textContent = 'Failed to fetch conversion rate. Check your network.';
    }
}

/**
 * Swaps the values of the two currency selectors.
 */
function swapCurrencies() {
    const temp = fromCurrencySelect.value;
    fromCurrencySelect.value = toCurrencySelect.value;
    toCurrencySelect.value = temp;
    // Automatically convert after swapping
    convertCurrency();
}


// --- Event Listeners and Initialization ---

// 1. Get currency codes when the page loads
getCurrencyCodes();

// 2. Attach click listener to the convert button
convertButton.addEventListener('click', convertCurrency);

// 3. Attach click listener to the swap button
swapButton.addEventListener('click', swapCurrencies);

// 4. Also convert on change in the selectors or amount input for a better UX
amountInput.addEventListener('input', convertCurrency);
fromCurrencySelect.addEventListener('change', convertCurrency);
toCurrencySelect.addEventListener('change', convertCurrency);


const input = document.querySelector(".theme-switcher input");
input.addEventListener("change", (e) => {
    if (e.target.checked) {
        document.body.setAttribute("data-theme", "dark");
    } else {
        document.body.setAttribute("data-theme", "light");
    }
});

