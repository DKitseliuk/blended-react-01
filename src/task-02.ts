type Currency = 'USD' | 'EUR' | 'UAH';

interface CurrencyProps {
  amount: number;
  currency: Currency;
}

function convertCurrency({ amount, currency }: CurrencyProps): void {
  console.log('task-02 -', `Converting ${amount} to ${currency}`);
}

convertCurrency({ amount: 150, currency: 'USD' });
