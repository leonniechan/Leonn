function welcomeAlert() {
  alert("Welcome to Leo's supermarket!");
}


    let total = 0;
    let count = 0;

    function addItem() {
      const name = document.getElementById('item-name').value.trim();
      const price = parseFloat(document.getElementById('item-price').value);

      if (!name || isNaN(price) || price <= 0) {
        alert('Please enter a valid item name and price!');
        return;
      }

      count++;
      total += price;

      const tbody = document.getElementById('item-list');
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${count}</td>
        <td>${name}</td>
        <td>Rp ${price.toLocaleString()}</td>
      `;
      tbody.appendChild(row);

      document.getElementById('total').textContent = total.toLocaleString();

      document.getElementById('item-name').value = '';
      document.getElementById('item-price').value = '';
      document.getElementById('item-name').focus();
    }


    document.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') addItem();
    });

    function clearAll() {
      total = 0;
      count = 0;
      document.getElementById('item-list').innerHTML = '';
      document.getElementById('total').textContent = '0';
    }

    function checkout() {
      if (count === 0) {
        alert('No items added yet!');
        return;
      }
      alert('Total: Rp ' + total.toLocaleString() + '\nThank you for shopping! 🛍');
      clearAll();
    }
