const express = require ('express');
const auth = require ('../middleware/auth');
const db = require('../db/database');

const router = express.Router();

//todas las rutas requieren jwt
router.use(auth);

//get /api/tasks - obtener mis tareas
router.get('/',(req,res)=>{
    const tareas = db.prepare(
        'SELECT * FROM tareas WHERE usuario_id = ? ORDER BY created_at DESC'
    ).all(req.usuario.id);
    res.json(tareas)
});

//post api/tasks - crear tarea
router.post('/',(req,res)=> {
    const {titulo,descripcion,estado}=req.body
    if(!titulo){
        return res.status(400).json({error : 'El titulo es requerido'});
    }
    const result = db.prepare(`
        INSERT INTO tareas (usuario_id,titulo,descripcion,estado)VALUES(?,?,?,?)`).run(req.usuario.id,titulo,descripcion,estado ||'pendiente');
    res.status(201).json({message : 'Tarea creada',id:result.lastInsertRowid});
});
//put /api/task - actualizar tarea
router.put('/:id',(req,res)=>{
    const {titulo,descripcion,estado}=req.body;

    //verificar que la tarea existe y pertenece al usuario
    const tarea = db.prepare(
        'SELECT * FROM tareas WHERE id = ? AND usuario_id =?'
    ).get(req.params.id,req.usuario.id);
    if(!tarea){
        return res.status(404).json({error : 'Tarea no encontrada'});
    }
    db.prepare(`
        UPDATE tareas SET titulo = ?, descripcion = ?,estado=? WHERE id=? AND usuario_id=?`).run(
            titulo ||tarea.titulo,
            descripcion || tarea.descripcion,
            estado || tarea.estado,
            req.params.id,
            req.usuario.id
        );
        res.json({message: 'Tarea actualizada'});
});

router.delete('/:id',(req,res)=>{
    const result = db.prepare('DELETE FROM tareas WHERE id=? AND usuario_id=?').run(
        req.params.id,req.usuario.id
    );
    if(result.changes ===0){
        return res.status(404).json({error : 'Tarea no encontrada'});
    }
    res.json({message:'Tarea eliminada'});
})
module.exports = router;