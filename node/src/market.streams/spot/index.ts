import "dotenv/config";
import WebsoSocket from "ws";
import type { Kline } from "./spotMarket.types.js";

const SPOT_BASE_ADDRESS = process.env.SPOT_BASE_STREAM as string;
const SINGLE_STREAM = "/ws/";
const PAIR = "dogeusdc";
const STREAM_TYPE = "@kline_15m";

const STREAM_URL = SPOT_BASE_ADDRESS + SINGLE_STREAM + PAIR + STREAM_TYPE;
const singleStream = new WebsoSocket(STREAM_URL);

singleStream.onopen = () => {
  console.log(`Connected to ${STREAM_URL}`);
};

singleStream.onclose = () => {
  console.log(`Disconected from ${STREAM_URL}`);
};

singleStream.onerror = (err) => {
  console.error("Error:", err);
};

singleStream.onmessage = (event) => {
  const data = JSON.parse(event.data as string) as Kline;
  console.log(new Date(data.E), "|", data.k.o, "|", data.k.c);
};
