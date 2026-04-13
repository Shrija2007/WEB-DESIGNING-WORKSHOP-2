function findLargest() {
  let number1 = parseFloat(document.getElementById("number1").value);
  let number2 = parseFloat(document.getElementById("number2").value);
  let number3 = parseFloat(document.getElementById("number3").value);
  let number4 = parseFloat(document.getElementById("number4").value);
  let number5 = parseFloat(document.getElementById("number5").value);

  let result = document.getElementById("result");

  if (isNaN(number1) || isNaN(number2) || isNaN(number3) || isNaN(number4) || isNaN(number5)) {
    result.innerText = "Please enter all numbers ";
    return;
  }

  let largest = number1;
  let position = "Number 1";

  if (number2 > largest) {
    largest = number2;
    position = "Number 2";
  }

  if (number3 > largest) {
    largest = number3;
    position = "Number 3";
  }

  if (number4 > largest) {
    largest = number4;
    position = "Number 4";
  }

  if (number5 > largest) {
    largest = number5;
    position = "Number 5";
  }

 
result.innerHTML = `
    ${position} is largest <br>
    Value: <span class="answer">${largest}</span>
  `;
}