let runningTotal = 0;
let buffer = "0";
let previousOperator = null;    

const screen = document.querySelector(".screen");

function buttonClick(value) {
    if (isNaN(value)) {
        handleSymbol(value);
    } else {
        handleNumber(value);
    }
    screen.innerText = buffer;
}

function handleNumber(value) {
    if (buffer === "0") {
        buffer = value;
    } else {
        buffer += value;
    }
}

function handleMath(symbol) {
    if (buffer === "0") {
        return;
    }
    const intBuffer = parseInt(buffer);
    // Normalize minus symbol
    if (symbol === '−') {
        symbol = '-';
    }
    previousOperator = symbol;
    if (runningTotal === 0) {
        runningTotal = intBuffer;
    } else {
        flushOperation(intBuffer);
    }
    buffer = "0";
}   

function flushOperation(intBuffer) {
    // Normalize minus symbol
    let op = previousOperator;
    if (op === '−') {
        op = '-';
    }
    if (op === '+') {
        runningTotal += intBuffer;
    } else if (op === '-') {
        runningTotal -= intBuffer;
    } else if (op === '×') {
        runningTotal *= intBuffer;
    } else if (op === '÷') {
        runningTotal /= intBuffer;
    }
}

function handleSymbol(symbol) {
    if (symbol === 'C') {
        buffer = "0";
        runningTotal = 0;
        previousOperator = null;
    } else if (symbol === '=') {
        if (previousOperator === null) {
            return;
        }
        flushOperation(parseInt(buffer));
        previousOperator = null;
        buffer = runningTotal.toString();
        runningTotal = 0;
    } else if (symbol === '←') {
        if (buffer.length === 1) {
            buffer = "0";
        } else {
            buffer = buffer.substring(0, buffer.length - 1);
        }
    } else {
        handleMath(symbol);
    }
}

function init(){
    document.querySelector(".calc-buttons").addEventListener("click", function(event) {
        if (event.target.tagName === "BUTTON") {
            buttonClick(event.target.innerText);
        }
    });
    screen.innerText = buffer;  
}

init();