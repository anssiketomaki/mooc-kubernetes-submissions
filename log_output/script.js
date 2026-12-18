import { randomUUID } from "node:crypto";

const id = randomUUID(); // stored in memory once

setInterval(() => {
  const timestamp = new Date().toISOString();
  console.log(`${timestamp}: ${id}`);
}, 5000);
