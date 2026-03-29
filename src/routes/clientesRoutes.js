import { getCliente, getClienteById, postCliente, putCliente, deleteCliente } from "../controllers/clientesController.js";
import { Router } from "express";
import { idNotFound, idNotFoundDelete } from "../middlewares/idNotFound.js";
import { logger } from "../middlewares/loggerMiddleware.js";
import { validarCliente } from "../middlewares/validarClienteMiddleware.js";

const router = Router();

router.get("/clientes", getCliente);
router.get("/clientes/:id",idNotFound, getClienteById);
router.post("/clientes",postCliente);
router.put("/clientes/:id", idNotFound ,putCliente);
router.delete("/clientes/:id",idNotFoundDelete,deleteCliente);

export default router;