const form = document.getElementById("studentForm");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    let total = 0;
    let pass = true;
    let marks = [];

    for (let i = 1; i <= 5; i++) {

        let mark = Number(
            document.getElementById("mark" + i).value
        );

        marks.push(mark);
        total = total + mark;

        if (mark < 35) {
            pass = false;
        }
    }

    let average = total / 5;
    let grade;
    let result;

    if (!pass) {
        grade = "Fail";
        result = "FAIL";
    }
    else if (average >= 90) {
        grade = "A+";
        result = "PASS";
    }
    else if (average >= 80) {
        grade = "A";
        result = "PASS";
    }
    else if (average >= 70) {
        grade = "B";
        result = "PASS";
    }
    else if (average >= 60) {
        grade = "C";
        result = "PASS";
    }
    else {
        grade = "D";
        result = "PASS";
    }

    document.getElementById("total").textContent =
        total + " / 500";

    document.getElementById("average").textContent =
        average.toFixed(2);

    document.getElementById("grade").textContent =
        grade;

    document.getElementById("result").textContent =
        result;

    document.getElementById("result").style.color =
        pass ? "green" : "red";

    // Collect student details
    const student = {
        name: document.getElementById("name").value,
        regno: document.getElementById("regno").value,
        department: document.getElementById("department").value,
        year: document.getElementById("year").value,
        mark1: marks[0],
        mark2: marks[1],
        mark3: marks[2],
        mark4: marks[3],
        mark5: marks[4]
    };

    // Send student details to Spring Boot
    try {

        const response = await fetch(
            "http://localhost:8080/api/students",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(student)
            }
        );

        if (!response.ok) {
            throw new Error("Unable to save student");
        }

        alert("Student saved successfully!");

    }
    catch (error) {

        console.error("Error:", error);

        alert("Could not connect to backend. Please check whether Spring Boot is running.");

    }

});

form.addEventListener("reset", function() {

    document.getElementById("total").textContent = "--";
    document.getElementById("average").textContent = "--";
    document.getElementById("grade").textContent = "--";
    document.getElementById("result").textContent = "--";
    document.getElementById("result").style.color = "";

});