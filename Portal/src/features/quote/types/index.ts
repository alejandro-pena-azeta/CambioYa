export interface ConversionRequest {
  fromCurrency: string;
  toCurrency: string;
  amount: number;
}

export interface ConversionResult extends ConversionRequest {
  convertedAmount: number;
  rate: number;
  calculatedAt: string;
}

export interface SaveQuoteRequest extends ConversionResult {
  customerName?: string;
}

export interface SavedQuote extends SaveQuoteRequest {
  id: string;
  createdAt: string;
}
