let expenses = [];

    const input = document.getElementById("expenseInput");
    const addBtn = document.getElementById("addBtn");
    const expenseList = document.getElementById("expenseList");
    const totalAmount = document.getElementById("totalAmount");

    function calculateTotal(){
      return expenses.reduce((sum, value) => sum + value, 0);
    }

    addBtn.addEventListener("click", () => {
      const value = input.value;

      if (value === "" || isNaN(value)) {
        alert("Please enter a valid number");
        return;
      }

      const amount = Number(value);
      expenses.push(amount);

      const item = document.createElement("div");
      item.className = "expense-item";
      item.innerHTML = `<span>Expense</span><span>${amount} ৳</span>`;
      expenseList.appendChild(item);

      totalAmount.innerText = calculateTotal();
      input.value = "";
    });