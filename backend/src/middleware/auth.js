const jwt = require ('jsonwebtoken');

module.exports = (req,res,next)=>{
    //obtener el token del header
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    //si no hay token => 401
    if(!token){
        return res.status(401).json({error :'Token requerido'});
    }
    try{
        const usuario = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = usuario; //guardamos usuario en el request
        next() //continuar al siguiente middleware/ruta
    }catch(error){
        return res.status(401).json({error:'Token invalido o vencido'});
    }
};