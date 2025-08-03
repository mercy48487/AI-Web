document.addEventListener('DOMContentLoaded', () => {
    // Get all necessary DOM elements
    const amountInput = document.getElementById('amount');
    const fromCurrencySelect = document.getElementById('from-currency');
    const toCurrencySelect = document.getElementById('to-currency');
    const swapBtn = document.getElementById('swap-btn');
    const resultText = document.getElementById('result-text');

    // Hardcoded exchange rates for demonstration.
    // We use the provided rate for INR to USD, and calculate the inverse
    // for USD to INR to maintain the highest accuracy possible.
    const exchangeRates = {
        INR_to_USD: 0.011,
        USD_to_INR: 1 / 0.011, // This ensures the rate is a precise inverse
    };

    // Function to perform the currency conversion
    const convertCurrency = () => {
        const amount = parseFloat(amountInput.value);
        const fromCurrency = fromCurrencySelect.value;
        const toCurrency = toCurrencySelect.value;

        // Handle invalid input
        if (isNaN(amount) || amount <= 0) {
            resultText.textContent = 'Please enter a valid amount.';
            return;
        }

        let convertedAmount = 0;

        // Conversion logic
        if (fromCurrency === 'INR' && toCurrency === 'USD') {
            convertedAmount = amount * exchangeRates.INR_to_USD;
        } else if (fromCurrency === 'USD' && toCurrency === 'INR') {
            convertedAmount = amount * exchangeRates.USD_to_INR;
        } else {
            // If currencies are the same, no conversion is needed
            convertedAmount = amount;
        }

        // Display the result, formatted to 2 decimal places for currency
        resultText.textContent = `${amount.toFixed(2)} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurrency}`;
    };

    // Function to swap the selected currencies
    const swapCurrencies = () => {
        const fromValue = fromCurrencySelect.value;
        const toValue = toCurrencySelect.value;
        fromCurrencySelect.value = toValue;
        toCurrencySelect.value = fromValue;
        convertCurrency(); // Re-run conversion after swap
    };

    // Attach event listeners to trigger the conversion
    amountInput.addEventListener('input', convertCurrency);
    fromCurrencySelect.addEventListener('change', convertCurrency);
    toCurrencySelect.addEventListener('change', convertCurrency);
    swapBtn.addEventListener('click', swapCurrencies);

    // Initial conversion when the page loads
    convertCurrency();
});
