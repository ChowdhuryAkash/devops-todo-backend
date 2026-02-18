const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const todoRoutes = require("./routes/todo.routes");
const errorHandler = require("./middlewares/error.middleware");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("combined"));

app.get("/health", (req, res) => {
  res.json({ status: "OK", version: process.env.APP_VERSION });
});

app.use("/api/v1/todos", todoRoutes);

app.use(errorHandler);

module.exports = app;
