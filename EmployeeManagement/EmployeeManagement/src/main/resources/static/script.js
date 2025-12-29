const API_URL = "http://localhost:8090/employees";

// Load employees on page load
window.onload = function () {
    loadEmployees();
};

function loadEmployees() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            let table = document.getElementById("employeeTable");
            table.innerHTML = "";

            data.forEach(emp => {
                table.innerHTML += `
                <tr>
                    <td>${emp.id}</td>
                    <td>${emp.name}</td>
                    <td>${emp.department}</td>
                    <td>${emp.salary}</td>
                    <td>
                        <button class="edit-btn" onclick="editEmployee(${emp.id}, '${emp.name}', '${emp.department}', ${emp.salary})">Edit</button>
                        <button class="delete-btn" onclick="deleteEmployee(${emp.id})">Delete</button>
                    </td>
                </tr>
                `;
            });
        });
}

function addEmployee() {
    const employee = getEmployeeFromForm();

    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(employee)
    }).then(() => {
        clearForm();
        loadEmployees();
    });
}

function updateEmployee() {
    const employee = getEmployeeFromForm();

    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(employee)
    }).then(() => {
        clearForm();
        loadEmployees();
    });
}

function deleteEmployee(id) {
    fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    }).then(() => loadEmployees());
}

function editEmployee(id, name, department, salary) {
    document.getElementById("id").value = id;
    document.getElementById("name").value = name;
    document.getElementById("department").value = department;
    document.getElementById("salary").value = salary;
}

function getEmployeeFromForm() {
    return {
        id: document.getElementById("id").value,
        name: document.getElementById("name").value,
        department: document.getElementById("department").value,
        salary: document.getElementById("salary").value
    };
}

function clearForm() {
    document.getElementById("id").value = "";
    document.getElementById("name").value = "";
    document.getElementById("department").value = "";
    document.getElementById("salary").value = "";
}
