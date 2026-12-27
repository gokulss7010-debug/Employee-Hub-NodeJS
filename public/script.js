
async function loadEmployee() {
    try {
        const response = await fetch("/api/employee");
        const employee = await response.json();

        document.getElementById("employeeName").textContent =
            employee.name;

        document.getElementById("employeeId").textContent =
            employee.id;

        document.getElementById("department").textContent =
            employee.department;

        document.getElementById("companyName").textContent =
            "ABC Technologies";

        document.getElementById("avatar").textContent =
            employee.name.charAt(0).toUpperCase();

    } catch (error) {
        console.error("Employee loading error:", error);
    }
}

loadEmployee();
