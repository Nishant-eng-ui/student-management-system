const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 4000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const DATA_FILE = path.join(__dirname, "students.json");

// Home Page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Get all students
app.get("/students", (req, res) => {
    const data = fs.readFileSync(DATA_FILE, "utf8");
    res.json(JSON.parse(data));
});

// Add a student
app.post("/students", (req, res) => {
    const students = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));

    students.push(req.body);

    fs.writeFileSync(DATA_FILE, JSON.stringify(students, null, 2));

    res.json({ message: "Student Added Successfully" });
});

// Delete a student
app.delete("/students/:index", (req, res) => {

    const students = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));

    students.splice(req.params.index, 1);

    fs.writeFileSync(DATA_FILE, JSON.stringify(students, null, 2));

    res.json({ message: "Student Deleted Successfully" });

});
app.get("/test", (req, res) => {
    res.send("Server is updated!");
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});