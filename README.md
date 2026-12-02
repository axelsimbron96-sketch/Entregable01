# Trabajo final de visión por computadora

Proyecto estudiantil basado en los ejemplos de `ml5.rar`. Usa Bootstrap 5 para el diseño, p5.js 2.3.2 para mostrar imágenes y dibujar en el lienzo, y ml5.js 1.5.0 para ejecutar los modelos en el navegador.

## Cómo abrirlo

Abre esta carpeta en Visual Studio Code y usa **Open with Live Server** sobre `index.html`. Si tienes Python, también puedes ejecutar esto desde la carpeta del proyecto.

```powershell
python -m http.server 5500 --bind 127.0.0.1
```

Entra a [localhost:5500](http://localhost:5500) y selecciona un ejercicio. Necesitas Internet para descargar las librerías y modelos. En los ejercicios con cámara, pulsa **Activar cámara** y acepta el permiso del navegador. En un sitio publicado, abre el enlace HTTPS.

## Archivos y ejercicios

| Archivo | Qué hace |
| --- | --- |
| `index.html` | Abre el menú con los cuatro ejercicios. |
| `reconocimiento.html` | Amplía una de las tres fotos del curso y muestra la predicción de MobileNet con su porcentaje de confianza. |
| `rostro.html` | Usa FaceMesh para dibujar los puntos de la parte seleccionada en la lista. |
| `filtro.html` | Dibuja dos círculos en los centros de los ojos. Los botones encienden y apagan el filtro. |
| `manos.html` | Usa HandPose para unir los puntos 8 de las dos manos. Si la distancia es menor al 6 % del ancho del lienzo, guarda un PNG con marco. |
| `js/camara.js` | Pide el permiso de cámara y comparte los controles de inicio y apagado. |
| `styles/styles.css` | Ajusta el tamaño de las fotos y el lienzo sobre los estilos de Bootstrap. |
| `images/` | Contiene las tres fotos JPG tomadas de `ml5.rar`. |

Como en los ejemplos de clase, `setup()` prepara el ejercicio, `draw()` actualiza el lienzo de los ejercicios con cámara y `gotResults`, `gotFaces` o `gotHands` recibe el resultado del modelo. Si el navegador bloquea la descarga automática, el ejercicio de manos deja visible el enlace **Descargar última foto (PNG)**.

## GitHub Pages

Sube los archivos y carpetas a la raíz del repositorio. En **Settings → Pages**, elige **Deploy from a branch**, selecciona la rama que contiene los archivos y la carpeta **/(root)**, y guarda. [Guía oficial de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
