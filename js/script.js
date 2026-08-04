const soluciones = [
      {
        id: 'cotizador',
        titulo: 'Cotizador online',
        desc: 'Tus clientes arman su pedido y ven el precio al tiro, sin llamarte ni esperar respuesta. Ideal si vendes repuestos, materiales o productos con muchas variantes.',
        precio: 'Desde $370.000 (precio de lanzamiento)',
        palabras: ['cotizar','cotizacion','cotización','precio','precios','presupuesto','llaman','llamadas','llama','preguntan','pregunta','repuestos','piezas','materiales','variantes','tallas','medidas','valor','cuanto cuesta','cuánto cuesta','aridos','áridos','arena','ripio','gravilla','bolon','bolón','flete','fletes','despacho','despachos','camion','camión','metros cubicos','metros cúbicos','distancia']
      },
      {
        id: 'catalogo',
        titulo: 'Catálogo + pedidos por WhatsApp',
        desc: 'Tus productos online, y cada pedido llega ordenado a tu WhatsApp. Sin perder ventas por no tener tienda, sin las comisiones de un marketplace.',
        precio: 'Desde $290.000 (precio de lanzamiento)',
        palabras: ['catalogo','catálogo','productos','vender','venta','tienda','pedidos','pedido','whatsapp','marketplace','comision','comisión','pierden','perdidos','desordenado','desordenados']
      },
      {
        id: 'horarios',
        titulo: 'Consulta de horarios y disponibilidad',
        desc: 'Que tus clientes vean horarios, cupos o stock disponible sin tener que preguntarte a ti. Sirve para transporte, arriendos, canchas, salas o turnos.',
        precio: 'Desde $290.000 (precio de lanzamiento)',
        palabras: ['horario','horarios','buses','bus','micro','disponibilidad','cupos','cupo','stock','turno','turnos','transporte','arriendo','cancha','sala','recorrido','frecuencia']
      },
      {
        id: 'reservas',
        titulo: 'Reservas y agendamiento',
        desc: 'Tus clientes reservan solos y tú ves tu agenda ordenada, sin cuadernos ni cruces de horario. Para talleres, clínicas, peluquerías y servicios técnicos.',
        precio: 'Desde $270.000 (precio de lanzamiento)',
        palabras: ['reserva','reservas','agenda','agendar','hora','horas','cita','citas','cuaderno','cruzan','cruzar','peluqueria','peluquería','taller','clinica','clínica','agendamiento']
      },
      {
        id: 'cobro',
        titulo: 'Cobro online',
        desc: 'Que te paguen con tarjeta o transferencia sin que tengas que estar tú de por medio para confirmar cada pago.',
        precio: 'Desde $190.000 (precio de lanzamiento)',
        palabras: ['cobrar','cobro','pago','pagos','tarjeta','transferencia','transbank','webpay','confirmar pago']
      },
      {
        id: 'leads',
        titulo: 'Página que junta clientes interesados',
        desc: 'Una página simple donde la gente deja sus datos, y tú recibes la lista lista para llamar o escribir — en vez de perder contactos en redes sociales.',
        precio: 'Desde $190.000 (precio de lanzamiento)',
        palabras: ['clientes interesados','contactos','leads','instagram','redes sociales','formulario','captar','interesados']
      }
    ];

    function normalizar(texto) {
      return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }

    function buscarSolucion(query) {
      const texto = normalizar(query);
      let mejor = null;
      let mejorScore = 0;
      soluciones.forEach(sol => {
        let score = 0;
        sol.palabras.forEach(p => {
          if (texto.includes(normalizar(p))) score++;
        });
        if (score > mejorScore) {
          mejorScore = score;
          mejor = sol;
        }
      });
      return mejorScore > 0 ? mejor : null;
    }

    function mostrarResultado(query) {
      const resultado = buscarSolucion(query);
      const elResultado = document.getElementById('buscador-resultado');
      const elVacio = document.getElementById('buscador-vacio');
      if (resultado) {
        document.getElementById('buscador-titulo').textContent = resultado.titulo;
        document.getElementById('buscador-desc').textContent = resultado.desc;
        document.getElementById('buscador-precio').textContent = resultado.precio;
        document.getElementById('buscador-cta').href = 'https://wa.me/56994973601?text=' + encodeURIComponent('Hola, me interesa: ' + resultado.titulo);
        elResultado.classList.remove('hidden');
        elVacio.classList.add('hidden');
      } else {
        elResultado.classList.add('hidden');
        elVacio.classList.remove('hidden');
      }
      elResultado.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    document.getElementById('buscador-btn').addEventListener('click', () => {
      const val = document.getElementById('buscador-input').value.trim();
      if (val) mostrarResultado(val);
    });

    document.getElementById('buscador-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') document.getElementById('buscador-btn').click();
    });

    document.querySelectorAll('.buscador-ejemplo').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById('buscador-input').value = btn.dataset.ej;
        mostrarResultado(btn.dataset.ej);
      });
    });
