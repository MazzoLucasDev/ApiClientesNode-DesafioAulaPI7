export const validarCliente = (req,res,next) => {
    const {nome,email,telefone} = req.body();

    if (!nome || typeof nome !== "string") {
        return res.status(400).json({error: "O campo nome deve estar preenchido e deve apenas ter caracteres de texto!"});
    }

    if (!email || typeof email !== "string") {
        return res.status(400).json({error: "O campo email deve estar preenchido e deve apenas ter caracteres de texto!"});
    }

    if (typeof telefone !== "number"){
        return res.status(400).json({error: "Telefone deve ser apenas números!"});
    }

    if (telefone == null) {
        return res.status(400).json({error: "Preencha o campo de telefone!"});
    }
    
    next();
}