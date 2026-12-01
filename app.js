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

      // Admin Login
      if (loginId === "admin") {
        if (loginPass === "admin123") {
          localStorage.setItem(
            "wec_currentUser",
            JSON.stringify({
              role: "admin",
              id: "admin",
            }),
          );

          window.location.href = "admin-dashboard.html";
        } else {
          alert("Invalid Administrator password.");
        }

        return;
      }

      // Student Login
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
    { id: "CS202", name: "Data Structures", seats: 24, total: 30 },
    { id: "CE211", name: "Logic Design", seats: 28, total: 35 },
    { id: "AI301", name: "Artificial Intelligence", seats: 0, total: 30 },
    { id: "IS201", name: "Database Systems", seats: 15, total: 25 },
    { id: "MA205", name: "Multivariable Calculus", seats: 18, total: 30 },
    { id: "SE303", name: "Software Engineering", seats: 0, total: 30 }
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

    console.log(registeredCourses);
}

function showCourseDetails() {

    let params = new URLSearchParams(window.location.search);
    let id = params.get("id");

    let course = courses.find(c => c.id === id);

    if (!course) {
        document.querySelector(".course-title").textContent = "Course Not Found";
        return;
    }

    document.querySelector(".course-title").textContent = course.name;

    let registerBtn = document.querySelector(".btn-block");

    if (registerBtn) {

        if (course.seats === 0) {
            registerBtn.textContent = "Capacity Full";
            registerBtn.disabled = true;
        } else {
            registerBtn.textContent = "Register for " + course.id;

            registerBtn.onclick = function () {
                registerCourse(course.id);
            };
        }
    }

    let seatElement = document.querySelector(".detail-success");

    if (seatElement) {
        seatElement.textContent = course.seats + " Seats Remaining";
    }
}

if (window.location.pathname.includes("course-details.html")) {
    showCourseDetails();
}

});
