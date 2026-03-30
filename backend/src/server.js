import express from "express";

const app = express();
const PORT = 8000;

app.get("/", (req, res) => {
  res.send("Backend Server in running");
});

app.listen(PORT, () => {
  console.log(`Server is running on Port : http://localhost:${PORT}`);
});