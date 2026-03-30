import WebSocket from "ws";
import { bestBAStore } from "./stores.js";

export function subscribeToMarketStream() {
  const streamURL = process.env.FUTURES_BASE_STREAM + "/ws";

  let ws: WebSocket | null = null;
  let id = 0;
  const messageQueue: string[] = [];

  function connect() {
    ws = new WebSocket(streamURL);

    ws.onopen = () => {
      console.log(`Connected to ${streamURL}`);
      flushQueue();
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data as string);
      if (data.e === "bookTicker") {
        bestBAStore.updateCurrent(data);
      }
    };

    ws.onclose = () => {
      console.log("Disconnected. Reconnecting...");
      setTimeout(connect, 1000);
    };

    ws.onerror = (err) => {
      console.error("WebSocket error:", err);
    };
  }

  function send(message: {}) {
    const data = JSON.stringify(message);

    if (ws?.readyState === WebSocket.OPEN) {
      ws.send(data);
    } else {
      messageQueue.push(data);
    }
  }

  function flushQueue() {
    while (messageQueue.length > 0) {
      const msg = messageQueue.shift();
      if (msg) {
        ws?.send(msg);
      }
    }
  }

  return {
    connect,

    subscribe(params: string[]) {
      const message = messageQueue.push();
      send({
        method: "SUBSCRIBE",
        params,
        id: id++,
      });
    },

    unsubscribe(params: string[]) {
      send({
        method: "UNSUBSCRIBE",
        params,
        id: id++,
      });
    },
  };
}

//     const currentDate = bestBAStore.dataCurrent.currentDate;

//     if ((currentDate.getMinutes() + 1) % 15 === 0) {
//       if (currentDate.getSeconds() >= 55) {
//         console.log(bestBAStore);
//       }
//     }
//   };
// }
