const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require ('jsonwebtoken');
const db = require('../db/database');

const router = express.Router();

//post /api/auth/register
router.post('/register',(req,res)=>{
    const {nombre, email, password}=req.body;

    //validamos campos
    if(!nombre||!email||!password){
        return res.status(400).json({error:'Todos los campos son obligatoria'});
    }
    try{
        //hashear la contraseña antes de guardarla 
        const hash = bcrypt.hashSync(password,10);
        //insertar usuario
        const stmt= db.prepare(`INSERT INTO usuarios(nombre,email,password)
            VALUES(?,?,?)`);
        const result = stmt.run(nombre,email,hash);
        res.status(201).json({message:'Usuario creado exitosamente',
            id:result.lastInsertRowid})
    }catch(error){
        //email duplicado
        if(error.message.includes('UNIQUE')){
            return res.status(400).json({error : 'El email ya esta registrado'});
        }
        res.status(500).json({error : 'Error del servidor'});
    }
});
//post /api/auth/login
router.post('/login',(req,res)=>{
    const{email,password}=req.body

    //validamos campos
    if(!email||!password){
        return res.status(400).json({error : 'Email y contraseña requeridos'});
    }
    //buscar usuarios
    const usuario = db.prepare('SELECT * FROM usuarios WHERE email =?').get(email);
    if(!usuario){
        return res.status(401).json({error : 'Credenciales incorrectas'});
    }
    //verificar contraseña
    const passwordValida = bcrypt.compareSync(password,usuario.password);
    if(!passwordValida){
        return res.status(401).json({error : 'Credenciales incorrectas'})
    }
    //generar jwt
    const token = jwt.sign({
        id:usuario.id , nombre: usuario.nombre , email : usuario.email},
        process.env.JWT_SECRET,{expiresIn:'24h'}
    );
    res.json({message:'Login exitoso',token,usuario:{id:usuario.id,nombre:usuario.nombre,email:usuario.email}})

});
module.exports= router;