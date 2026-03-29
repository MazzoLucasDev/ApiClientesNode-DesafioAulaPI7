import { clientes } from "../controllers/clientesController.js";

export const idNotFound = (req,res,next) => {
    const id = parseInt(req.params.id);

    const find = clientes.find((cliente) => cliente.id === id);

    if (!find) {
        return res.status(404).json({error: "Cliente nao encontrado!"});
    }

    req.find = find;

    next();
}

export const idNotFoundDelete = (req,res,next) => {
    const id = parseInt(req.params.id);
    const index = clientes.findIndex ((cliente) => cliente.id === id); 
        
    if (index === -1) {
        return res.status(404).json({error: "Cliente nao encontrado!"});
    } 

    req.index = index;

    next();
}