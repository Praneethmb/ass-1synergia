const http = require("http");
const url = require("url");

const PORT = 3000;

const menu = [
  { id: 1, dishName: "Paysa", price: 100 },
  { id: 2, dishName: "Pizza", price: 300 },
  { id: 3, dishName: "Burger", price: 400 },
];

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const method = req.method;
 const path = parsedUrl.pathname;

  res.setHeader("Content-Type", "application/json");

  if (method === "GET" && path === "/menu") {
    res.writeHead(200);
    res.end(JSON.stringify(menu));
  }


  else if (method === "GET" && path.startsWith("/menu/")) {
    const id = parseInt(path.split("/")[2]);
    const item = menu.find((item) => item.id === id);

    if (item) {
      res.writeHead(200);
      res.end(JSON.stringify(item));
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ error: "Item not found" }));
    }
  }

  else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: "Route not found" }));
  }
});

server.listen(PORT, () => {
  console.log('Server is running on http://localhost:${PORT}');
});