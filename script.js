const contadorElemento = document.getElementById('contador');
const mensajeElemento = document.getElementById('mensaje');


let contador = 0;


function actualizarDisplay() {
contadorElemento.textContent = contador;
let texto = '';
if(contador > 0) texto = `positivo`;
else if(contador < 0) texto = `negativo`;
else texto = `cero`;
mensajeElemento.innerHTML = `El contador está en <strong>${texto}</strong>`;
}


// Botones principales
document.getElementById('btnIncrementar').addEventListener('click', () => {
contador++;
actualizarDisplay();
});


document.getElementById('btnDecrementar').addEventListener('click', () => {
contador--;
actualizarDisplay();
});


document.getElementById('btnResetear').addEventListener('click', () => {
contador = 0;
actualizarDisplay();
});


// Botones bonus
document.getElementById('btnIncrementar5').addEventListener('click', () => {
contador += 5;
actualizarDisplay();
});


document.getElementById('btnDecrementar5').addEventListener('click', () => {
contador -= 5;
actualizarDisplay();
});


// Inicializar display
actualizarDisplay();