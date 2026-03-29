export let clientes = [];

let idAtual = 0;

export const getCliente = (req,res) => {
    return res.status(200).json({mensagem: "Lista:" , clientes});
}

export const postCliente = (req,res) => {
    const {nome, telefone, email} = req.body;
    const newCliente = {
        id : idAtual++,
        nome,
        telefone,
        email
    }
    clientes.push(newCliente);
    return res.status(201).json({mensagem: "Cliente criado com sucesso!", newCliente});

}

export const getClienteById = (req,res) => {
    const findCliente = req.find;

    return res.status(200).json({mensagem: "Cliente encontrado!\n", findCliente});
}

export const putCliente = (req,res) => {
    
    const findCliente = req.find;

    const {nome,telefone,email} = req.body;
    findCliente.nome = nome;
    findCliente.email = email;
    findCliente.telefone = telefone;
    return res.status(200).json({mensagem: "Cliente atualizado com sucesso!\n" , findCliente});
}

export const deleteCliente = (req,res) => {

    const index = req.index

    clientes.splice(index,1);

    return res.status(200).json({mensagem: "Cliente excluido com sucesso!"});
}