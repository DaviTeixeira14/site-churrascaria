const elementosParaRevelar = document.querySelectorAll('.revelar');

    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('ativo');
                observador.unobserve(entrada.target);
            }
        });
    }, {
        threshold: 0.15
    });

    elementosParaRevelar.forEach((el) => observador.observe(el));

    const reservaOverlay = document.querySelector('.reserva');
    const botoesAbrirReserva = document.querySelectorAll('.entrar, .rodape-cta');
    const formReserva = document.getElementById('formReserva');

    function abrirReserva() {
        if(!reservaOverlay) return;
        reservaOverlay.classList.add('aberto');
    }

    function fecharReserva() {
        if(!reservaOverlay) return;
        reservaOverlay.classList.remove('aberto');
    }

    botoesAbrirReserva.forEach((botao) => {
        botao.addEventListener('click', (evento) => {
            evento.preventDefault();
            abrirReserva();
        })
    });

    reservaOverlay?.addEventListener('click', (evento) => {
        if(evento.target === reservaOverlay) {
            fecharReserva();
        }
    });

    document.addEventListener('keydown', (evento) => {
        if(evento.key === 'Escape') {
            fecharReserva();
        }
    });

    formReserva?.addEventListener('submit', (evento) => {
      evento.preventDefault();

      const dados = new FormData(formReserva);
      const nome = dados.get('nome');
      const pessoas = dados.get('pessoas');
      const horario = dados.get('horario');

      let aviso = formReserva.querySelector('.aviso-reserva');
      if (!aviso) {
          aviso = document.createElement('p');
          aviso.className = 'aviso-reserva';
          aviso.style.color = '#ffb703';
          aviso.style.fontSize = '0.9rem';
          aviso.style.marginTop = '6px';
          formReserva.appendChild(aviso);
      }

      aviso.textContent = `Reserva anotada para ${nome} (${pessoas} às ${horario}).`;
      formReserva.reset();
  });
