const input = document.querySelector(".input");
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.innerText;

    if (value === "=") {
      try {
        input.value = eval(input.value); // Calculate expression
      } catch {
        input.value = "error"; // Show error on invalid expression
      }
    } else {
      input.value += value; // 🛠️ Append numbers/operators to input
    }
  });
});
