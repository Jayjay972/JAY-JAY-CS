function calculate(a, b, operator) {
  switch (operator) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b ? a / b : "Not able to divide by zero";
    default: return "Invalid operator";
  }
}

console.log(calculate(9, 6, "+"));
console.log(calculate(8, 5, "-"));
console.log(calculate(7, 5, "*"));
console.log(calculate(0, 0, "/"));
