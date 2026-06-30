// TASK 1 – Employee Salary


function yearlySalary(monthSalary) {
    return monthSalary * 12;
}

console.log("Yearly Salary : ₹" + yearlySalary(45000));


// TASK 2 – Student Pass or Fail


function checkResult(mark) {
    if (mark >= 35) {
        return "Pass";
    }
    return "Fail";
}

console.log("Result :", checkResult(72));



// TASK 3 – Food Bill


function totalBill(price, quantity) {
    return price * quantity;
}

console.log("Total Bill : ₹" + totalBill(180, 3));


// TASK 4 – Welcome Employee


function welcomeEmployee(name, department) {
    console.log("Welcome " + name);
    console.log("Department :", department);
}

welcomeEmployee("Naveen", "Development");



// TASK 5 – Shopping Discount


function finalAmount(price, discount) {
    return price - discount;
}

console.log("Final Amount : ₹" + finalAmount(5000, 500));


// TASK 6 – Company Login (Callback)


function dashboard() {
    console.log("Loading Dashboard...");
}

function login(callback) {
    console.log("Login Successful");
    callback();
}

login(dashboard);


// TASK 7 – Food Delivery (Higher Order Function)


function deliveryProcess(step) {
    step();
}

function orderReceived() {
    console.log("Order Received");
}

function preparingFood() {
    console.log("Preparing Food");
}

function outForDelivery() {
    console.log("Out for Delivery");
}

function delivered() {
    console.log("Delivered");
}

deliveryProcess(orderReceived);
deliveryProcess(preparingFood);
deliveryProcess(outForDelivery);
deliveryProcess(delivered);



// TASK 8 – Lucky Draw (Generator Function)


function* couponGenerator() {
    yield "10%";
    yield "20%";
    yield "50%";
    yield "Better Luck Next Time";
}

let coupon = couponGenerator();

console.log(coupon.next().value);
console.log(coupon.next().value);
console.log(coupon.next().value);
console.log(coupon.next().value);


// TASK 9 – Employee Bonus 


function bonus(salary) {
    return function (extraBonus) {
        console.log("Total Salary :", salary + extraBonus);
    };
}

bonus(50000)(5000);



// TASK 10 – Merge Employee Details (Spread Operator)


let employeePersonal = {
    name: "Naveen",
    age: 22
};

let employeeOffice = {
    department: "Development",
    salary: 50000
};

let employee = {
    ...employeePersonal,
    ...employeeOffice
};

console.log(employee);


// TASK 11 – Shopping Cart
// Merge using Spread Operator


let cart1 = ["Mobile", "Laptop"];
let cart2 = ["Headphone", "Keyboard"];

let finalCart = [...cart1, ...cart2];

console.log("Merged Cart :", finalCart);



// TASK 12 – Student Marks
// Rest Operator


function student(name, ...marks) {

    let total = 0;

    for (let i = 0; i < marks.length; i++) {
        total += marks[i];
    }

    let average = total / marks.length;

    console.log("Student :", name);
    console.log("Total Marks :", total);
    console.log("Average :", average);
}

student("Naveen", 90, 85, 88, 95);



// TASK 13 – Product Details
// Object Destructuring


let product = {
    name: "Laptop",
    price: 65000,
    brand: "Dell",
    stock: 20
};

let { name, price } = product;

console.log("Name :", name);
console.log("Price :", price);


// TASK 14 – Customer Details( Array Destructuring)


let customer = [
    101,
    "Naveen",
    "Chennai",
    9876543210
];

let [id, customerName, city] = customer;

console.log("ID :", id);
console.log("Name :", customerName);
console.log("City :", city);


// TASK 15 – Add Product using push()


let cart = ["Mobile", "Laptop"];

cart.push("Headphone");

console.log(cart);



// TASK 16 – Remove Last Product 
//pop()

let cartRemove = [
    "Mobile",
    "Laptop",
    "Headphone"
];

cartRemove.pop();

console.log(cartRemove);



// TASK 17 – Replace Employee
// splice()

let employeeNames = [
    "Rahul",
    "Arun",
    "John",
    "David"
];

employeeNames.splice(
    2,
    1,
    "Naveen"
);

console.log(employeeNames);



// TASK 18 – Search Product
// includes()


let products = [
    "Mouse",
    "Keyboard",
    "Monitor",
    "Laptop"
];

console.log(
    "Laptop Available :",
    products.includes("Laptop")
);



// TASK 19 – Employee Ranking
// sort()


let salaries = [
    25000,
    45000,
    30000,
    70000
];

salaries.sort(function (a, b) {
    return a - b;
});

console.log(salaries);


// TASK 20 – Reverse Chat Messages
// reverse()


let messages = [
    "Hi",
    "Hello",
    "How are you?",
    "Good Morning"
];

messages.reverse();

console.log(messages);


//------------------BONUS MINI PROJECT-------------------------


let employees = [

    {
        id: 101,
        name: "Naveen",
        salary: 50000,
        bonus: 5000
    },

    {
        id: 102,
        name: "Rahul",
        salary: 45000,
        bonus: 4000
    },

    {
        id: 103,
        name: "Arun",
        salary: 55000,
        bonus: 6000
    }

];

// 1. Add Employee

function addEmployee(id, name, salary, bonus) {

    employees.push({
        id,
        name,
        salary,
        bonus
    });

    console.log("Employee Added");

}

addEmployee(104, "Soundhari", 60000, 7000);

// 2. View Employees


function viewEmployees() {

    console.log("\nEmployee List");

    employees.forEach(function (emp) {

        console.log(emp);

    });

}

viewEmployees();

// 3. Search Employee by ID


function searchById(id) {

    let employee =
        employees.find(function (emp) {

            return emp.id === id;

        });

    console.log("\nSearch By ID");
    console.log(employee);

}

searchById(102);


// 4. Calculate Salary + Bonus


function calculateSalary(id) {

    let employee =
        employees.find(function (emp) {

            return emp.id === id;

        });

    let total =
        employee.salary +
        employee.bonus;

    console.log(
        "\nTotal Salary : ₹" +
        total
    );

}

calculateSalary(101);

// 5. Remove Employee


function removeEmployee(id) {

    employees =
        employees.filter(function (emp) {

            return emp.id !== id;

        });

    console.log("\nEmployee Removed");

}

removeEmployee(103);

viewEmployees();



// 6. Sort Employees by Salary


employees.sort(function (a, b) {

    return a.salary - b.salary;

});

console.log(
    "\nSorted By Salary"
);

console.log(employees);


// 7. Find Employee by Name


function findByName(name) {

    let employee =
        employees.find(function (emp) {

            return emp.name === name;

        });

    console.log(
        "\nEmployee Found"
    );

    console.log(employee);

}

findByName("Soundhari");

// 8. Destructuring


console.log(
    "\nEmployee Details"
);

employees.forEach(function (emp) {

    let {
        id,
        name,
        salary
    } = emp;

    console.log(
        id,
        name,
        salary
    );

});