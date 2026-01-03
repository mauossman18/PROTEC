$(window).on('scroll',function(){
  //efecto1
  var scrolled = $(this).scrollTop();
  $('.efecto1').css({
    'transform':'translate3d(0, ' + (scrolled * .20) + 'px,0)',
    'opacity':1 - scrolled / 400
  });

  //efecto2
  var descubrir = document.getElementById('descubrir');
  d = descubrir.getBoundingClientRect().top - 300;
  $('.efecto2').css({
    'transform':'translate3d(0, ' + (-d * .20) + 'px,0)',
    'opacity':1 - d / 400
  });

  //efecto3
  var surfing = document.getElementById('surfing');
  d = surfing.getBoundingClientRect().top - 300;
  $('.efecto3').css({
    'transform':'translate3d(0, ' + (d * .30) + 'px,0)',
    'opacity':1 - (-d) / 900
  });

  //efecto4
  var esahora = document.getElementById('esahora');
  d = esahora.getBoundingClientRect().top - 100;
  $('.efecto4').css({
    'transform':'translate3d(0, ' + (d * .30) + 'px,0)',
    'opacity':1 - d / 900
  });

})
let sesionIniciada = false;

$(document).ready(function(){

    // Abrir modales
    $('#linkLogin').click(e => { e.preventDefault(); $('#loginModal').fadeIn(); });
    $('#linkRegistro').click(e => { e.preventDefault(); $('#registroModal').fadeIn(); });

    // Cerrar modales
    $('#cerrarLogin').click(() => $('#loginModal').fadeOut());
    $('#cerrarRegistro').click(() => $('#registroModal').fadeOut());
    $('#cerrarReserva').click(() => $('#reservaModal').fadeOut());

    // Registro
    $('#enviarRegistro').click(function(){
        const nombre = $('#nombreUsuario').val();
        const apellido = $('#apellidoUsuario').val();
        const pais = $('#paisUsuario').val();
        const correo = $('#correoUsuario').val();
        const pass = $('#passUsuario').val();
        const passRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

        if(!nombre||!apellido||!pais||!correo||!pass){
            alert('Complete todos los campos');
            return;
        }
        if(!passRegex.test(pass)){
            alert('La contraseña debe tener mínimo 6 caracteres, con letras y números');
            return;
        }

        alert(`Usuario registrado:\n${nombre} ${apellido}\nPaís: ${pais}\nCorreo: ${correo}`);
        $('#registroModal').fadeOut();
        sesionIniciada = true;
    });

    // Login
    $('#enviarLogin').click(function(){
        const correo = $('#correoLogin').val();
        const pass = $('#passLogin').val();
        if(!correo || !pass){
            alert('Complete todos los campos');
            return;
        }
        alert(`Inicio de sesión exitoso con ${correo}`);
        $('#loginModal').fadeOut();
        sesionIniciada = true;
    });

    // Reservas
    $('.btn-reservar').click(function(){
        if(!sesionIniciada){ 
            $('#loginModal').fadeIn(); 
        } else { 
            $('#reservaModal').fadeIn(); 
        }
    });

    $('#enviarReserva').click(function(){
        const nombre = $('#nombreReserva').val();
        const fecha = $('#fechaReserva').val();
        const lugar = $('#lugarReserva').val();
        if(!nombre || !fecha || !lugar){ alert('Complete todos los campos'); return; }
        alert(`Reserva realizada:\nNombre: ${nombre}\nFecha: ${fecha}\nLugar: ${lugar}`);
        $('#reservaModal').fadeOut();
    });

    // Mostrar u ocultar detalles en tarjetas
    $('.btn-detalles').click(function(){
        const tarjeta = $(this).closest('.info-tarjeta');
        const descripcion = tarjeta.find('.descripcion');
        if(descripcion.css('display') === 'block'){
            descripcion.hide(); $(this).text('Ver detalles');
        } else {
            descripcion.show(); $(this).text('Ocultar');
        }
    });
});

