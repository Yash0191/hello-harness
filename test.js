
const assert = require("assert");
const { getMessage } = require("./app");

assert.strictEqual(
  getMessage(),
  "Hello from Harness CI/CD!"
);

console.log("All tests passed successfully!");
