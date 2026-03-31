const students = {
  STU1001: {
    password: "pass123",
    name: "Ayesha Khan",
    program: "BS Computer Science - Semester 5",
    attendanceToday: "92%",
    todayClasses: [
      "08:30 - Data Structures",
      "10:00 - Database Systems",
      "13:00 - Software Engineering",
    ],
    weeklySchedule: {
      Monday: ["Data Structures", "Database Systems"],
      Tuesday: ["Operating Systems", "Linear Algebra"],
      Wednesday: ["Software Engineering", "Computer Networks"],
      Thursday: ["Artificial Intelligence", "Database Lab"],
      Friday: ["Web Development", "Project Meeting"],
    },
    marks: {
      assignments: "84 / 100",
      quiz: "18 / 20",
      midTerm: "41 / 50",
      finalTerm: "78 / 100",
    },
    feeVoucher: {
      status: "Unpaid",
      amount: "PKR 72,000 (Due: Apr 15)",
    },
    semesterGPA: "3.62",
    cgpa: "3.48",
  },
  STU1002: {
    password: "pass456",
    name: "Ali Raza",
    program: "BBA - Semester 3",
    attendanceToday: "88%",
    todayClasses: [
      "09:00 - Principles of Marketing",
      "11:00 - Business Communication",
      "14:00 - Financial Accounting",
    ],
    weeklySchedule: {
      Monday: ["Marketing", "Microeconomics"],
      Tuesday: ["Business Communication", "Business Math"],
      Wednesday: ["Accounting", "HR Management"],
      Thursday: ["Statistics", "Entrepreneurship"],
      Friday: ["Presentation Skills", "Case Study"],
    },
    marks: {
      assignments: "79 / 100",
      quiz: "16 / 20",
      midTerm: "37 / 50",
      finalTerm: "72 / 100",
    },
    feeVoucher: {
      status: "Paid",
      amount: "PKR 68,500 (Paid on Mar 22)",
    },
    semesterGPA: "3.39",
    cgpa: "3.31",
  },
};

const loginForm = document.getElementById("loginForm");
const loginCard = document.getElementById("loginCard");
const dashboard = document.getElementById("dashboard");
const errorMessage = document.getElementById("errorMessage");
const logoutBtn = document.getElementById("logoutBtn");

function renderDashboard(student) {
  document.getElementById("welcomeTitle").textContent = `Welcome, ${student.name}`;
  document.getElementById("studentProgram").textContent = student.program;
  document.getElementById("attendanceValue").textContent = student.attendanceToday;
  document.getElementById("feeVoucherStatus").textContent = student.feeVoucher.status;
  document.getElementById("feeVoucherAmount").textContent = student.feeVoucher.amount;
  document.getElementById("assignmentMarks").textContent = student.marks.assignments;
  document.getElementById("quizMarks").textContent = student.marks.quiz;
  document.getElementById("midMarks").textContent = student.marks.midTerm;
  document.getElementById("finalMarks").textContent = student.marks.finalTerm;
  document.getElementById("semesterGpa").textContent = student.semesterGPA;
  document.getElementById("cgpa").textContent = student.cgpa;

  const todayClasses = document.getElementById("todayClasses");
  todayClasses.innerHTML = "";
  student.todayClasses.forEach((course) => {
    const li = document.createElement("li");
    li.textContent = course;
    todayClasses.appendChild(li);
  });

  const weeklySchedule = document.getElementById("weeklySchedule");
  weeklySchedule.innerHTML = "";
  Object.entries(student.weeklySchedule).forEach(([day, courses]) => {
    const section = document.createElement("section");
    const dayHeading = document.createElement("h4");
    dayHeading.textContent = day;
    section.appendChild(dayHeading);

    const ul = document.createElement("ul");
    ul.className = "list";
    courses.forEach((course) => {
      const li = document.createElement("li");
      li.textContent = course;
      ul.appendChild(li);
    });

    section.appendChild(ul);
    weeklySchedule.appendChild(section);
  });
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.getElementById("username").value.trim().toUpperCase();
  const password = document.getElementById("password").value;
  const student = students[username];

  if (!student || student.password !== password) {
    errorMessage.textContent = "Invalid Student ID or password.";
    return;
  }

  errorMessage.textContent = "";
  renderDashboard(student);
  loginCard.classList.add("hidden");
  dashboard.classList.remove("hidden");
});

logoutBtn.addEventListener("click", () => {
  loginForm.reset();
  dashboard.classList.add("hidden");
  loginCard.classList.remove("hidden");
});
