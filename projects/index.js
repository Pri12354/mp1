function getValues() {
  const a = Number(document.getElementById("num1").value);
  const b = Number(document.getElementById("num2").value);
  return [a, b];
}

function setOutput(result) {
  const output = document.getElementById("output");
  output.innerHTML = "Result: " + result;

  if (result < 0) {
    output.style.color = "red";
  } else {
    output.style.color = "black";
  }
}

function addNumbers() {
  const [a, b] = getValues();
  setOutput(a + b);
}

function subtract() {
  const [a, b] = getValues();
  setOutput(a - b);
}

function multiply() {
  const [a, b] = getValues();
  setOutput(a * b);
}

function divide() {
  const [a, b] = getValues();
  if (b === 0) {
    setOutput("Cannot divide by zero!");
  } else {
    setOutput(a / b);
  }
}

function power() {
  const [a, b] = getValues();
  let result = 1;
  for (let i = 0; i < b; i++) {
    result *= a;
  }
  setOutput(result);
}

function clearAll() {
  document.getElementById("num1").value = "";
  document.getElementById("num2").value = "";
  const output = document.getElementById("output");
  output.innerHTML = "Result";
  output.style.color = "black";
}
