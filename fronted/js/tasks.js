const token = localStorage.getItem('token')
if(!token){
    window.location.href = 'index.html'
}
function cargarTareas(){
    fetch("http://localhost:3000/api/tasks",{
        headers:
        {"Authorization":`Bearer ${token}`}
        }
)
    .then(res => res.json())
    .then(tareas =>{
        const lista = document.getElementById('cuerpoTabla')
        lista.innerHTML = ''
        tareas.forEach(tarea=>{
            const fila = document.createElement('tr')
            fila.innerHTML=`
            <td>${tarea.id}</td>
            <td>${tarea.titulo}</td>
            <td>${tarea.descripcion ||'Sin descripcion'}</td>
            <td>${tarea.estado}</td>
            <td><button onClick="cambiarEstado(${tarea.id},'${tarea.estado}')">${tarea.estado === 'pendiente' ? '⌛' : '✅'}</button></td>
            <td><button onClick="eliminarTarea(${tarea.id})">✖️</button></td>
            `
            lista.appendChild(fila)
        })
    })
    .catch(error => console.error("Error : ",error))
}
function eliminarTarea(id){
    fetch(`http://localhost:3000/api/tasks/${id}`,{
        method:"DELETE",
        headers:{
            "Authorization":`Bearer ${token}`
        }
    })
    .then(res => res.json())
    .then(()=>cargarTareas())
    .catch(error => console.error(error))
}
function cambiarEstado(id , estadoActual){
    const nuevoEstado = estadoActual === 'pendiente' ? 'completado': 'pendiente'
    fetch(`http://localhost:3000/api/tasks/${id}`,{
        method:"PUT",
        headers:{
            "Content-Type":"application/json",
            "Authorization":`Bearer ${token}`
        },
        body: JSON.stringify({estado : nuevoEstado})
    })
    .then(res => res.json())
    .then (()=>cargarTareas())
    .catch(error =>console.error(error))
}
cargarTareas()

document.getElementById('btnAgregar')
.addEventListener('click',(e)=>{e.preventDefault()
    fetch("http://localhost:3000/api/tasks",{
        method:"POST",
    headers:{
        "Content-Type":"application/json",
        "Authorization":`Bearer ${token}`},
    body:JSON.stringify({
        titulo : document.getElementById('inputTarea').value,
        descripcion : document.getElementById('inputDescripcion').value})
        
})
.then (res => res.json())
.then(()=> cargarTareas())
.catch(error => console.error(error))
})
document.getElementById('btnLogout').addEventListener('click',()=>{
    localStorage.removeItem('token')
        window.location.href = 'index.html'
    
})


