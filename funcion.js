function iniciarSesion(event){
    event.preventDefault();

    let correo = document.querySelector(
        'input[type="email"]'
    ).value;

    let contraseña =
        document.getElementById("password").value;

    let mensaje =
        document.getElementById("mensaje");

    if(correo === "" || contraseña === ""){
        mensaje.innerHTML =
            "⚠ Completa todos los campos";
        mensaje.style.color = "red";
    }else{
        mensaje.innerHTML =
            "✅ Inicio de sesión correcto";
        mensaje.style.color = "green";
    }
}

function mostrarPassword(){
    let input =
        document.getElementById("password");

    if(input.type === "password"){
        input.type = "text";
    }else{
        input.type = "password";
    }
}