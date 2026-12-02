// Funciones comunes para pedir permiso, abrir y apagar la cámara.
const iniciar = document.querySelector('#iniciar');
const detener = document.querySelector('#detener');
const estado = document.querySelector('#estado');

function mostrarEstado(texto) {
  if (estado.textContent !== texto) estado.textContent = texto;
}

function prepararControles(iniciarDeteccion, detenerDeteccion) {
  let apertura;
  iniciar.disabled = false;
  iniciar.addEventListener('click', async () => {
    const intento = new AbortController();
    apertura = intento;
    iniciar.disabled = true;
    mostrarEstado('Preparando el modelo y la cámara…');

    try {
      await iniciarDeteccion(intento.signal);
      if (intento.signal.aborted) return;
      detener.disabled = false;
      mostrarEstado('Cámara encendida.');
    } catch (error) {
      if (intento.signal.aborted) return;
      detenerDeteccion();
      iniciar.disabled = false;
      if (error.name === 'NotAllowedError') {
        mostrarEstado('Permite el acceso a la cámara en el navegador y vuelve a intentar.');
      } else if (error.name === 'NotFoundError') {
        mostrarEstado('No se encontró una cámara conectada.');
      } else {
        mostrarEstado('No se pudo iniciar. Revisa la cámara, la conexión a Internet y que estés en localhost o HTTPS.');
        console.error(error);
      }
    }
  });

  function apagar() {
    apertura?.abort();
    detenerDeteccion();
    iniciar.disabled = false;
    detener.disabled = true;
    mostrarEstado('Cámara apagada.');
  }

  detener.addEventListener('click', apagar);
  window.addEventListener('pagehide', apagar);
}

async function abrirCamara(senal) {
  senal.throwIfAborted();
  if (!navigator.mediaDevices?.getUserMedia) throw new Error('La cámara requiere localhost o HTTPS.');

  // Pedimos el permiso aquí para poder mostrar errores en la página.
  const stream = await navigator.mediaDevices.getUserMedia({
    video: { width: { ideal: 640 }, height: { ideal: 480 } },
    audio: false
  });
  const captura = createVideo([]);

  try {
    captura.hide();
    captura.elt.muted = true;
    captura.elt.playsInline = true;
    captura.elt.srcObject = stream;
    senal.throwIfAborted();
    await captura.elt.play();
    senal.throwIfAborted();
    // El lienzo usa el mismo tamaño del video para alinear los puntos.
    resizeCanvas(captura.elt.videoWidth, captura.elt.videoHeight);
    return captura;
  } catch (error) {
    cerrarCamara(captura);
    throw error;
  }
}

function cerrarCamara(captura) {
  if (!captura) return;
  captura.elt.srcObject?.getTracks().forEach((pista) => pista.stop());
  captura.remove();
}
