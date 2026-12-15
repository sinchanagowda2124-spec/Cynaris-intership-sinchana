
// 1. Variables
const studentName = "Sinchana";
let age = 20;

console.log("Student:", studentName);
console.log("Age:", age);

// 2. Arrow Function
const greet = () => {
    return "Welcome to JavaScript ES6+";
};

console.log(greet());

// 3. Template Literals
const message = `Hello ${studentName}, welcome to your internship!`;

console.log(message);

// 4. Object Destructuring
const student = {
    name: "Sinchana",
    course: "Full Stack Development",
    duration: "2 Months"
};

const { name, course, duration } = student;

console.log(name, course, duration);

// 5. Array Destructuring
const subjects = ["HTML", "CSS", "JavaScript"];

const [first, second, third] = subjects;

console.log(first, second, third);

// 6. Array Methods
const marks = [40, 65, 80, 90, 55];

// map()
const mappedMarks = marks.map(mark => mark * 2);
console.log("Mapped:", mappedMarks);

// filter()
const filteredMarks = marks.filter(mark => mark > 60);
console.log("Filtered:", filteredMarks);

// reduce()
const totalMarks = marks.reduce((total, mark) => total + mark, 0);
console.log("Total:", totalMarks);

// 7. Display results on webpage
document.getElementById("details").textContent =
    `Name: ${name}, Course: ${course}, Duration: ${duration}`;

document.getElementById("mapped").textContent =
    `Mapped Marks: ${mappedMarks}`;

document.getElementById("filtered").textContent =
    `Filtered Marks: ${filteredMarks}`;

document.getElementById("total").textContent =
    `Total Marks: ${totalMarks}`;

// 8. Event Listener
const button = document.getElementById("myButton");

button.addEventListener("click", () => {
    document.getElementById("message").textContent =
        "Great! JavaScript Event Listener is Working!";
});

