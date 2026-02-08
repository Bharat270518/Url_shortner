require("dotenv").config();
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const { connectToMongoDB } = require("./connect");
const urlRoute = require("./routes/url");
const staticRoute = require("./routes/staticRouter");

const app = express();
const PORT = 8001;

// 1. Database Connection
connectToMongoDB(process.env.MONGO_URL)
  .then(() => console.log("Database connected successfully"))
  .catch((err) => console.log("Database connection failed", err));

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use("/url", urlRoute);
app.use("/", staticRoute);

// 2. EXPORT THE APP (For Vercel)
module.exports = app;

// 3. LISTEN (For Local Development)
// This only runs if the file is executed directly (not imported by Vercel)
if (require.main === module) {
  app.listen(PORT, () => console.log(`Server started at PORT:${PORT}`));
}