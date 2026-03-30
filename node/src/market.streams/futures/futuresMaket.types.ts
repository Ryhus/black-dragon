//https://developers.binance.com/docs/binance-spot-api-docs/web-socket-streams

type klineIntervals =
  | "1s"
  | "1m"
  | "3m"
  | "5m"
  | "15m"
  | "30m"
  | "1h"
  | "2h"
  | "4h"
  | "6h"
  | "8h"
  | "12h"
  | "1d"
  | "3d"
  | "1w"
  | "1M";

export interface ReferencePrice {
  e: "referencePrice";
  s: string;
  r: string;
  t: number;
}

export interface AggTrade {
  e: "aggTrade";
  E: number;
  s: string;
  a: number;
  p: string;
  q: string;
  f: number;
  l: number;
  T: number;
  m: boolean;
  M: boolean;
}

export interface Trade {
  e: "trade"; // Event type
  E: number; // Event time
  s: string; // Symbol
  t: number; // Trade ID
  p: string; // Price
  q: string; // Quantity
  T: number; // Trade time
  m: boolean; // Is the buyer the market maker?
  M: boolean; // Ignore
}

export interface Kline {
  e: "kline"; // Event type
  E: number; // Event time
  s: string; // Symbol
  k: {
    t: number; // Kline start time
    T: number; // Kline close time
    s: string; // Symbol
    i: klineIntervals; // Interval
    f: number; // First trade ID
    L: number; // Last trade ID
    o: string; // Open price
    c: string; // Close price
    h: string; // High price
    l: string; // Low price
    v: string; // Base asset volume
    n: number; // Number of trades
    x: boolean; // Is this kline closed?
    q: string; // Quote asset volume
    V: string; // Taker buy base asset volume
    Q: string; // Taker buy quote asset volume
    B: string; // Ignore
  };
}

export interface ContinuosKline {
  e: "continuous_kline"; // Event type
  E: number; // Event time
  ps: string; // Pair
  ct: string; // Contract type
  k: {
    t: number; // Kline start time
    T: number; // Kline close time
    i: klineIntervals; // Interval
    f: number; // First updateId
    L: number; // Last updateId
    o: string; // Open price
    c: string; // Close price
    h: string; // High price
    l: string; // Low price
    v: string; // volume
    n: number; // Number of trades
    x: boolean; // Is this kline closed?
    q: string; // Quote asset volume
    V: string; // Taker buy volume
    Q: string; //Taker buy quote asset volume
    B: string; // Ignore
  };
}

export interface MiniTicker {
  e: "24hrMiniTicker"; // Event type
  E: number; // Event time
  s: string; // Symbol
  c: string; // Close price
  o: string; // Open price
  h: string; // High price
  l: string; // Low price
  v: string; // Total traded base asset volume
  q: string; // Total traded quote asset volume
}

export interface AllMiniTicker {
  e: "24hrMiniTicker"; // Event type
  E: number; // Event time
  s: string; // Symbol
  c: string; // Close price
  o: string; // Open price
  h: string; // High price
  l: string; // Low price
  v: string; // Total traded base asset volume
  q: string; // Total traded quote asset volume
}

export interface Ticker {
  e: "24hrTicker"; // Event type
  E: number; // Event time
  s: string; // Symbol
  p: string; // Price change
  P: string; // Price change percent
  w: string; // Weighted average price
  x: string; // First trade(F)-1 price (first trade before the 24hr rolling window)
  c: string; // Last price
  Q: string; // Last quantity
  b: string; // Best bid price
  B: string; // Best bid quantity
  a: string; // Best ask price
  A: string; // Best ask quantity
  o: string; // Open price
  h: string; // High price
  l: string; // Low price
  v: string; // Total traded base asset volume
  q: string; // Total traded quote asset volume
  O: number; // Statistics open time
  C: number; // Statistics close time
  F: number; // First trade ID
  L: number; // Last trade Id
  n: number; // Total number of trades
}

export interface TickerRollingWindow {
  e: string; // Event type
  E: number; // Event time
  s: string; // Symbol
  p: string; // Price change
  P: string; // Price change percent
  o: string; // Open price
  h: string; // High price
  l: string; // Low price
  c: string; // Last price
  w: string; // Weighted average price
  v: string; // Total traded base asset volume
  q: string; // Total traded quote asset volume
  O: number; // Statistics open time
  C: number; // Statistics close time
  F: number; // First trade ID
  L: number; // Last trade Id
  n: number; // Total number of trades
}

export interface AllMarketTickerRollingWindow {
  e: string; // Event type
  E: number; // Event time
  s: string; // Symbol
  p: string; // Price change
  P: string; // Price change percent
  o: string; // Open price
  h: string; // High price
  l: string; // Low price
  c: string; // Last price
  w: string; // Weighted average price
  v: string; // Total traded base asset volume
  q: string; // Total traded quote asset volume
  O: number; // Statistics open time
  C: number; // Statistics close time
  F: number; // First trade ID
  L: number; // Last trade Id
  n: number; // Total number of trades
}

export interface BookTicker {
  currentDate?: Date;
  e: "bookTicker"; // event type
  u: number; // order book updateId
  E: number; // event time
  T: number; // transaction time
  s: string; // symbol
  b: string; // best bid price
  B: string; // best bid qty
  a: string; // best ask price
  A: string; // best ask qty
}

export interface AVGPrice {
  e: "avgPrice"; // Event type
  E: number; // Event time
  s: string; // Symbol
  i: string; // Average price interval
  w: string; // Average price
  T: number; // Last trade time
}

export interface Depth {
  e: "depthUpdate"; // Event type
  E: number; // Event time
  s: string; // Symbol
  U: number; // First update ID in event
  u: number; // Final update ID in event
  b: [
    // Bids to be updated
    [
      string, // Price level to be updated
      string, // Quantity
    ],
  ];
  a: [
    // Asks to be updated
    [
      string, // Price level to be updated
      string, // Quantity
    ],
  ];
}

export type AssetBalance = {
  asset: string;
  walletBalance: number;
  crossWalletBalance: number;
};

export type Position = {
  symbol: string;
  positionAmt: number;
  entryPrice: number;
};

export type OrderStatus =
  | "NEW"
  | "PARTIALLY_FILLED"
  | "FILLED"
  | "CANCELED"
  | "REJECTED";

export type Order = {
  symbol: string;
  orderId: number;
  status: OrderStatus;
  side: "BUY" | "SELL";
  price: number;
  quantity: number;
};
