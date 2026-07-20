express = require("express");

app = express();

app.get("/", (req, res) => {
  res.send("Hello from the express app");
});

app.listen("3000", () => {
  console.log("Server is running on port 3000");
});
