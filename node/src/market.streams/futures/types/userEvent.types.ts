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

export type UserStreamEvent = AccountUpdateEvent;
