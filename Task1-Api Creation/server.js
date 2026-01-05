import express from "express";
import { connectDB } from "./config/connectDb.js";
import errorMiddleware from "./middlewares/error-middleware.js";
import eventRoutes from "./routes/event.routes.js";

const app = express();

const port = 3000;

connectDB();

app.use(express.json());

app.use("/api/v3/app", eventRoutes);
app.use(errorMiddleware);

app.listen(port, () => {
  console.log(`Event Api is running on http://localhost:${port}`);
});
