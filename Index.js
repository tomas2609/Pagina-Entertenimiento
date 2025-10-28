const palabras = ["sol", "casa", "flor", "arbol", "estrella", "juego", "perro", "gato", "nube", 
"montaña", "carro"];
const palabraEl = document.getElementById("palabra");
const lienzo = document.getElementById("lienzo");
const ctx = lienzo.getContext("2d");
const btnNuevo = document.getElementById("nuevo");
const btnBorrar = document.getElementById("borrar");

function palabranueva (){
    const random = Math.floor(Math.random() * palabras.length);
    palabraEl.textContent = "Dibuja un" + " " + palabras[random];
}
let dibujando = false;
lienzo.addEventListener("mousedown", ()=> (dibujando = true));
lienzo.addEventListener("mouseup", ()=> (dibujando = false));
lienzo.addEventListener("mouseout", ()=> (dibujando = false));
lienzo.addEventListener("mousemove", (e) => {
    if(!dibujando) return;
    const rect = lienzo.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#000";
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
});
btnBorrar.addEventListener("click", ()=>{
    ctx.clearRect(0,0, lienzo.width,lienzo.height);
});
btnNuevo.addEventListener("click", ()=>{
    palabranueva();
    ctx.clearRect(0,0, lienzo.width, lienzo.heigth);
});
palabranueva();