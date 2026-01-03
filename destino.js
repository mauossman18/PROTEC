document.querySelectorAll(".btn-detalles").forEach(boton => {
    boton.addEventListener("click", () => {
        const tarjeta = boton.closest(".info-tarjeta");
        const descripcion = tarjeta.querySelector(".descripcion");

        if (descripcion.style.display === "block") {
            descripcion.style.display = "none";
            boton.textContent = "Ver detalles";
        } else {
            descripcion.style.display = "block";
            boton.textContent = "Ocultar";
        }
    });
});

// Variable global para simular si la sesión está iniciada
let sesionIniciada = false; // Cambiar a true para probar cuando ya inició sesión

$(document).ready(function(){

    // 2. Botón Reservar
    $('.btn-reservar').click(function(){
        if(!sesionIniciada){
            $('#loginModal2').fadeIn(); // modal de login
        } else {
            $('#reservaModal').fadeIn(); // modal de reserva
        }
    });

    // 3. Abrir modales de Registro e Inicio de sesión desde botones del header
    $('#abrirRegistro').click(function(){ $('#registroModal').fadeIn(); });
    $('#abrirLogin').click(function(){ $('#loginModal2').fadeIn(); });

    // 4. Cerrar modales
    $('#cerrarLogin').click(function(){ $('#loginModal').fadeOut(); }); // modal de reserva si se intentó reservar sin sesión
    $('#cerrarLogin2').click(function(){ $('#loginModal2').fadeOut(); });
    $('#cerrarReserva').click(function(){ $('#reservaModal').fadeOut(); });
    $('#cerrarRegistro').click(function(){ $('#registroModal').fadeOut(); });

    // 5. Enviar reserva
    $('#enviarReserva').click(function(){
        const nombre = $('#nombreReserva').val();
        const fecha = $('#fechaReserva').val();
        const lugar = $('#lugarReserva').val();

        if(!nombre || !fecha || !lugar){
            alert('Por favor complete todos los campos');
            return;
        }

        alert(`Reserva realizada:\nNombre: ${nombre}\nFecha: ${fecha}\nLugar: ${lugar}`);
        $('#reservaModal').fadeOut();
    });

    // 6. Registro de usuario
    $('#enviarRegistro').click(function(){
        const usuario = $('#usuarioRegistro').val();
        const pais = $('#paisRegistro').val();
        const correo = $('#correoRegistro').val();
        const pass = $('#contrasenaRegistro').val();
        const passRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

        if(!usuario || !pais || !correo || !pass){
            alert('Complete todos los campos');
            return;
        }

        if(!passRegex.test(pass)){
            alert('La contraseña debe tener mínimo 6 caracteres, con letras y números');
            return;
        }

        alert(`Usuario registrado:\n${usuario}\nPaís: ${pais}\nCorreo: ${correo}`);
        $('#registroModal').fadeOut();
        sesionIniciada = true; // Ahora se considera que el usuario ha iniciado sesión
    });

    // 7. Inicio de sesión
    $('#iniciarSesion').click(function(){
        const usuario = $('#usuarioLogin').val();
        const pass = $('#contrasenaLogin').val();
        if(!usuario || !pass){
            alert('Complete todos los campos');
            return;
        }
        alert(`Inicio de sesión exitoso con ${usuario}`);
        $('#loginModal2').fadeOut();
        sesionIniciada = true;
    });

});