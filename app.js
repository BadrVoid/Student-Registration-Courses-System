
document.addEventListener("DOMContentLoaded", () => {

    const registerForm = document.querySelector("form");

    if (registerForm && document.getElementById("reg-name")) {

        registerForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const fullName = document.getElementById("reg-name").value.trim();
            const studentId = document.getElementById("reg-id").value.trim();
            const email = document.getElementById("reg-email").value.trim();
            const password = document.getElementById("reg-pass").value;
            const confirmPassword = document.getElementById("reg-confirm-pass").value;

            if (!fullName || !studentId || !email || !password || !confirmPassword) {
                alert("Please fill in all required fields.");
                return;
            }

            if (!/^\d+$/.test(studentId)) {
                alert("Student ID must contain numbers only.");
                return;
            }

            if (!email.includes("@") || !email.includes(".")) {
                alert("Please enter a valid email address.");
                return;
            }

            if (password.length < 8) {
                alert("Password must be at least 8 characters.");
                return;
            }

            if (password !== confirmPassword) {
                alert("Passwords do not match.");
                return;
            }

            alert("Account created successfully!");
            window.location.href = "index.html";
        });
    }

    const loginForm = document.querySelector("form");

    if (loginForm && document.getElementById("login-id")) {

        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const loginId = document.getElementById("login-id").value.trim();
            const loginPass = document.getElementById("login-pass").value;

            if (!loginId || !loginPass) {
                alert("Please enter your ID and password.");
                return;
            }

            if (loginId === "admin") {

                if (loginPass === "admin123") {
                    localStorage.setItem(
                        "wec_currentUser",
                        JSON.stringify({
                            role: "admin",
                            id: "admin"
                        })
                    );

                    window.location.href = "admin-dashboard.html";
                } else {
                    alert("Invalid Administrator password.");
                }

                return;
            }

            if (!/^\d+$/.test(loginId)) {
                alert("Student ID must contain numbers only.");
                return;
            }

            if (loginPass.length < 8) {
                alert("Password must be at least 8 characters.");
                return;
            }

            window.location.href = "student-dashboard.html";
        });
    }

    const courses = {
        CS202: {
            name: "Data Structures",
            department: "Computer Engineering Department",
            instructor: "Dr. Tarek Ahmed",
            schedule: "Sun / Tue 10:00 AM - 11:30 AM",
            location: "Building B, Hall 304",
            prerequisite: "CS101 (Satisfied)",
            seats: "6 Seats Remaining",
            description: "This course explores advanced linear and non-linear data structures.",
            syllabus: [
                "Weeks 1–3: Big-O, Recursion and Sorting",
                "Weeks 4–6: Linked Lists, Stacks and Queues",
                "Weeks 7–9: Binary Trees, BST and AVL Trees",
                "Weeks 10–12: Heaps and Hash Tables",
                "Weeks 13–15: Graphs, BFS and DFS"
            ]
        },

        CE211: {
            name: "Logic Design",
            department: "Computer Engineering Department",
            instructor: "Dr. Michael Youssef",
            schedule: "Mon / Wed 08:30 AM - 10:00 AM",
            location: "Building A, Hall 201",
            prerequisite: "None",
            seats: "7 Seats Remaining",
            description: "Study of Boolean algebra and digital logic circuits.",
            syllabus: [
                "Boolean Algebra",
                "Logic Gates",
                "Karnaugh Maps",
                "Multiplexers and Decoders",
                "Flip-Flops and Counters"
            ]
        },

        AI301: {
            name: "Artificial Intelligence",
            department: "Artificial Intelligence Department",
            instructor: "Dr. Samia Kamal",
            schedule: "Thu 01:00 PM - 04:00 PM",
            location: "Building C, Hall 105",
            prerequisite: "CS202",
            seats: "Capacity Full",
            description: "Introduction to artificial intelligence and machine learning.",
            syllabus: [
                "Introduction to AI",
                "Search Algorithms",
                "BFS and DFS",
                "Heuristic Search",
                "Machine Learning"
            ]
        },

        IS201: {
            name: "Database Systems",
            department: "Information Systems Department",
            instructor: "Dr. Sherif Hassan",
            schedule: "Sun / Tue 01:00 PM - 02:30 PM",
            location: "Building B, Hall 210",
            prerequisite: "None",
            seats: "10 Seats Remaining",
            description: "Introduction to relational databases and SQL.",
            syllabus: [
                "Database Concepts",
                "ER Diagrams",
                "SQL Queries",
                "Joins and Subqueries",
                "Normalization"
            ]
        },

        MA205: {
            name: "Multivariable Calculus",
            department: "Mathematics Department",
            instructor: "Dr. Nadia Mourad",
            schedule: "Thu 09:00 AM - 12:00 PM",
            location: "Building A, Hall 110",
            prerequisite: "MA102",
            seats: "12 Seats Remaining",
            description: "Study of multivariable functions and calculus.",
            syllabus: [
                "Vectors",
                "Partial Derivatives",
                "Gradient",
                "Multiple Integrals",
                "Vector Fields"
            ]
        },

        SE303: {
            name: "Software Engineering",
            department: "Software Engineering Department",
            instructor: "Dr. Walid Khaled",
            schedule: "Mon / Wed 11:00 AM - 12:30 PM",
            location: "Building C, Hall 202",
            prerequisite: "IS201",
            seats: "Capacity Full",
            description: "Introduction to software development processes and methodologies.",
            syllabus: [
                "Software Development Life Cycle",
                "Agile Methodology",
                "Requirements Engineering",
                "UML Diagrams",
                "Software Testing"
            ]
        }
    };

    window.registerCourse = function (courseName) {
        alert("You have successfully registered for " + courseName + "!");
    };

    if (window.location.pathname.includes("course-details.html")) {

        const id = new URLSearchParams(window.location.search).get("id");
        const course = courses[id];

        if (course) {

            document.title = "WEC | " + course.name;

            document.getElementById("courseName").textContent = course.name;

            document.getElementById("courseDepartment").textContent =
                id + " • " + course.department;

            document.getElementById("courseDescription").textContent =
                course.description;

            document.getElementById("courseInstructor").textContent =
                course.instructor;

            document.getElementById("courseSchedule").textContent =
                course.schedule;

            document.getElementById("courseLocation").textContent =
                course.location;

            document.getElementById("coursePrerequisite").textContent =
                course.prerequisite;

            document.getElementById("courseSeats").textContent =
                course.seats;

            const syllabus = document.getElementById("courseSyllabus");

            course.syllabus.forEach(topic => {
                const li = document.createElement("li");
                li.className = "syllabus-item";
                li.textContent = topic;
                syllabus.appendChild(li);
            });

            const button = document.getElementById("registerBtn");

            if (course.seats === "Capacity Full") {
                button.textContent = "Capacity Full";
                button.disabled = true;
            } else {
                button.textContent = "Register for Course";
                button.onclick = function () {
                    registerCourse(course.name);
                };
            }

        } else {

            document.getElementById("courseName").textContent =
                "Course Not Found";

            document.getElementById("registerBtn").disabled = true;
        }
    }

});
