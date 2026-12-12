import { mkdirSync, writeFileSync } from "node:fs";

// Draft 1 ended at "I just live here." — the wallet sounded resigned, not
// funny. Revision: the colon turns the three charges into one itemised
// accusation, and ", I don't make the decisions" lets the wallet deflect
// the blame as the punchline — after a $37.50 candle called "Savings,"
// somebody clearly wasn't making good ones.
const message =
  "Don't look at me like that — $612 car payment, $94 phone bill, $37.50 on a candle called \"Savings\": I just live here, I don't make the decisions.";

const characters = [...message].length;
if (characters > 200) {
  throw new Error(`message is ${characters} characters, over the 200 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", message + "\n", "utf8");
console.log(message);
