export interface DecodedSymbol {
  data: string;
  error: string | null;
}

export interface DecodedResult {
  type: string;
  symbol: DecodedSymbol[];
}
