import "dotenv/config";

import { subscribeToMarketStream } from "./futuresMarketStream.js";
import { bestBAStore } from "./stores.js";
import { StreamManager } from "./StreamManager.js";

// const markeStream = subscribeToMarketStream();
// markeStream.connect();
// markeStream.subscribe(["dogeusdc@kline_15m", "dogeusdc@bookTicker"]);

// bestBAStore.subscribe(() => {
//   bestBAStore.dataCurrent;
// });

const userStream = new StreamManager(
  process.env.FUTURES_API_STREAM as string,
  process.env.FUTURES_BASE_STREAM as string,
  process.env.API_KEY_F as string,
  (data) => {
    console.log("User event:", data);
  },
);

userStream.start();
