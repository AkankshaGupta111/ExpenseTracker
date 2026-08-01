const API_URL = "http://localhost:8081/api/expenses";

// Load all expenses when page opens
window.onload = function () {
    loadExpenses();
};

// Get all expenses
function loadExpenses() {

    fetch(API_URL)
        .then(response => response.json())
        .then(data => {

            let table = document.getElementById("expenseTable");
            table.innerHTML = "";

            data.forEach(expense => {

                table.innerHTML += `
                <tr>

                    <td>${expense.id}</td>
                    <td>${expense.title}</td>
                    <td>₹${expense.amount}</td>
                    <td>${expense.category}</td>
                    <td>${expense.date}</td>

                    <td>

                        <button class="edit-btn"
                        onclick="editExpense(${expense.id})">

                        Edit

                        </button>

                        <button class="delete-btn"
                        onclick="deleteExpense(${expense.id})">

                        Delete

                        </button>

                    </td>

                </tr>
                `;

            });

        });

}

// Add Expense
function addExpense() {

    let expense = {

        title: document.getElementById("title").value,
        amount: document.getElementById("amount").value,
        category: document.getElementById("category").value,
        date: document.getElementById("date").value

    };

    fetch(API_URL, {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify(expense)

    })
        .then(response => response.json())
        .then(() => {

            clearForm();
            loadExpenses();

        });

}

// Delete Expense
function deleteExpense(id) {

    if (!confirm("Delete this expense?")) {
        return;
    }

    fetch(API_URL + "/" + id, {

        method: "DELETE"

    })
        .then(() => loadExpenses());

}

// Edit Expense
function editExpense(id) {

    fetch(API_URL + "/" + id)

        .then(response => response.json())

        .then(expense => {

            document.getElementById("title").value = expense.title;
            document.getElementById("amount").value = expense.amount;
            document.getElementById("category").value = expense.category;
            document.getElementById("date").value = expense.date;

            let button = document.querySelector(".card button");

            button.innerText = "Update Expense";

            button.onclick = function () {

                updateExpense(id);

            };

        });

}

// Update Expense
function updateExpense(id) {

    let expense = {

        title: document.getElementById("title").value,
        amount: document.getElementById("amount").value,
        category: document.getElementById("category").value,
        date: document.getElementById("date").value

    };

    fetch(API_URL + "/" + id, {

        method: "PUT",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify(expense)

    })
        .then(response => response.json())
        .then(() => {

            clearForm();

            let button = document.querySelector(".card button");

            button.innerText = "Add Expense";

            button.onclick = addExpense;

            loadExpenses();

        });

}

// Clear Form
function clearForm() {

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";
    document.getElementById("date").value = "";

}