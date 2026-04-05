// 1. DOM Elements ko pakadna
const nameInput = document.getElementById('item-name-input');
const priceInput = document.getElementById('item-price-input');
const addBtn = document.getElementById('add');
const cartBody = document.getElementById('cart-body');
const totalDisplay = document.getElementById('total');
const totalRow = document.getElementById('total-row');

// 2. Global State Variable
let grandTotal = 0;

// 3. Add Button Logic
addBtn.addEventListener('click', function() {
    
    const itemName = nameInput.value.trim();
    const itemPrice = parseFloat(priceInput.value);

    // REQUIREMENT: Invalid input should not be accepted
    // Agar naam khali hai, price khali hai, ya 0 se kam hai, toh alert dikhao aur function rok do.
    if (itemName === '' || isNaN(itemPrice) || itemPrice <= 0) {
        alert("Please enter a valid item name and price.");
        return; 
    }

    // Naya <tr> element banana
    const newRow = document.createElement('tr');
    newRow.setAttribute('role', 'row'); // REQUIREMENT: aria-role

    // Item Name ka <td> banana
    const nameCell = document.createElement('td');
    nameCell.setAttribute('role', 'cell'); // REQUIREMENT: aria-role
    nameCell.id = 'item'; // REQUIREMENT: column must have id="item"
    nameCell.textContent = itemName;

    // Item Price ka <td> banana
    const priceCell = document.createElement('td');
    priceCell.setAttribute('role', 'cell'); // REQUIREMENT: aria-role
    priceCell.id = 'price'; // REQUIREMENT: column must have id="price"
    priceCell.textContent = itemPrice;

    // Cells ko row mein daalna
    newRow.appendChild(nameCell);
    newRow.appendChild(priceCell);

    // Row ko table mein "Grand Total" wali row ke theek UPAR lagana
    cartBody.insertBefore(newRow, totalRow);

    // Grand total update karna
    grandTotal += itemPrice;
    totalDisplay.textContent = grandTotal;

    // REQUIREMENT: Input fields should be cleared once added
    nameInput.value = '';
    priceInput.value = '';
});