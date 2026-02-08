const express = require("express");
const cors = require("cors");

const claimRoutes = require("./routes/claimRoutes");

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173"
  })
);
app.use(express.json());

app.use("/api/claims", claimRoutes);

module.exports = app;
