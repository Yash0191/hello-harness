
const http = require("http");

const getMessage = () => "Hello from Harness CI/CD!";

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/html"
  });

  res.end(`
    <h1>${getMessage()}</h1>
    <p>My first DevOps project!</p>
  `);
});

if (require.main === module) {
  server.listen(3000, () => {
    console.log("App running on port 3000");
  });
}

module.exports = { getMessage };
