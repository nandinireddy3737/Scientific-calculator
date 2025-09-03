// Get display elements
const display = document.getElementById("display");
const history = document.getElementById("history");
const stringInput = document.getElementById("stringInput");
const stringResult = document.getElementById("stringResult");

// Calculator memory
let currentExpression = "";
let lastResult = "";
let shouldResetDisplay = false;

// Initialize display
display.value = "0";

// Basic calculator functions
function appendValue(value) {
  if (shouldResetDisplay) {
    display.value = "";
    shouldResetDisplay = false;
  }
  
  if (display.value === "0" && value !== ".") {
    display.value = value;
  } else {
    display.value += value;
  }
  currentExpression = display.value;
}

function clearDisplay() {
  display.value = "0";
  currentExpression = "";
}

function clearAll() {
  display.value = "0";
  history.textContent = "";
  currentExpression = "";
  lastResult = "";
}

function deleteLast() {
  if (display.value.length > 1) {
    display.value = display.value.slice(0, -1);
  } else {
    display.value = "0";
  }
  currentExpression = display.value;
}

function calculate() {
  try {
    if (currentExpression === "") return;
    
    // Store the expression for history
    const expression = currentExpression;
    
    // Replace display symbols with actual operators for evaluation
    let evalExpression = expression
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/π/g, Math.PI.toString());
    
    // Evaluate the expression
    const result = Function('"use strict"; return (' + evalExpression + ')')();
    
    // Check for invalid results
    if (!isFinite(result)) {
      throw new Error("Invalid calculation");
    }
    
    // Update display and history
    lastResult = result.toString();
    display.value = formatResult(result);
    history.textContent = expression + " = " + formatResult(result);
    shouldResetDisplay = true;
    
  } catch (error) {
    display.value = "Error";
    history.textContent = "Invalid expression";
    shouldResetDisplay = true;
  }
}

function formatResult(num) {
  // Handle very large or very small numbers
  if (Math.abs(num) > 1e10 || (Math.abs(num) < 1e-6 && num !== 0)) {
    return num.toExponential(6);
  }
  
  // Round to avoid floating point precision issues
  return parseFloat(num.toPrecision(12)).toString();
}

// Scientific calculator functions
function calculateSin() {
  try {
    const value = parseFloat(display.value) || 0;
    const result = Math.sin(value);
    display.value = formatResult(result);
    history.textContent = `sin(${value}) = ${formatResult(result)}`;
    shouldResetDisplay = true;
  } catch {
    display.value = "Error";
  }
}

function calculateCos() {
  try {
    const value = parseFloat(display.value) || 0;
    const result = Math.cos(value);
    display.value = formatResult(result);
    history.textContent = `cos(${value}) = ${formatResult(result)}`;
    shouldResetDisplay = true;
  } catch {
    display.value = "Error";
  }
}

function calculateTan() {
  try {
    const value = parseFloat(display.value) || 0;
    const result = Math.tan(value);
    display.value = formatResult(result);
    history.textContent = `tan(${value}) = ${formatResult(result)}`;
    shouldResetDisplay = true;
  } catch {
    display.value = "Error";
  }
}

function calculateLog() {
  try {
    const value = parseFloat(display.value) || 0;
    if (value <= 0) {
      throw new Error("Invalid input for logarithm");
    }
    const result = Math.log10(value);
    display.value = formatResult(result);
    history.textContent = `log(${value}) = ${formatResult(result)}`;
    shouldResetDisplay = true;
  } catch {
    display.value = "Error";
  }
}

function calculateLn() {
  try {
    const value = parseFloat(display.value) || 0;
    if (value <= 0) {
      throw new Error("Invalid input for natural logarithm");
    }
    const result = Math.log(value);
    display.value = formatResult(result);
    history.textContent = `ln(${value}) = ${formatResult(result)}`;
    shouldResetDisplay = true;
  } catch {
    display.value = "Error";
  }
}

function calculateSqrt() {
  try {
    const value = parseFloat(display.value) || 0;
    if (value < 0) {
      throw new Error("Invalid input for square root");
    }
    const result = Math.sqrt(value);
    display.value = formatResult(result);
    history.textContent = `√${value} = ${formatResult(result)}`;
    shouldResetDisplay = true;
  } catch {
    display.value = "Error";
  }
}

function calculatePower() {
  try {
    const value = parseFloat(display.value) || 0;
    const result = Math.pow(value, 2);
    display.value = formatResult(result);
    history.textContent = `${value}² = ${formatResult(result)}`;
    shouldResetDisplay = true;
  } catch {
    display.value = "Error";
  }
}

function calculateCube() {
  try {
    const value = parseFloat(display.value) || 0;
    const result = Math.pow(value, 3);
    display.value = formatResult(result);
    history.textContent = `${value}³ = ${formatResult(result)}`;
    shouldResetDisplay = true;
  } catch {
    display.value = "Error";
  }
}

function calculateFactorial() {
  try {
    const value = parseInt(display.value) || 0;
    if (value < 0 || value > 170) {
      throw new Error("Invalid input for factorial");
    }
    
    let result = 1;
    for (let i = 2; i <= value; i++) {
      result *= i;
    }
    
    display.value = formatResult(result);
    history.textContent = `${value}! = ${formatResult(result)}`;
    shouldResetDisplay = true;
  } catch {
    display.value = "Error";
  }
}

function calculatePi() {
  display.value = formatResult(Math.PI);
  history.textContent = `π = ${formatResult(Math.PI)}`;
  shouldResetDisplay = true;
}

// String operation functions
function updateStringResult(message) {
  stringResult.textContent = message;
  stringResult.style.color = "#333";
}

function updateStringError(message) {
  stringResult.textContent = message;
  stringResult.style.color = "#dc3545";
}

function stringLength() {
  const input = stringInput.value;
  const length = input.length;
  updateStringResult(`Length: ${length} characters`);
}

// Keyboard support
document.addEventListener('keydown', function(event) {
  const key = event.key;
  
  // Prevent default behavior for calculator keys
  if ('0123456789+-*/.=()'.includes(key) || key === 'Enter' || key === 'Escape' || key === 'Backspace') {
    event.preventDefault();
  }
  
  // Handle number keys
  if ('0123456789'.includes(key)) {
    appendValue(key);
  }
  
  // Handle operator keys
  else if (key === '+') {
    appendValue('+');
  }
  else if (key === '-') {
    appendValue('-');
  }
  else if (key === '*') {
    appendValue('*');
  }
  else if (key === '/') {
    appendValue('/');
  }
  else if (key === '.') {
    appendValue('.');
  }
  else if (key === '(' || key === ')') {
    appendValue(key);
  }
  
  // Handle special keys
  else if (key === 'Enter' || key === '=') {
    calculate();
  }
  else if (key === 'Escape') {
    clearAll();
  }
  else if (key === 'Backspace') {
    deleteLast();
  }
});

// Initialize string result
stringResult.textContent = "Enter text above and click a button to see results here.";
