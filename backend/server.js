const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv')

//carga variables de entorno 
dotenv.config();

const app = express();

//middlewares globlales
app.use(cors());//permite peticiones del fronted
app.use(express.json()); //parsea el body como json
app.use(express.urlencoded({ extended: true }));
//rutas
app.use('/api/auth',require('./src/routes/auth'));
app.use('/api/tasks',require('./src/routes/tasks'));

//rutas de pruebas
app.get('/',(req,res)=>{
    res.json ({message:'✅ Task manager API funcionando'});
});

//iniciar servidor
const PORT = process.env.PORT||3000;
app.listen(PORT,()=>{
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`)
})