export function UserEventHandler(store: any, data: any) {
  if (data.e === "ACCOUNT_UPDATE") {
    store.updateBalance(data.a.B);
    store.updatePosition(data.a.P);
  }

  if (data.e === "ORDER_TRADE_UPDATE") {
    store.updateOrder(data.o);
  }
}
