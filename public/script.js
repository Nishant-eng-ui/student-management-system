const addBtn = document.getElementById("addBtn");

addBtn.addEventListener("click", addStudent);

loadStudents();

// Load all students
async function loadStudents() {

    const response = await fetch("/students");
    const students = await response.json();

    const studentList = document.getElementById("studentList");
    studentList.innerHTML = "";

    students.forEach((student, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            ${student.name} (Age: ${student.age})
            <button onclick="deleteStudent(${index})">Delete</button>
        `;

        studentList.appendChild(li);

    });

}

// Add Student
async function addStudent() {

    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;

    if (name === "" || age === "") {
        alert("Please enter both fields");
        return;
    }

    await fetch("/students", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name,
            age
        })

    });

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";

    loadStudents();

}

// Delete Student
async function deleteStudent(index) {

    await fetch(`/students/${index}`, {
        method: "DELETE"
    });

    loadStudents();

}