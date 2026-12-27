
const displayEmployee = require("./employee");

const employee = displayEmployee();

console.log("================================");
console.log("        EMPLOYEE DETAILS");
console.log("================================");

console.log("Employee Name : " + employee.name);
console.log("Employee ID   : " + employee.id);
console.log("Department    : " + employee.department);
console.log("Company Name  : " + employee.companyName);

console.log("================================");
