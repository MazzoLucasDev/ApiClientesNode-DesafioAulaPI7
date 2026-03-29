export const notFound = (req,res,next) => {
    return res.status(404).json({error: "Rota nao encontrada"});
    next();
}