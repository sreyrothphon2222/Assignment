let data = [
  { name: "Dara", type: "Smartphone", price: 799.99, quantity: 1, total: "799.99" },
  { name: "Sokha", type: "Computer", price: 1299.00, quantity: 1, total: "1299.00" },
  { name: "Vanna", type: "PowerBank", price: 29.99, quantity: 2, total: "59.98" },
  { name: "Malis", type: "Speaker", price: 89.50, quantity: 1, total: "89.50" },
  { name: "Rith", type: "Charger", price: 19.99, quantity: 3, total: "59.97" },
  { name: "Sreypov", type: "Headset", price: 59.00, quantity: 1, total: "59.00" },
  { name: "Borey", type: "Smartphone", price: 499.99, quantity: 1, total: "499.99" },
  { name: "Kanha", type: "Computer", price: 899.00, quantity: 2, total: "1798.00" },
  { name: "Pheak", type: "Speaker", price: 45.00, quantity: 2, total: "90.00" },
  { name: "Nita", type: "PowerBank", price: 24.50, quantity: 1, total: "24.50" },
];
const limit = 100;
let pendingDeleteIndex = null;
const deleteDialog = document.getElementById("deleteDialog");
document.getElementById("salesForm").addEventListener("submit", function (event) {
  event.preventDefault();
  let name = document.getElementById("customerName").value;
  let type = document.getElementById("productType").value;
  let price = parseFloat(document.getElementById("price").value);
  let quantity = parseInt(document.getElementById("quantity").value);
  let total = (price * quantity).toFixed(2);
  let editIndex = document.getElementById("editIndex").value;
  if (editIndex === "") {
    if (data.length + 10 > limit) {
      document.getElementById("limitMessage").textContent =
        "Cannot add 10 rows. Only " + (limit - data.length) + " rows remaining.";
      return;
    }
    for (let i = 0; i < 10; i++) {
      data.push({ name, type, price, quantity, total });
    }
    document.getElementById("limitMessage").textContent = "";
  } else {
    data[editIndex] = { name, type, price, quantity, total };
    document.getElementById("submitBtn").textContent = "Add Data";
    document.getElementById("editIndex").value = "";
  }
  renderTable();
  document.getElementById("salesForm").reset();
});
function renderTable() {
  let tableBody = document.getElementById("salesTableBody");
  tableBody.innerHTML = "";
  data.forEach((item, index) => {
    let row = document.createElement("tr");
    row.innerHTML = `
                    <td>${index + 1}</td>
                    <td>${item.name}</td>
                    <td>${item.type}</td>
                    <td>${item.price}</td>
                    <td>${item.quantity}</td>
                    <td>${item.total}</td>
                    <td>
                        <button class="action-btn edit-btn" onclick="editRow(${index})">Edit</button>
                        <button class="action-btn delete-btn" onclick="deleteRow(${index})">Delete</button>
                    </td>
                `;
    tableBody.appendChild(row);
  });
}
function deleteRow(index) {
  pendingDeleteIndex = index;
  deleteDialog.showModal();
}
document.getElementById("confirmDeleteBtn").addEventListener("click", function () {
  if (pendingDeleteIndex === null) {
    return;
  }
  data.splice(pendingDeleteIndex, 1);
  pendingDeleteIndex = null;
  deleteDialog.close();
  renderTable();
});
document.getElementById("cancelDeleteBtn").addEventListener("click", function () {
  pendingDeleteIndex = null;
  deleteDialog.close();
});
deleteDialog.addEventListener("cancel", function () {
  pendingDeleteIndex = null;
});
function editRow(index) {
  let item = data[index];
  document.getElementById("customerName").value = item.name;
  document.getElementById("productType").value = item.type;
  document.getElementById("price").value = item.price;
  document.getElementById("quantity").value = item.quantity;
  document.getElementById("editIndex").value = index;
  document.getElementById("submitBtn").textContent = "Update Data";
}

renderTable();