import express from "express";
import clientesRoutes from "./routes/clientesRoutes.js";
import { logger } from "./middlewares/loggerMiddleware.js";
import { notFound } from "./middlewares/notFound.js";


const app = express();

app.use(express.json());
app.use(logger);

app.use(clientesRoutes);



app.use(notFound);
export default app;