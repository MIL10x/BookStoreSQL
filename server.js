const express = require("express");
const app = express();
const cors = require("cors");
const authmiddleware = require("./Middleware/authMiddleware");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");

app.use(express.json());

app.use(
  cors({
    origin: ["http://localhost:5174"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(morgan("dev"));

app.use(cookieParser());

app.use("/user", require("./routes/userroute"));

app.use("/book", authmiddleware, require("./routes/bookroutes"));

app.listen(2028, "127.0.0.1", () =>
  console.log("server is running in port http://localhost:2028")
);
