import WebSocket from "ws";

type UserEventHandler = (data: any) => void;

export class StreamManager {
  private apiWs: WebSocket | null = null;
  private userWs: WebSocket | null = null;

  private listenKey: string | null = null;
  private pingInterval: NodeJS.Timeout | null = null;
  private reconnectTimeout: NodeJS.Timeout | null = null;

  private id = 0;

  constructor(
    private apiUrl: string,
    private userBaseUrl: string,
    private apiKey: string,
    private onUserEvent: UserEventHandler,
  ) {}

  // запускает стрим
  public start() {
    this.connectApi();
  }

  // создает мастер стрим -> получает ключ -> коннектит юзер API -> начинает пинговать каждын n минут
  private connectApi() {
    this.apiWs = new WebSocket(this.apiUrl);

    this.apiWs.onopen = () => {
      this.requestListenKey();
    };

    this.apiWs.onmessage = (event) => {
      const data = JSON.parse(event.data as string);

      if (data.id === "start") {
        this.listenKey = data.result.listenKey;
        console.log(data);
        console.log("ListenKey получен:", this.listenKey);

        this.connectUserStream();
        this.startPing();
      }
    };

    this.apiWs.onerror = (err) => {
      console.error("API WS error:", err);
    };
  }

  // ютилит функция для отправки отправки запроса для получения мастер ключа
  private requestListenKey() {
    this.apiWs?.send(
      JSON.stringify({
        id: "start",
        method: "userDataStream.start",
        params: {
          apiKey: this.apiKey,
        },
      }),
    );
  }

  // отдельная функция для подключения юзер стрима при колпучении ключа, будет вызвана только при получении ключа
  private connectUserStream() {
    if (!this.listenKey) return;

    const url = `${this.userBaseUrl}/ws/${this.listenKey}`;
    console.log(url);
    this.userWs = new WebSocket(url);

    this.userWs.onopen = () => {
      console.log("User stream connected");
    };

    this.userWs.onmessage = (event) => {
      const data = JSON.parse(event.data as string);
      console.log(data);
      this.onUserEvent(data);
    };

    this.userWs.onclose = () => {
      console.log("User stream closed. Reconnecting...");
      this.scheduleReconnect();
    };

    this.userWs.onerror = (err) => {
      console.error("User WS error:", err);
    };
  }

  // ютилити функция для пингования раз в n секунд чтобы ключ не протух
  private startPing() {
    this.stopPing();

    this.pingInterval = setInterval(
      () => {
        if (!this.listenKey) return;

        this.apiWs?.send(
          JSON.stringify({
            id: this.id++,
            method: "userDataStream.ping",
            params: {
              apiKey: this.apiKey,
            },
          }),
        );

        console.log("Ping sent");
      },
      50 * 60 * 1000,
    ); // ~50 мин
  }

  // очищает интервал если он существут и останавляет
  private stopPing() {
    if (this.pingInterval) {
      clearInterval(this.pingInterval);
      this.pingInterval = null;
    }
  }

  // логика реконекта
  private scheduleReconnect() {
    if (this.reconnectTimeout) return;

    this.reconnectTimeout = setTimeout(() => {
      console.log("Reconnecting user stream...");

      this.cleanupUserWs();

      if (this.listenKey) {
        this.connectUserStream();
      }

      this.reconnectTimeout = null;
    }, 1000);
  }

  // закрывает вебсокет
  private cleanupUserWs() {
    if (this.userWs) {
      this.userWs.close();
      this.userWs = null;
    }
  }

  public stop() {
    this.stopPing();

    if (this.apiWs) {
      this.apiWs.close();
      this.apiWs = null;
    }

    this.cleanupUserWs();
  }
}
