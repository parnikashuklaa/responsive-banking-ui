let balance = 1000;

const balanceEl = document.getElementById("balance");
const amountInput = document.getElementById("amount");
const message = document.getElementById("message");

document.getElementById("deposit").addEventListener("click", () => {
  const amount = Number(amountInput.value);

  if (amount <= 0) {
    showMessage("Enter a valid amount", "red");
    return;
  }

  balance += amount;
  updateBalance();
  showMessage("Amount deposited successfully", "green");
});

document.getElementById("withdraw").addEventListener("click", () => {
  const amount = Number(amountInput.value);

  if (amount <= 0) {
    showMessage("Enter a valid amount", "red");
    return;
  }

  if (amount > balance) {
    showMessage("Insufficient balance", "red");
    return;
  }

  balance -= amount;
  updateBalance();
  showMessage("Amount withdrawn successfully", "green");
});

/* Helper functions */
function updateBalance() {
  balanceEl.textContent = balance;
  amountInput.value = "";
}

function showMessage(text, color) {
  message.textContent = text;
  message.style.color = color;
}
