let products = JSON.parse(localStorage.getItem("products")) || [];
let editIndex = -1;

// Sidebar toggle
function toggleMenu() {
    let menu = document.getElementById("productMenu");
    menu.style.display = menu.style.display === "block" ? "none" : "block";
}

// Page switch
function showPage(page) {
    document.querySelectorAll(".page").forEach(p => p.classList.add("d-none"));
    document.getElementById(page).classList.remove("d-none");
    displayProducts();
}

// CREATE + UPDATE
function addProduct() {
    let name = document.getElementById("name").value;
    let price = document.getElementById("price").value;
    let qty = document.getElementById("qty").value;
    let category = document.getElementById("category").value;
    let desc = document.getElementById("desc").value;

    let product = {name, price, qty, category, desc};

    if (editIndex === -1) {
        products.push(product);
    } else {
        products[editIndex] = product;
        editIndex = -1;
    }

    localStorage.setItem("products", JSON.stringify(products));
    clearForm();
    displayProducts();
}

// READ
function displayProducts() {
    let table = document.getElementById("tableData");
    if (!table) return;

    table.innerHTML = "";
    products.forEach((p, index) => {
        table.innerHTML += `
        <tr>
            <td>${index+1}</td>
            <td>${p.name}</td>
            <td>${p.price}</td>
            <td>${p.qty}</td>
            <td>${p.category}</td>
            <td>${p.desc}</td>
            <td>
                <button class="btn btn-warning btn-sm" onclick="editProduct(${index})">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteProduct(${index})">Delete</button>
            </td>
        </tr>`;
    });

    document.getElementById("totalProducts").innerText = products.length;
}

// DELETE
function deleteProduct(index) {
    if (confirm("Delete this product?")) {
        products.splice(index, 1);
        localStorage.setItem("products", JSON.stringify(products));
        displayProducts();
    }
}

// EDIT
function editProduct(index) {
    let p = products[index];
    document.getElementById("name").value = p.name;
    document.getElementById("price").value = p.price;
    document.getElementById("qty").value = p.qty;
    document.getElementById("category").value = p.category;
    document.getElementById("desc").value = p.desc;

    editIndex = index;
    showPage('add');
}

// CLEAR FORM
function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
    document.getElementById("qty").value = "";
    document.getElementById("category").value = "";
    document.getElementById("desc").value = "";
}

// SEARCH
function searchProduct() {
    let keyword = document.getElementById("search").value.toLowerCase();
    let rows = document.querySelectorAll("#tableData tr");

    rows.forEach(row => {
        let text = row.innerText.toLowerCase();
        row.style.display = text.includes(keyword) ? "" : "none";
    });
}

// Init
displayProducts();
let categories = JSON.parse(localStorage.getItem("categories")) || [];

// ADD
function addCategory() {
    let name = document.getElementById("catName").value;
    if(name === ""){
        alert("Please input category");
        return;
    }
    categories.push({name: name});
    localStorage.setItem("categories", JSON.stringify(categories));
    displayCategories();
    updateDashboard();
    document.getElementById("catName").value = "";
}
function displayCategories() {
    let table = document.getElementById("categoryTable");
    if(!table) return; // កុំឲ្យ error
    table.innerHTML = "";
    categories.forEach((c, i) => {
        table.innerHTML += `
        <tr>
            <td>${i+1}</td>
            <td>${c.name}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="deleteCategory(${i})">Delete</button>
            </td>
        </tr>`;
    });
}
function deleteCategory(index){
    categories.splice(index,1);
    localStorage.setItem("categories", JSON.stringify(categories));
    displayCategories();
    updateDashboard();
}
function updateDashboard(){
    document.getElementById("totalCategories").innerText = categories.length;
}
function showPage(page) {
    document.querySelectorAll(".page").forEach(p => p.classList.add("d-none"));
    document.getElementById(page).classList.remove("d-none");

    if(page === "add") {
        loadCategories(); // ✅ បញ្ចូល category ទៅ dropdown
    }

    if(page === "category") displayCategories();
    if(page === "list") displayProducts();
}loadCategories(); // ✅ update dropdown
function loadCategories() {
    let select = document.getElementById("category");

    if(!select) return;

    select.innerHTML = `<option value="">Select Category</option>`;

    categories.forEach(c => {
        select.innerHTML += `<option value="${c.name}">${c.name}</option>`;
    });
}
let category = document.getElementById("category").value;
function loadProductsToOrder(){
    let select = document.getElementById("orderProduct");

    select.innerHTML = "";

    products.forEach(p => {
        select.innerHTML += `<option>${p.name}</option>`;
    });
}
// ==================================================================
let orders = JSON.parse(localStorage.getItem("orders")) || [];

function addOrder() {
    let name = document.getElementById("orderName").value;
    let qty = document.getElementById("orderQty").value;
    let product = document.getElementById("orderProduct").value;

    orders.push({name, qty, product});
    localStorage.setItem("orders", JSON.stringify(orders));
    displayOrders();

    document.getElementById("orderName").value = "";
    document.getElementById("orderQty").value = "";
    document.getElementById("orderProduct").value = "";
}

function displayOrders() {
    let table = document.getElementById("orderTable");
    if (!table) return;

    table.innerHTML = "";
    orders.forEach((o,i) => {
        table.innerHTML += `
        <tr>
            <td>${i+1}</td>
            <td>${o.name}</td>
            <td>${o.qty}</td>
            <td>${o.product}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="deleteOrder(${i})">Delete</button>
            </td>
        </tr>`;
    });
}

function deleteOrder(i){
    orders.splice(i,1);
    localStorage.setItem("orders", JSON.stringify(orders));
    displayOrders();
}
// ============================================================
let users = JSON.parse(localStorage.getItem("users")) || [];

function addUser() {
    let name = document.getElementById("userName").value;
    let email = document.getElementById("userEmail").value;

    users.push({name, email});
    localStorage.setItem("users", JSON.stringify(users));
    displayUsers();

    document.getElementById("userName").value = "";
    document.getElementById("userEmail").value = "";
}

function displayUsers() {
    let table = document.getElementById("userTable");
    if (!table) return;

    table.innerHTML = "";
    users.forEach((u,i) => {
        table.innerHTML += `
        <tr>
            <td>${i+1}</td>
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="deleteUser(${i})">Delete</button>
            </td>
        </tr>`;
    });
}

function deleteUser(i){
    users.splice(i,1);
    localStorage.setItem("users", JSON.stringify(users));
    displayUsers();
}
function showPage(page) {
    document.querySelectorAll(".page").forEach(p => p.classList.add("d-none"));
    document.getElementById(page).classList.remove("d-none");

    displayProducts();
    displayCategories();
    displayOrders();
    displayUsers();
}
function updateDashboard() {
    document.getElementById("totalProducts").innerText = products.length;
    
    let totalOrders = document.getElementById("totalOrders");
    let totalCategories = document.getElementById("totalCategories");
    let totalUsers = document.getElementById("totalUsers");

    if (totalOrders) totalOrders.innerText = orders.length;
    if (totalCategories) totalCategories.innerText = categories.length;
    if (totalUsers) totalUsers.innerText = users.length;
}
// ==================================================================
function addCategory() {
    let name = document.getElementById("catName").value;
    if(name === "") return;

    categories.push({name});
    localStorage.setItem("categories", JSON.stringify(categories));

    displayCategories();
    updateDashboard(); // ✅ បន្ថែមនេះ

    document.getElementById("catName").value = "";
}
// =======================================================================
let editOrderIndex = -1;

function addOrder() {
    let name = document.getElementById("orderName").value;
    let qty = document.getElementById("orderQty").value;
    let product = document.getElementById("orderProduct").value;

    let data = {name, qty, product};

    if(editOrderIndex === -1){
        orders.push(data);
    } else {
        orders[editOrderIndex] = data;
        editOrderIndex = -1;
    }

    localStorage.setItem("orders", JSON.stringify(orders));
    displayOrders();
    updateDashboard();

    document.getElementById("orderName").value = "";
    document.getElementById("orderQty").value = "";
    document.getElementById("orderProduct").value = "";
}

function editOrder(i){
    let o = orders[i];
    document.getElementById("orderName").value = o.name;
    document.getElementById("orderQty").value = o.qty;
    document.getElementById("orderProduct").value = o.product;

    editOrderIndex = i;
}

function displayOrders() {
    let table = document.getElementById("orderTable");
    if (!table) return;

    table.innerHTML = "";
    orders.forEach((o,i) => {
        table.innerHTML += `
        <tr>
            <td>${i+1}</td>
            <td>${o.name}</td>
            <td>${o.qty}</td>
            <td>${o.product}</td>
            <td>
                <button class="btn btn-warning btn-sm" onclick="editOrder(${i})">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteOrder(${i})">Delete</button>
            </td>
        </tr>`;
    });
}
// ================================================================================
let editUserIndex = -1;

function addUser() {
    let name = document.getElementById("userName").value;
    let email = document.getElementById("userEmail").value;

    let data = {name, email};

    if(editUserIndex === -1){
        users.push(data);
    } else {
        users[editUserIndex] = data;
        editUserIndex = -1;
    }

    localStorage.setItem("users", JSON.stringify(users));
    displayUsers();
    updateDashboard();

    document.getElementById("userName").value = "";
    document.getElementById("userEmail").value = "";
}

function editUser(i){
    let u = users[i];
    document.getElementById("userName").value = u.name;
    document.getElementById("userEmail").value = u.email;

    editUserIndex = i;
}

function displayUsers() {
    let table = document.getElementById("userTable");
    if (!table) return;

    table.innerHTML = "";
    users.forEach((u,i) => {
        table.innerHTML += `
        <tr>
            <td>${i+1}</td>
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td>
                <button class="btn btn-warning btn-sm" onclick="editUser(${i})">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteUser(${i})">Delete</button>
            </td>
        </tr>`;
    });
}
displayProducts();
displayCategories();
displayOrders();
displayUsers();
updateDashboard();