const description = document.getElementById('description');
const amount = document.getElementById('amount');
const category = document.getElementById('category');
const addBtn = document.getElementById('addBtn');
const message = document.getElementById('message');
const lists = document.getElementById('lists');
const total = document.getElementById('total');
const filterCategory = document.getElementById('filterCategory');
let expenses = [];
getExpenseList();

addBtn.addEventListener("click", function(event){
    const selectedCategory = category.value;
    expenses.push({id: Date.now(),description:description.value.trim(),
        amount:parseFloat(amount.value.trim()),category:selectedCategory});
    saveExpenses(expenses);
    description.value = "";
    amount.value = "";
    category.value = "";
    render();
});

function saveExpenses(expense){
    localStorage.setItem('myExpenses', JSON.stringify(expense));
}

function render(){
    lists.innerHTML = "";

    const selected = filterCategory.value;
    let visibleExpenses;

    if (selected === 'all') {
        visibleExpenses = expenses;
    } else {
        visibleExpenses = expenses.filter(t => t.category === selected);
    }

    visibleExpenses.forEach(item => {
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.textContent = item.description + ' (' + item.category + ') - ₹' + item.amount;
        li.appendChild(span);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", function(){
            expenses = expenses.filter(t => t.id !== item.id);
            saveExpenses(expenses);
            render();
        });
        li.appendChild(deleteBtn);

        lists.appendChild(li);
    });

    const totalAmount = visibleExpenses.reduce((acc, curr) => acc + curr.amount, 0);
    total.textContent = totalAmount.toFixed(2);
}

function getExpenseList(){
    expenses = JSON.parse(localStorage.getItem('myExpenses'))||[];
    render();
}

filterCategory.addEventListener('change', render );
