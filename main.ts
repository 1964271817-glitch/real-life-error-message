import { mkdirSync, writeFileSync } from "node:fs";

// Choice: HTTP 410 means "Gone" permanently — exactly the left sock's status.
// The dryer returning its partner plus lint "arranged like evidence" turns a
// universal laundry mystery into a deadpan incident report in one sentence.
const message =
  "Error 410: Left sock permanently gone; dryer returned its partner, zero explanation, and lint arranged like evidence.";

const wordCount = message.trim().split(/\s+/).length;
if (message.length < 1 || message.length > 180) {
  throw new Error(`Entry must be 1-180 characters; got ${message.length}.`);
}
if (wordCount > 25) {
  throw new Error(`Entry must be at most 25 words; got ${wordCount}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", message + "\n", "utf8");
console.log(message);
console.log(`(${message.length} characters, ${wordCount} words)`);
