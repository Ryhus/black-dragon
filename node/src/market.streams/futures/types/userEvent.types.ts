// ACCOUNT_UPDATE
type MarginType = "isolated" | "cross";
type PositionSide = "BOTH" | "LONG" | "SHORT";

export interface Balance {
  a: string; // asset
  wb: string; // wallet balance
  cw: string; // cross wallet balance
  bc?: string; // balance change (optional)
}

export interface Position {
  s: string; // symbol
  pa: string; // position amount
  ep: string; // entry price
  bep: string; // breakeven price
  cr: string; // accumulated realized
  up: string; // unrealized PnL
  mt: MarginType;
  iw: string; // isolated wallet
  ps: PositionSide;
}

export interface AccountUpdateData {
  m: string; // event reason (e.g. ORDER)
  B: Balance[];
  P: Position[];
}

export interface AccountUpdateEvent {
  e: "ACCOUNT_UPDATE"; // event type
  E: number; // event time
  T: number; // transaction time
  a: AccountUpdateData;
}

// ======================

//ORDER_TRADE_UPDATE
type Side = "BUY" | "SELL";

type OrderType =
  | "LIMIT"
  | "MARKET"
  | "STOP"
  | "STOP_MARKET"
  | "TAKE_PROFIT"
  | "TAKE_PROFIT_MARKET"
  | "TRAILING_STOP_MARKET"
  | "LIQUIDATION";

type ExecutionType =
  | "NEW"
  | "CANCELED"
  | "CALCULATED"
  | "EXPIRED"
  | "TRADE"
  | "AMENDMENT";

type OrderStatus =
  | "NEW"
  | "PARTIALLY_FILLED"
  | "FILLED"
  | "CANCELED"
  | "EXPIRED"
  | "EXPIRED_IN_MATCH";

type TimeInForce = "GTC" | "IOC" | "FOK" | "GTX";

type WorkingType = "MARK_PRICE" | "CONTRACT_PRICE";

type PriceMatchMode = "OPPONENT" | "QUEUE";

type StopPriceWorkingType = "CONTRACT_PRICE" | "MARK_PRICE";

type ClientOrderId = string;
type Symbol = string;

type CommissionAsset = string;

type Timestamp = number;

interface OrderTradeUpdate {
  s: Symbol; // symbol
  c: ClientOrderId;

  S: Side;
  o: OrderType;

  f: TimeInForce;

  q: string; // original quantity
  p: string; // price
  ap: string; // average price

  sp: string; // stop price

  x: ExecutionType;
  X: OrderStatus;

  i: number; // order id

  l: string; // last filled qty
  z: string; // cumulative filled qty

  L: string; // last price

  N: CommissionAsset;
  n: string; // commission

  T: Timestamp; // trade time
  t: number; // trade id

  b: string; // bids notional
  a: string; // ask notional

  m: boolean; // is maker
  R: boolean; // reduce only

  wt: WorkingType;
  ot: OrderType;

  ps: PositionSide;

  cp: boolean;

  AP?: string; // activation price
  cr?: string; // callback rate

  pP: boolean;

  si: number;
  ss: number;

  rp: string; // realized pnl

  V?: string; // STP mode
  pm?: PriceMatchMode;

  gtd?: number;

  er: string; // expiry reason (0-9)
}

export interface OrderTradeUpdateEvent {
  e: "ORDER_TRADE_UPDATE";
  E: Timestamp;
  T: Timestamp;

  o: OrderTradeUpdate;
}

// =========================

export type UserStreamEvent = AccountUpdateEvent | OrderTradeUpdateEvent;
