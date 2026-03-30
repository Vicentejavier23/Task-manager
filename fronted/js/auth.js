document.getElementById('formLogin')
.addEventListener('submit',(e)=>{e.preventDefault()//se utiliza para evitar que se recargue la pagina cuando se envia el formulario
    document.getElementById('nombre').classList.add('oculto')//sirve para oculta el nombre cuando se haga click en iniciar sesion
fetch("http://localhost:3000/api/auth/login",{
    method:"POST",
    headers:{
        "Content-Type":"application/json"
    },
    body:JSON.stringify({
        email: document.getElementById('email').value,//se le coloca .value para obtener lo que escribio el usuario
        password:document.getElementById('password').value
    })
    })
    .then(res => res.json())
    .then (data => {
        if(data.token){
        localStorage.setItem('token',data.token)
        window.location.href = "dashboard.html"//sirve para redirigir al usuario a dashboard
        }else{
            alert(data.error)
        }
    })
    .catch(error => console.error("Error",error))
    })

document.getElementById('btnRegistro')
.addEventListener('click',(e)=>{e.preventDefault()
    document.getElementById('nombre').classList.remove('oculto')//sirve para llamar a nombre cuando se haga click en registrarse
    fetch("http://localhost:3000/api/auth/register",{
    method:"POST",
    headers:{
        "Content-Type":"application/json"
    },
    body:JSON.stringify({
        nombre:document.getElementById('nombre').value,
        email:document.getElementById('email').value,
        password:document.getElementById('password').value
    })
    })
    .then (res => res.json())
    .then(data =>{
        if(data.token){
            localStorage.setItem('token',data.token)
            window.location.href = 'dashboard.html'
        }else{
            console.error("Error",error)
            alert(data.error)
        }
})
.catch(error => console.error("Error",error))
})
