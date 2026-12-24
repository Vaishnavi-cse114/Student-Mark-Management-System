async function loadStudents() {
    const table = document.getElementById("studentsTable");

    try {
        const response = await fetch("http://localhost:8080/api/students");
        const students = await response.json();

        table.innerHTML = "";

        students.forEach(student => {
            table.innerHTML += `
                <tr>
                    <td>${student.name}</td>
                    <td>${student.regno}</td>
                    <td>${student.department}</td>
                    <td>${student.year}</td>
                    <td>${student.mark1}</td>
                    <td>${student.mark2}</td>
                    <td>${student.mark3}</td>
                    <td>${student.mark4}</td>
                    <td>${student.mark5}</td>
                </tr>
            `;
        });

    } catch (error) {
        console.error("Load error:", error);
        alert("Unable to load students");
    }
}

async function searchStudent() {
    const regno = document.getElementById("searchRegno").value.trim();
    const table = document.getElementById("studentsTable");

    if (regno === "") {
        alert("Please enter a register number");
        return;
    }

    try {
        const response = await fetch("http://localhost:8080/api/students");
        const students = await response.json();

        const student = students.find(
            s => String(s.regno).trim() === regno
        );

        table.innerHTML = "";

        if (!student) {
            alert("Student not found");
            return;
        }

        table.innerHTML = `
            <tr>
                <td>${student.name}</td>
                <td>${student.regno}</td>
                <td>${student.department}</td>
                <td>${student.year}</td>
                <td>${student.mark1}</td>
                <td>${student.mark2}</td>
                <td>${student.mark3}</td>
                <td>${student.mark4}</td>
                <td>${student.mark5}</td>
            </tr>
        `;

    } catch (error) {
        console.error("Search error:", error);
        alert("Unable to search students");
    }
}

document.addEventListener("DOMContentLoaded", loadStudents);
async function deleteStudent() {
    const regno = document.getElementById("searchRegno").value.trim();

    if (regno === "") {
        alert("Please enter a register number to delete");
        return;
    }

    const confirmDelete = confirm(
        "Are you sure you want to delete student " + regno + "?"
    );

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(
            "http://localhost:8080/api/students/" + encodeURIComponent(regno),
            {
                method: "DELETE"
            }
        );

        const message = await response.text();

        alert(message);

        await loadStudents();

    } catch (error) {
        console.error("Delete error:", error);
        alert("Unable to delete student");
    }
}
async function editStudent() {
    const regno = document.getElementById("searchRegno").value.trim();

    if (regno === "") {
        alert("Please enter a register number");
        return;
    }

    try {
        const response = await fetch("http://localhost:8080/api/students");
        const students = await response.json();

        const student = students.find(
            s => String(s.regno).trim() === regno
        );

        if (!student) {
            alert("Student not found");
            return;
        }

        const name = prompt("Enter student name:", student.name);
        if (name === null) return;

        const department = prompt("Enter department:", student.department);
        if (department === null) return;

        const year = prompt("Enter year:", student.year);
        if (year === null) return;

        const marks = [];
        for (let i = 1; i <= 5; i++) {
            const mark = prompt(
                "Enter Mark " + i + ":",
                student["mark" + i]
            );

            if (mark === null) return;

            const number = Number(mark);

            if (mark.trim() === "" || !Number.isInteger(number) || number < 0 || number > 100) {
                alert("Marks must be whole numbers between 0 and 100.");
                return;
            }

            marks.push(number);
        }

        const updatedStudent = {
            name: name.trim(),
            regno: student.regno,
            department: department.trim(),
            year: year.trim(),
            mark1: marks[0],
            mark2: marks[1],
            mark3: marks[2],
            mark4: marks[3],
            mark5: marks[4]
        };

        if (!updatedStudent.name || !updatedStudent.department || !updatedStudent.year) {
            alert("Fields cannot be empty.");
            return;
        }

        const updateResponse = await fetch(
            "http://localhost:8080/api/students/" + encodeURIComponent(regno),
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updatedStudent)
            }
        );

        const message = await updateResponse.text();

        alert(message);

        await loadStudents();

    } catch (error) {
        console.error("Edit error:", error);
        alert("Unable to update student");
    }
}