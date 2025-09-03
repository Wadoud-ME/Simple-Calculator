// ===== Get DOM Elements =====
const resultEl = document.getElementById("result"); // Display element for results
const nums = document.querySelectorAll(".num"); // All number buttons
const signs = document.querySelectorAll(".sign"); // All operator buttons (+, -, *, /)
const point = document.getElementById("point"); // Decimal point button
const clearBtn = document.getElementById("clr"); // Clear button
const deleteBtn = document.getElementById("del"); // Delete (backspace) button
const equalBtn = document.getElementById("equal"); // Equals button
const persentage = document.getElementById("persentage"); // Percentage button

// ===== Variables for Calculator Logic =====
let value = null;    // Current input value (as string or number)
let ourSign = null;  // Current operator (+, -, *, /)
let result = 0;      // Stores the result of calculations
let acc = 0;         // Accumulator used for ongoing calculations


// ===== Clear Button Logic =====
clearBtn.addEventListener("click", clearCalc);

function clearCalc() {
  value = null;
  ourSign = null;
  result = 0;
  acc = 0;
  resultEl.textContent = 0; // Reset display
}


// ===== Add Event Listeners for Number Buttons =====
nums.forEach(num => {
  num.addEventListener("click", () => {
    appendNum(num.textContent); // Append the clicked number
  });
});

// ===== Decimal Point Button =====
point.addEventListener("click", () => {
  appendNum(point.textContent); // Append a decimal point
});


// ===== Function to Append a Number or Decimal to the Current Value =====
function appendNum(num) {
  // Prevent multiple decimals in the same number
  if (num === '.' && value?.includes('.')) return;

  // If no value or value is zero, replace it. Otherwise, append.
  if (value === null || value === 0) {
    value = num;
  } else {
    value += num;
  }

  // Update the display with the new value
  resultEl.textContent = value;

  // Update internal calculation values
  appendValue();
}


// ===== Function to Update Result/Accumulator Based on Operator =====
function appendValue() {
  if (ourSign === null && value !== null) {
    // No operator selected yet, store initial value
    result = parseFloat(value);
    acc = parseFloat(value);
  }
  if (ourSign !== null) {
    // When operator is set, calculate the intermediate result
    value = parseFloat(value);
    acc = result; // Start with previous result

    switch (ourSign) {
      case '+':
        acc += value;
        break;
      case '-':
        acc -= value;
        break;
      case '*':
        acc *= value;
        break;
      case '/':
        acc /= value;
        break;
    }
    console.log(acc); // Debugging output
  }
}


// ===== Add Event Listeners for Operator Buttons =====
signs.forEach(sign => {
  sign.addEventListener("click", () => {
    appendSign(sign.dataset.sign); // Pass the operator from data-sign
  });
});


// ===== Function to Handle Operator Selection =====
function appendSign(sign) {
  if (value === null) return; // Prevent operator use without a value

  result = acc;        // Store current calculation state
  ourSign = sign;      // Save the chosen operator
  // Display a prettier multiplication symbol
  resultEl.textContent = ourSign == '*' ? "×" : ourSign;
  value = 0;           // Reset value for next input
}


// ===== Equals Button Logic =====
equalBtn.addEventListener("click", showResult);

function showResult() {
  result = acc;               // Final result
  resultEl.textContent = result;
  value = 0;                  // Reset for next calculation
  ourSign = null;             // Clear operator
}


// ===== Delete (Backspace) Button Logic =====
deleteBtn.addEventListener("click", deleteNum);

function deleteNum() {
  if (value === null) return; // Do nothing if there's no value

  if (String(value).length > 0) {
    // Remove the last character from the current value
    value = String(value).slice(0, -1);
    if (value === '') value = 0; // If nothing left, set value to 0
    resultEl.textContent = value;
  }

  appendValue(); // Recalculate based on updated value
}


// ===== Percentage Button Logic =====
persentage.addEventListener("click", calcPersentage);

function calcPersentage() {
  if (value === null) return; // Skip if no value

  resultEl.textContent = value + "%";  // Show a '%' sign temporarily
  value = String(parseFloat(value) / 100); // Convert to percentage value

  appendValue(); // Update calculation
}



// ===== Add Keyboard Support Code =====

document.addEventListener("keydown", (e) => {
  const key = e.key;

  // If it's a number or a decimal

  if (!isNaN(key) || key === '.') {
    appendNum(key);
    return;
  }

  // If it's an operator
  if (["+", "-", "*", "/"].includes(key)) {
    appendSign(key);
    return;
  }

  // If it's Enter or =
  if (key === "Enter" || key === "=") {
    showResult();
    return;
  }

  // If it's Backspace
  if (key === "Backspace") {
    deleteNum();
    return;
  }

  // If it's Escape (Clear)
  if (key === "Escape") {
    clearCalc();
    return;
  }

  // If it's %
  if (key === "%") {
    calcPersentage();
    return;
  }
})