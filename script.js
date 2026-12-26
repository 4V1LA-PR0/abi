// PERSONALIZA AQUÍ (nombres de archivo en la misma carpeta, o enlaces data:)
const REGALO = {
  imagenRegalo: "regalo.png",   // imagen de la caja
  gif: "bmo.gif",
  foto: "foto.jpeg",            // tu GIF
  musica: "cancion.mp3",        // tu canción (mp3)
  texto: "¡Feliz Navidad!\n\nUn detalle especial para alguien que vale por mil. Espero que la pases muy bien y que sigas transmitiendo esa bonita alegría que te caracteriza. Nunca pierdas esa forma tan especial de ser, esa sonrisa y esa energía tan bonita que puedes compartir con las personas que te rodean.\n\nCon cariño M."
// PERSONALIZA AQUÍ (nombres de archivo en la misma carpeta, o enlaces data:)
};
const $ = id => document.getElementById(id);
if (REGALO.imagenRegalo) $("box").innerHTML = '<img alt="Regalo" src="' + REGALO.imagenRegalo + '">';
$("msg").textContent = REGALO.texto;
if (REGALO.gif) { $("gif").src = REGALO.gif; $("gif").hidden = false; }

function jingle() {
  const a = new (window.AudioContext || window.webkitAudioContext)();
  const E=659, G=784, C=523, D=587;
  [E,E,E,0,E,E,E,0,E,G,C,D,E].forEach((f,i) => {
    if (!f) return;
    const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + i * .28;
    o.type = "triangle"; o.frequency.value = f;
    g.gain.setValueAtTime(.2, t); g.gain.exponentialRampToValueAtTime(.001, t + .5);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + .5);
  });
}
$("box").onclick = () => { $("box").hidden = true; $("cover").hidden = false; $("title").textContent = "Hay una carta adentro"; };
$("cover").onclick = () => {
  $("cover").hidden = true; $("letter").hidden = false; $("title").textContent = "Para ti";
  if (REGALO.musica) new Audio(REGALO.musica).play().catch(jingle); else jingle();
};

// Al tocar el GIF: aparece la foto y cae confeti
function confeti() {
  const colores = ["#c92a4b", "#f4c35a", "#2bb673", "#4aa8ff", "#ff7ac6"];
  for (let i = 0; i < 120; i++) {
    const p = document.createElement("i");
    p.style.cssText = `position:fixed;top:-12px;left:${Math.random()*100}vw;width:8px;height:14px;background:${colores[i%5]};pointer-events:none`;
    document.body.appendChild(p);
    p.animate(
      [{ transform: "translate(0,0) rotate(0)" },
       { transform: `translate(${Math.random()*120-60}px,105vh) rotate(${Math.random()*900}deg)` }],
      { duration: 2000 + Math.random()*1800, delay: Math.random()*600, fill: "forwards" }
    ).onfinish = () => p.remove();
  }
}
function mostrarFoto() {
  $("foto").src = REGALO.foto;
  $("foto").hidden = false;
  $("gif").hidden = true;
  confeti();
}
$("gif").style.cursor = "pointer";
$("gif").onclick = mostrarFoto;
$("gif").onkeydown = e => { if (e.key === "Enter") mostrarFoto(); };

// Al tocar la foto: vuelve el GIF
function mostrarGif() {
  $("foto").hidden = true;
  $("gif").hidden = false;
}
$("foto").style.cursor = "pointer";
$("foto").onclick = mostrarGif;
$("foto").onkeydown = e => { if (e.key === "Enter") mostrarGif(); };
