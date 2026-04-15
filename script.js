document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const company = document.querySelector('input[placeholder="Company Name"]').value;
    const role = document.querySelector('input[placeholder="Job Role"]').value;
    const date = document.querySelector('input[type="date"]').value;
    const status = document.querySelector('select').value;
    
    const tbody = document.querySelector('tbody');
    const row = tbody.insertRow();
    
    row.insertCell(0).textContent = company;
    row.insertCell(1).textContent = role;
    row.insertCell(2).textContent = date;
    row.insertCell(3).textContent = status;
    
    document.querySelector('form').reset();
});
