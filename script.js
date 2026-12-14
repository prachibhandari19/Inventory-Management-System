let products = [];

function addProduct() {

    let name = document.getElementById("name").value;
    let price = Number(document.getElementById("price").value);
    let quantity = Number(document.getElementById("quantity").value);

    if (name.trim() === "" || price <= 0 || quantity <= 0) {
        alert("Please enter all product details!");
        return;
    }

    let product = {
        name: name,
        price: price,
        quantity: quantity
    };

    products.push(product);

    displayProducts();

    alert("Product Added Successfully!");

    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
    document.getElementById("quantity").value = "";
}

function displayProducts() {

    let list = document.getElementById("productList");

    list.innerHTML = "";

    products.forEach(function(product, index) {

        let row = document.createElement("tr");
        if (product.quantity <= 5) {
          row.style.backgroundColor = "#ffcccc";
          row.style.color = "red";
       }

        row.innerHTML =
            "<td>" + product.name + "</td>" +
            "<td>" + product.quantity + "</td>" +
            "<td>Rs." + product.price + "</td>" +
            "<td><button onclick='editProduct(" + index + ")'>Edit</button> <button onclick='deleteProduct(" + index + ")'>Delete</button></td>"

        list.appendChild(row);

    });

    document.getElementById("totalProducts").innerText = products.length;

    let total = 0;
    let totalPrice = 0;

    products.forEach(function(product) {
        total += Number(product.quantity);
        totalPrice = totalPrice + (product.quantity * product.price);
    });

    document.getElementById("totalStock").innerText = total;
    document.getElementById("totalPrice").innerText = totalPrice;
    let low=0;
    products.forEach(function(product) {
        if (product.quantity < 10) {
            low++;
        }
    });
    document.getElementById("lowStockItems").innerText = low;
}
function deleteProduct(index) {
  products.splice(index, 1);
  displayProducts();
}
function searchProduct() {
  let search = document.getElementById("searchBox").value.toLowerCase();
  let rows = document.getElementById("productList").getElementsByTagName("tr");

  for (let i = 0; i < rows.length; i++) {
    let name = rows[i].getElementsByTagName("td")[0].innerText.toLowerCase();
    if (name.includes(search)) {
      rows[i].style.display = "";
    } else {
      rows[i].style.display = "none";
    }
  }
}
function editProduct(index) {
  let newQuantity = prompt("Enter new Quantity:", products[index].quantity);
  let newPrice = prompt("Enter new Price:", products[index].price);
  if (newQuantity !== null && newPrice !== null) {
    products[index].quantity = Number(newQuantity);
    products[index].price = Number(newPrice);
    displayProducts();
  }
}