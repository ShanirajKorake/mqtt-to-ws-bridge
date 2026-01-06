const mqtt = require("mqtt");
const WebSocket = require("ws");

const MQTT_URL = "mqtt://192.168.0.8:1883"; // your broker
const MQTT_TOPIC = "iot/c2d/12345678/ack";

const wss = new WebSocket.Server({ port: 8080 });

const mqttClient = mqtt.connect(MQTT_URL);

mqttClient.on("connect", () => {
  console.log("MQTT connected");
  mqttClient.subscribe(MQTT_TOPIC);
});

mqttClient.on("message", (_, payload) => {
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(payload.toString());
    }
  });
});

wss.on("connection", () => {
  console.log("WebSocket client connected");
});

console.log("WebSocket server on ws://localhost:8080");
