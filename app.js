
document.addEventListener("DOMContentLoaded", () => {

    const registerForm = document.querySelector("form");

    if (registerForm && document.getElementById("reg-name")) {

        registerForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const fullName = document.getElementById("reg-name").value.trim();
            const studentId = document.getElementById("reg-id").value.trim();
            const email = document.getElementById("reg-email").value.trim();
            const pass = document.getElementById("reg-pass").value;
            const confirmPass = document.getElementById("reg-confirm-pass").value;

            if (!fullName || !studentId || !email || !pass || !confirmPass) {
                alert("Please fill in all required fields.");
                return;
            }

            if (!/^\d+$/.test(studentId)) {
                alert("University Student ID must contain numbers only.");
                return;
            }

            if (!email.includes("@") || !email.includes(".")) {
                alert("Please enter a valid academic email address.");
                return;
            }

            if (pass.length < 8) {
                alert("Password must be at least 8 characters long.");
                return;
            }

            if (pass !== confirmPass) {
                alert("Passwords do not match.");
                return;
            }

            alert("Account created successfully! Redirecting to login...");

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
                alert("Please enter both your University ID and Password.");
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
                alert("University Student ID must contain numbers only.");
                return;
            }

            if (loginPass.length < 8) {
                alert("Password must be at least 8 characters long.");
                return;
            }

            window.location.href = "student-dashboard.html";
        });
    }

    const courses = [
        {
            id: "CS202",
            name: "Data Structures",
            department: "Computer Engineering Department",
            instructor: "Dr. Tarek Ahmed",
            schedule: "Sun / Tue 10:00 AM - 11:30 AM",
            location: "Building B, Hall 304",
            prerequisite: "CS101 (Satisfied)",
            seats: 6,
            description: "This course explores advanced linear and non-linear data structures.",
            syllabus: "Big-O, Recursion, Sorting, Linked Lists, Stacks, Queues, Binary Trees, BST, AVL Trees, Heaps, Hash Tables and Graphs."
        },
        {
            id: "CE211",
            name: "Logic Design",
            department: "Computer Engineering Department",
            instructor: "Dr. Michael Youssef",
            schedule: "Mon / Wed 08:30 AM - 10:00 AM",
            location: "Building A, Hall 201",
            prerequisite: "None",
            seats: 7,
            description: "Boolean algebra, Karnaugh maps, combinational and sequential circuits.",
            syllabus: "Boolean Algebra, Logic Gates, K-Maps, Multiplexers, Decoders, Flip-Flops and Counters."
        },
        {
            id: "AI301",
            name: "Artificial Intelligence",
            department: "Artificial Intelligence Department",
            instructor: "Dr. Samia Kamal",
            schedule: "Thu 01:00 PM - 04:00 PM",
            location: "Building C, Hall 105",
            prerequisite: "CS202",
            seats: 0,
            description: "Introduction to search algorithms, knowledge representation and machine learning.",
            syllabus: "Search Algorithms, BFS, DFS, Heuristics, Knowledge Representation and Machine Learning."
        },
        {
            id: "IS201",
            name: "Database Systems",
            department: "Information Systems Department",
            instructor: "Dr. Sherif Hassan",
            schedule: "Sun / Tue 01:00 PM - 02:30 PM",
            location: "Building B, Hall 210",
            prerequisite: "None",
            seats: 10,
            description: "Relational database models, ER diagrams, SQL and normalization.",
            syllabus: "ER Diagrams, SQL, Joins, Subqueries, Normalization, Transactions and Indexing."
        },
        {
            id: "MA205",
            name: "Multivariable Calculus",
            department: "Mathematics Department",
            instructor: "Dr. Nadia Mourad",
            schedule: "Thu 09:00 AM - 12:00 PM",
            location: "Building A, Hall 110",
            prerequisite: "MA102",
            seats: 12,
            description: "Vectors, partial derivatives, multiple integrals and vector fields.",
            syllabus: "Vectors, Partial Derivatives, Gradient, Multiple Integrals and Vector Fields."
        },
        {
            id: "SE303",
            name: "Software Engineering",
            department: "Software Engineering Department",
            instructor: "Dr. Walid Khaled",
            schedule: "Mon / Wed 11:00 AM - 12:30 PM",
            location: "Building C, Hall 202",
            prerequisite: "IS201",
            seats: 0,
            description: "Software development life cycles, agile methodologies and testing.",
            syllabus: "SDLC, Agile, Requirements, UML, Design Patterns and Software Testing."
        }
    ];

    let registeredCourses = [];

    function registerCourse(id) {

        let course = courses.find(c => c.id === id);

        if (!course) {
            alert("Course not found!");
            return;
        }

        if (registeredCourses.includes(id)) {
            alert("You are already registered for this course!");
            return;
        }

        if (course.seats === 0) {
            alert("Sorry! This course is full.");
            return;
        }

        registeredCourses.push(id);
        course.seats--;

        alert("Registration successful!");

        console.log("Registered Courses:", registeredCourses);
    }

    window.registerCourse = registerCourse;

    function showCourseDetails() {

        let params = new URLSearchParams(window.location.search);
        let id = params.get("id");

        let course = courses.find(c => c.id === id);

        if (!course) {
            document.querySelector(".course-title").textContent = "Course Not Found";
            return;
        }

        document.querySelector(".course-title").textContent = course.name;

        document.querySelector(".course-header-card .card-subtitle").textContent =
            course.id + " • " + course.department;

        document.querySelector(".syllabus-intro").textContent =
            course.description;

        document.querySelector(".syllabus-list").innerHTML =
            `<li class="syllabus-item">${course.syllabus}</li>`;

        let rows = document.querySelectorAll(".course-detail-row");

        rows[0].querySelector(".detail-value").textContent = course.instructor;
        rows[1].querySelector(".detail-value").textContent = course.schedule;
        rows[2].querySelector(".detail-value").textContent = course.location;
        rows[3].querySelector(".detail-success").textContent = course.prerequisite;
        rows[4].querySelector(".detail-success").textContent =
            course.seats + " Seats Remaining";

        let button = document.getElementById("registerBtn");

        if (button) {

            if (course.seats === 0) {
                button.textContent = "Capacity Full";
                button.disabled = true;
            } else {
                button.textContent = "Register for " + course.id;

                button.onclick = function () {
                    registerCourse(course.id);
                };
            }
        }
    }

    if (window.location.pathname.includes("course-details.html")) {
        showCourseDetails();
    }

});
