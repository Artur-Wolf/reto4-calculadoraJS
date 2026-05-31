//variables
let numero1 = '';
let numero2 = '';
let operador = '';
let operacionCompleta = false;

//elementos de la pantalla
const pantallaOperacion = document.querySelector('#operacion');
const pantallaResultado = document.querySelector('#resultado');

//botones numeros
function presionarNumero(numero) {
    if (operacionCompleta && operador === '') {
    numero1 = '';
    operacionCompleta = false;
    }

    if (operador === '') {
        numero1 = numero1 + numero;
        pantallaResultado.textContent = numero1;
    } else {
        numero2 = numero2 + numero;
        pantallaResultado.textContent = numero2;
    }
}

//botones operadores
function presionarOperador(op) {
    if (numero1 === '' && op !== '-') return;

    if (numero1 === '' && op === '-') {
    numero1 = '-';
    pantallaResultado.textContent = '-';
    return;
}

    if (numero2 !== '') {
        calcular();
    }

    operador = op;
    numero2 = '';
    pantallaOperacion.textContent = numero1 + ' ' + op;
}

//boton punto decimal
function presionarPunto() {
    if (operador === '') {
        if (numero1.includes('.')) return;
        if (numero1 === '') {
            numero1 = '0.';
        } else {
            numero1 = numero1 + '.';
        }
        pantallaResultado.textContent = numero1;
    } else {
        if (numero2.includes('.')) return;
        if (numero2 === '') {
            numero2 = '0.';
        } else {
            numero2 = numero2 + '.';
        }
        pantallaResultado.textContent = numero2;
    }
}

//calculo
function calcular() {
    if (numero1 === '' || operador === '' || numero2 === '') return;

    let num1 = parseFloat(numero1);
    let num2 = parseFloat(numero2);
    let resultado;

    if (operador === '+') {
        resultado = num1 + num2;
    } else if (operador === '-') {
        resultado = num1 - num2;
    } else if (operador === 'x') {
        resultado = num1 * num2;
    } else if (operador === '÷') {
        if (num2 === 0) {
            pantallaResultado.textContent = 'Error';
            return;
        }
        resultado = num1 / num2;
    }
    pantallaOperacion.textContent = numero1 + ' ' + operador + ' ' + numero2 + ' =';
    pantallaResultado.textContent = parseFloat(resultado.toFixed(10));
    numero1 = String(resultado);
    numero2 = '';
    operador = '';
    operacionCompleta = true;
}

//limpiar
function limpiar() {
    numero1 = '';
    numero2 = '';
    operador = '';
    operacionCompleta = false;
    pantallaOperacion.textContent = '';
    pantallaResultado.textContent = '0';
}

//botones listeners
const botonesNumero = document.querySelectorAll('.btn-numero');
botonesNumero.forEach(function(boton) {
    boton.addEventListener('click', function() {
        presionarNumero(boton.textContent);
    });
});

const botonesOperador = document.querySelectorAll('.btn-operador');
botonesOperador.forEach(function(boton) {
    boton.addEventListener('click', function() {
        if (boton.textContent === '.') {
            presionarPunto();
        } else {
            presionarOperador(boton.textContent);
        }
    });
});

const botonIgual = document.querySelector('.btn-igual');
botonIgual.addEventListener('click', function() {
    calcular();
});

const botonLimpiar = document.querySelector('.btn-limpiar');
botonLimpiar.addEventListener('click', function() {
    limpiar();
});