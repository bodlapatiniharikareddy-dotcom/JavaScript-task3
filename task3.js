//Task1 Employee Login Eligibility

let employeeAge = 25;
let hasEmployeeId = true;
let attendancePercentage = 82;

if (
    employeeAge >= 18 &&
    hasEmployeeId === true &&
    attendancePercentage >= 75
) {
    console.log("Access Granted");
} else {
    console.log("Access Denied");
}

//Task2 Student Grade System 

let marks = 87;

if (marks < 0 || marks > 100) {
    console.log("Invalid Marks");
} else if (marks >= 90) {
    console.log("Grade A+");
} else if (marks >= 80) {
    console.log("Grade A");
} else if (marks >= 70) {
    console.log("Grade B");
} else if (marks >= 60) {
    console.log("Grade C");
} else {
    console.log("Fail");
}

//Task 3 ATM Withdrawal

let balance = 5000;
let withdrawAmount = 3000;

if (withdrawAmount <= 0) {
    console.log("Invalid Withdrawal Amount");
} else if (withdrawAmount % 100 !== 0) {
    console.log("Withdrawal amount must be a multiple of 100");
} else if (withdrawAmount > balance) {
    console.log("Insufficient Balance");
} else {
    let remainingBalance = balance - withdrawAmount;

    console.log("Transaction Successful");
    console.log(`Remaining Balance : ${remainingBalance}`);

    document.body.innerHTML += `
        <h2>Transaction Successful</h2>
        <p>Remaining Balance : ₹${remainingBalance}</p>
    `;
}

//Task4 Food Ordering App

let choice = 4;

switch (choice) {
    case 1:
        console.log("You Ordered Pizza");
        break;

    case 2:
        console.log("You Ordered Burger");
        break;

    case 3:
        console.log("You Ordered Shawarma");
        break;

    case 4:
        console.log("You Ordered Biryani");
        break;

    case 5:
        console.log("You Ordered Juice");
        break;

    default:
        console.log("Invalid Menu Choice");
}

//Task5 E-Commerce Discount

let purchaseAmount = 6000;
let isPremiumUser = true;

let discountPercentage;
let discountAmount;
let finalPrice;

if (purchaseAmount > 5000 && isPremiumUser === true) {
    discountPercentage = 20;
} else {
    discountPercentage = 10;
}

discountAmount = purchaseAmount * discountPercentage / 100;
finalPrice = purchaseAmount - discountAmount;

console.log(`Original Price : ₹${purchaseAmount}`);
console.log(`Discount Percentage : ${discountPercentage}%`);
console.log(`Discount Amount : ₹${discountAmount}`);
console.log(`Final Price : ₹${finalPrice}`);

//Task6 Attendance Report

for (let day = 1; day <= 30; day++) {
    console.log(`Day ${day} Present`);
}

//Task7 Even Number Generator

for (let number = 1; number <= 100; number++) {
    if (number % 2 === 0) {
        console.log(number);
    }
}

//Task8 Mobile Number Validation

let mobileNumber = "9876543210";

let hasTenDigits = mobileNumber.length === 10;

let hasValidStartingNumber =
    mobileNumber.startsWith("6") ||
    mobileNumber.startsWith("7") ||
    mobileNumber.startsWith("8") ||
    mobileNumber.startsWith("9");

let containsOnlyNumbers = !isNaN(mobileNumber);

if (hasTenDigits && hasValidStartingNumber && containsOnlyNumbers) {
    console.log("Valid Mobile Number");
} else {
    console.log("Invalid Mobile Number");
}

//Task9 Shopping Cart

let cart = [
    "Milk",
    "Bread",
    "Egg",
    "Rice",
    "Oil"
];

console.log(`First Item : ${cart[0]}`);
console.log(`Last Item : ${cart[cart.length - 1]}`);
console.log(`Total Items : ${cart.length}`);

//Task10 Employee Database

let employee = {
    name: "Naveen",
    salary: 35000,
    department: "Development",
    experience: 3
};

console.log(`Employee Name : ${employee.name}`);
console.log(`Department : ${employee.department}`);
console.log(`Experience : ${employee.experience} Years`);

//Task11 Company ID Generator

let employeeName = "Naveen";
let employeeId = 1045;
let department = "Development";

console.log(`Welcome ${employeeName}`);
console.log(`Your Employee ID is EMP${employeeId}`);
console.log(`Department : ${department}`);

//Task12 User Registration

let userName = prompt("Enter your name:");
let userAge = prompt("Enter your age:");
let acceptedTerms = confirm("Do you accept the Terms and Conditions?");

if (
    userName !== null &&
    userName.trim() !== "" &&
    userAge !== null &&
    userAge.trim() !== "" &&
    acceptedTerms === true
) {
    alert("Registered Successfully");

    console.log(`Name : ${userName}`);
    console.log(`Age : ${userAge}`);
    console.log("Registration Status : Successful");
} else {
    alert("Registration Failed");

    console.log("Registration Status : Failed");
}

//Task13 Salary Increment Calculator

let oldSalary = 35000;
let incrementPercentage = 15;

let incrementAmount = oldSalary * incrementPercentage / 100;
let newSalary = oldSalary + incrementAmount;

console.log(`Old Salary : ₹${oldSalary}`);
console.log(`Increment Percentage : ${incrementPercentage}%`);
console.log(`Increment Amount : ₹${incrementAmount}`);

console.log(`Old Salary : ₹${oldSalary}`);
console.log(`Increment Percentage : ${incrementPercentage}%`);
console.log(`Increment Amount : ₹${incrementAmount}`);
console.log(`New Salary : ₹${newSalary}`);

//Task14 Restaurant Bill Generator

let burgerPrice = 150;
let pizzaPrice = 300;
let juicePrice = 80;

let subtotal = burgerPrice + pizzaPrice + juicePrice;
let gstPercentage = 18;
let gstAmount = subtotal * gstPercentage / 100;
let grandTotal = subtotal + gstAmount;

console.log(`Burger Price : ₹${burgerPrice}`);
console.log(`Pizza Price : ₹${pizzaPrice}`);
console.log(`Juice Price : ₹${juicePrice}`);

console.log(`Subtotal : ₹${subtotal}`);
console.log(`GST (${gstPercentage}%) : ₹${gstAmount.toFixed(2)}`);
console.log(`Grand Total : ₹${grandTotal.toFixed(2)}`);

//Task15 Company Attendance Dashboard

let employees = [
    {
        name: "Rahul",
        attendance: "Present"
    },
    {
        name: "Arun",
        attendance: "Absent"
    },
    {
        name: "Kamal",
        attendance: "Present"
    },
    {
        name: "Priya",
        attendance: "Present"
    },
    {
        name: "Divya",
        attendance: "Absent"
    }
];

let presentEmployees = [];
let absentEmployees = [];

for (let employee of employees) {
    if (employee.attendance === "Present") {
        presentEmployees.push(employee.name);
    } else {
        absentEmployees.push(employee.name);
    }
}

console.log("Present Employees:");

for (let employeeName of presentEmployees) {
    console.log(employeeName);
}

console.log("\nAbsent Employees:");

for (let employeeName of absentEmployees) {
    console.log(employeeName);
}

console.log(`\nTotal Present : ${presentEmployees.length}`);
console.log(`Total Absent : ${absentEmployees.length}`);

//Employee Management System

// 1. Add Employee
function addEmployee() {
    let id = prompt("Enter Employee ID:");

    if (id === null || id.trim() === "") {
        alert("Employee ID cannot be empty.");
        return;
    }

    id = id.trim().toUpperCase();

    let existingEmployee = employees.find(function (employee) {
        return employee.id === id;
    });

    if (existingEmployee) {
        alert("An employee with this ID already exists.");
        return;
    }

    let name = prompt("Enter Employee Name:");
    let department = prompt("Enter Department:");
    let salary = Number(prompt("Enter Salary:"));
    let experience = Number(prompt("Enter Experience in Years:"));

    if (
        name === null ||
        name.trim() === "" ||
        department === null ||
        department.trim() === "" ||
        isNaN(salary) ||
        salary <= 0 ||
        isNaN(experience) ||
        experience < 0
    ) {
        alert("Invalid employee information.");
        return;
    }

    let newEmployee = {
        id: id,
        name: name.trim(),
        department: department.trim(),
        salary: salary,
        experience: experience
    };

    employees.push(newEmployee);

    alert(`${newEmployee.name} was added successfully.`);

    console.log("Employee Added:");
    console.log(newEmployee);
}

// 2. View All Employees
function viewAllEmployees() {
    if (employees.length === 0) {
        alert("No employees are available.");
        console.log("No employees are available.");
        return;
    }

    console.log("All Employees:");
    console.table(employees);

    let employeeDetails = "Employee List\n\n";

    for (let employee of employees) {
        employeeDetails +=
            `ID: ${employee.id}\n` +
            `Name: ${employee.name}\n` +
            `Department: ${employee.department}\n` +
            `Salary: ₹${employee.salary}\n` +
            `Experience: ${employee.experience} Years\n\n`;
    }

    alert(employeeDetails);
}

// 3. Search Employee by ID
function searchEmployeeById() {
    let searchId = prompt("Enter the Employee ID to search:");

    if (searchId === null || searchId.trim() === "") {
        alert("Please enter an Employee ID.");
        return;
    }

    searchId = searchId.trim().toUpperCase();

    let employee = employees.find(function (currentEmployee) {
        return currentEmployee.id === searchId;
    });

    if (employee) {
        let employeeDetails =
            `Employee Found\n\n` +
            `ID: ${employee.id}\n` +
            `Name: ${employee.name}\n` +
            `Department: ${employee.department}\n` +
            `Salary: ₹${employee.salary}\n` +
            `Experience: ${employee.experience} Years`;

        alert(employeeDetails);

        console.log("Employee Found:");
        console.log(employee);
    } else {
        alert("Employee not found.");
        console.log(`No employee found with ID ${searchId}`);
    }
}

// 4. Calculate Salary with Bonus
function calculateSalaryWithBonus() {
    let searchId = prompt("Enter the Employee ID:");

    if (searchId === null || searchId.trim() === "") {
        alert("Please enter an Employee ID.");
        return;
    }

    searchId = searchId.trim().toUpperCase();

    let employee = employees.find(function (currentEmployee) {
        return currentEmployee.id === searchId;
    });

    if (!employee) {
        alert("Employee not found.");
        return;
    }

    let bonusPercentage = Number(
        prompt("Enter Bonus Percentage:")
    );

    if (isNaN(bonusPercentage) || bonusPercentage < 0) {
        alert("Please enter a valid bonus percentage.");
        return;
    }

    let bonusAmount =
        employee.salary * bonusPercentage / 100;

    let totalSalary =
        employee.salary + bonusAmount;

    let salaryDetails =
        `Employee: ${employee.name}\n` +
        `Original Salary: ₹${employee.salary.toFixed(2)}\n` +
        `Bonus Percentage: ${bonusPercentage}%\n` +
        `Bonus Amount: ₹${bonusAmount.toFixed(2)}\n` +
        `Total Salary: ₹${totalSalary.toFixed(2)}`;

    alert(salaryDetails);

    console.log(`Employee : ${employee.name}`);
    console.log(`Original Salary : ₹${employee.salary.toFixed(2)}`);
    console.log(`Bonus Amount : ₹${bonusAmount.toFixed(2)}`);
    console.log(`Total Salary : ₹${totalSalary.toFixed(2)}`);
}

// 5. Check Experience Level
function checkExperienceLevel() {
    let searchId = prompt("Enter the Employee ID:");

    if (searchId === null || searchId.trim() === "") {
        alert("Please enter an Employee ID.");
        return;
    }

    searchId = searchId.trim().toUpperCase();

    let employee = employees.find(function (currentEmployee) {
        return currentEmployee.id === searchId;
    });

    if (!employee) {
        alert("Employee not found.");
        return;
    }

    let experienceLevel;

    if (employee.experience < 2) {
        experienceLevel = "Fresher";
    } else if (employee.experience < 5) {
        experienceLevel = "Mid-Level Employee";
    } else {
        experienceLevel = "Senior Employee";
    }

    alert(
        `${employee.name}\n` +
        `Experience: ${employee.experience} Years\n` +
        `Level: ${experienceLevel}`
    );

    console.log(`Employee Name : ${employee.name}`);
    console.log(`Experience : ${employee.experience} Years`);
    console.log(`Experience Level : ${experienceLevel}`);
}

// 6. Delete Employee
function deleteEmployee() {
    let deleteId = prompt("Enter the Employee ID to delete:");

    if (deleteId === null || deleteId.trim() === "") {
        alert("Please enter an Employee ID.");
        return;
    }

    deleteId = deleteId.trim().toUpperCase();

    let employeeIndex = employees.findIndex(function (employee) {
        return employee.id === deleteId;
    });

    if (employeeIndex === -1) {
        alert("Employee not found.");
        return;
    }

    let employee = employees[employeeIndex];

    let confirmation = confirm(
        `Do you want to delete ${employee.name}?`
    );

    if (confirmation === true) {
        employees.splice(employeeIndex, 1);

        alert(`${employee.name} was deleted successfully.`);
        console.log(`${employee.name} was deleted successfully.`);
    } else {
        alert("Delete operation cancelled.");
    }
}

// Main menu
let isApplicationRunning = true;

while (isApplicationRunning) {
    let choice = prompt(
        "EMPLOYEE MANAGEMENT SYSTEM\n\n" +
        "1. Add Employee\n" +
        "2. View All Employees\n" +
        "3. Search Employee by ID\n" +
        "4. Calculate Salary with Bonus\n" +
        "5. Check Experience Level\n" +
        "6. Delete Employee\n" +
        "7. Exit\n\n" +
        "Enter your choice:"
    );

    // Exit when the user presses Cancel
    if (choice === null) {
        isApplicationRunning = false;
        alert("Application Closed");
        break;
    }

    switch (choice) {
        case "1":
            addEmployee();
            break;

        case "2":
            viewAllEmployees();
            break;

        case "3":
            searchEmployeeById();
            break;

        case "4":
            calculateSalaryWithBonus();
            break;

        case "5":
            checkExperienceLevel();
            break;

        case "6":
            deleteEmployee();
            break;

        case "7":
            isApplicationRunning = false;
            alert("Thank you for using the Employee Management System.");
            console.log("Application Closed");
            break;

        default:
            alert("Invalid choice. Please select a number from 1 to 7.");
    }
}