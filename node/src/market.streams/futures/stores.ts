import type {
  BookTicker,
  AssetBalance,
  Position,
  Order,
} from "./futuresMaket.types.js";

// type Listener = () => void;
type Listener<T> = (state: T) => void;

export const bestBAStore = {
  dataPrevious: null as {} | null,
  dataCurrent: null as {} | null,

  listeners: [] as Listener[],

  subscribe(listener: Listener) {
    this.listeners.push(listener);
  },

  notify() {
    this.listeners.forEach((l) => l());
  },

  updateCurrent(streamData: BookTicker) {
    this.dataPrevious = this.dataCurrent;

    this.dataCurrent = {
      currentDate: new Date(),
      eventDate: streamData.E,
      bidPrice: streamData.b,
      bidQuantity: streamData.B,
      askPrice: streamData.a,
      askQuantity: streamData.A,
    };

    this.notify();
  },
};

export class EventEmitter<T> {
  private listeners: Set<Listener<T>> = new Set();

  subscribe(listener: Listener<T>) {
    this.listeners.add(listener);

    return () => this.listeners.delete(listener);
  }

  emit(state: T) {
    for (const listener of this.listeners) {
      try {
        listener(state);
      } catch (e) {
        console.error("Listener error:", e);
      }
    }
  }
}

// export class MarketStore {
//   private bestBidAsk: Map<string, string> = new Map();
// }

export class UserStore {
  private balances: Map<string, AssetBalance> = new Map();
  private positions: Map<string, Position> = new Map();
  private orders: Map<number, Order> = new Map();

  private emitter = new EventEmitter<this>();

  // -------- SUBSCRIBE --------

  subscribe(listener: (store: this) => void) {
    return this.emitter.subscribe(listener);
  }

  private notify() {
    this.emitter.emit(this);
  }

  // -------- BALANCE --------

  updateBalance(b: AssetBalance) {
    this.balances.set(b.asset, b);
    this.notify();
  }

  getBalances() {
    return Array.from(this.balances.values());
  }

  // -------- POSITION --------

  updatePosition(p: Position) {
    this.positions.set(p.symbol, p);
    this.notify();
  }

  getPositions() {
    return Array.from(this.positions.values());
  }

  // -------- ORDER --------

  updateOrder(o: Order) {
    this.orders.set(o.orderId, o);
    this.notify();
  }

  getOrders() {
    return Array.from(this.orders.values());
  }
}
