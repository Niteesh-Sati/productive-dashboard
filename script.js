// 🗓️ Date Display
document.getElementById("date").textContent = new Date().toDateString();

// 📝 To-Do List
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((t, i) => {
    const li = document.createElement("li");
    li.textContent = t.text;
    if (t.done) li.classList.add("done");
    li.addEventListener("click", () => toggleTask(i));
    const del = document.createElement("button");
    del.textContent = "❌";
    del.addEventListener("click", () => deleteTask(i));
    li.appendChild(del);
    taskList.appendChild(li);
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  if (taskInput.value.trim() === "") return;
  tasks.push({ text: taskInput.value, done: false });
  taskInput.value = "";
  renderTasks();
}
function toggleTask(i) { tasks[i].done = !tasks[i].done; renderTasks(); }
function deleteTask(i) { tasks.splice(i, 1); renderTasks(); }

addTaskBtn.addEventListener("click", addTask);
renderTasks();

// 🎯 Goals Tracker
const goalInput = document.getElementById("goalInput");
const addGoalBtn = document.getElementById("addGoalBtn");
const goalList = document.getElementById("goalList");
let goals = JSON.parse(localStorage.getItem("goals")) || [];

function renderGoals() {
  goalList.innerHTML = "";
  goals.forEach((g, i) => {
    const li = document.createElement("li");
    li.textContent = g.text;
    if (g.done) li.classList.add("done");
    li.addEventListener("click", () => toggleGoal(i));
    const del = document.createElement("button");
    del.textContent = "❌";
    del.addEventListener("click", () => deleteGoal(i));
    li.appendChild(del);
    goalList.appendChild(li);
  });
  localStorage.setItem("goals", JSON.stringify(goals));
}

function addGoal() {
  if (goalInput.value.trim() === "") return;
  goals.push({ text: goalInput.value, done: false });
  goalInput.value = "";
  renderGoals();
}
function toggleGoal(i) { goals[i].done = !goals[i].done; renderGoals(); }
function deleteGoal(i) { goals.splice(i, 1); renderGoals(); }

addGoalBtn.addEventListener("click", addGoal);
renderGoals();

// ⏰ Pomodoro Timer
let time = 25 * 60;
let timer;
const timerDisplay = document.getElementById("timerDisplay");
const startBtn = document.getElementById("startTimer");
const resetBtn = document.getElementById("resetTimer");

function updateTimer() {
  const min = Math.floor(time / 60);
  const sec = time % 60;
  timerDisplay.textContent = `${min}:${sec.toString().padStart(2, "0")}`;
}
startBtn.addEventListener("click", () => {
  if (timer) return;
  timer = setInterval(() => {
    if (time > 0) {
      time--;
      updateTimer();
    } else {
      clearInterval(timer);
      timer = null;
      alert("Time’s up! Take a break 🎉");
    }
  }, 1000);
});
resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
  time = 25 * 60;
  updateTimer();
});
updateTimer();

// 🧠 Notes Section
const notesArea = document.getElementById("notesArea");
notesArea.value = localStorage.getItem("notes") || "";
notesArea.addEventListener("input", () => {
  localStorage.setItem("notes", notesArea.value);
});

// 💪 Habit Tracker
const habitChecks = document.querySelectorAll(".habit-check");
habitChecks.forEach(c => {
  const habit = c.dataset.habit;
  c.checked = JSON.parse(localStorage.getItem(habit)) || false;
  c.addEventListener("change", () => {
    localStorage.setItem(habit, c.checked);
  });
});

// 📊 GPA Calculator
const addGradeBtn = document.getElementById("addGradeBtn");
const gradeList = document.getElementById("gradeList");
const gpaResult = document.getElementById("gpaResult");
let grades = JSON.parse(localStorage.getItem("grades")) || [];

function renderGrades() {
  gradeList.innerHTML = "";
  grades.forEach((g, i) => {
    const li = document.createElement("li");
    li.textContent = `${g.course}: ${g.score}`;
    const del = document.createElement("button");
    del.textContent = "❌";
    del.addEventListener("click", () => deleteGrade(i));
    li.appendChild(del);
    gradeList.appendChild(li);
  });
  calculateGPA();
  localStorage.setItem("grades", JSON.stringify(grades));
}

function deleteGrade(i) {
  grades.splice(i, 1);
  renderGrades();
}

function calculateGPA() {
  if (grades.length === 0) return (gpaResult.textContent = "0.00");
  const avg = grades.reduce((sum, g) => sum + g.score, 0) / grades.length;
  const gpa = (avg / 20).toFixed(2); // Scale 100 -> 5.0 system
  gpaResult.textContent = gpa;
}


// 🌙 Dark Mode Toggle
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
  themeToggle.textContent = "☀️ Light Mode";
}

// Toggle theme
themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  const isDark = body.classList.contains("dark");
  themeToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});




addGradeBtn.addEventListener("click", () => {
  const course = document.querySelector(".courseName").value.trim();
  const score = parseFloat(document.querySelector(".gradeInput").value);
  if (!course || isNaN(score)) return;
  grades.push({ course, score });
  document.querySelector(".courseName").value = "";
  document.querySelector(".gradeInput").value = "";
  renderGrades();
});
renderGrades();




// 🧭 Sidebar Navigation Logic
const navItems = document.querySelectorAll(".nav-item");
const sections = document.querySelectorAll("main section");

navItems.forEach(item => {
  item.addEventListener("click", () => {
    const target = item.dataset.section;

    // Highlight active item
    navItems.forEach(i => i.classList.remove("active"));
    item.classList.add("active");

    // Show correct section
    sections.forEach(sec => {
      sec.classList.remove("active-section");
      if (sec.id === target) sec.classList.add("active-section");
    });

    // Smooth scroll to top of main content
    document.querySelector(".main-content").scrollTo({ top: 0, behavior: "smooth" });
  });
});



// 📊 Chart.js Analytics
const ctxStudy = document.getElementById('studyChart').getContext('2d');
const ctxGPA = document.getElementById('gpaChart').getContext('2d');

// Simulated weekly study hours data
let studyData = JSON.parse(localStorage.getItem("studyData")) || [2, 4, 3, 5, 6, 4, 7];

// GPA data points (updates when GPA changes)
let gpaHistory = JSON.parse(localStorage.getItem("gpaHistory")) || [3.0, 3.2, 3.4, 3.8];
let gpaLabels = JSON.parse(localStorage.getItem("gpaLabels")) || ["Sem 1", "Sem 2", "Sem 3", "Sem 4"];

// Create Study Hours Chart
const studyChart = new Chart(ctxStudy, {
  type: 'bar',
  data: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [{
      label: "Hours Studied",
      data: studyData,
      backgroundColor: "#4a90e2",
      borderRadius: 6
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { color: "#666" }
      },
      x: {
        ticks: { color: "#666" }
      }
    }
  }
});

// Create GPA Trend Chart
const gpaChart = new Chart(ctxGPA, {
  type: 'line',
  data: {
    labels: gpaLabels,
    datasets: [{
      label: "GPA Over Time",
      data: gpaHistory,
      borderColor: "#4a90e2",
      backgroundColor: "rgba(74,144,226,0.3)",
      fill: true,
      tension: 0.4,
      pointRadius: 5
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, ticks: { color: "#666" } },
      x: { ticks: { color: "#666" } }
    }
  }
});

// 🧮 Update GPA chart dynamically when GPA changes
function updateGPAChart(newGPA) {
  const semester = `Sem ${gpaChart.data.labels.length + 1}`;
  gpaChart.data.labels.push(semester);
  gpaChart.data.datasets[0].data.push(parseFloat(newGPA));
  gpaChart.update();
  localStorage.setItem("gpaHistory", JSON.stringify(gpaChart.data.datasets[0].data));
  localStorage.setItem("gpaLabels", JSON.stringify(gpaChart.data.labels));
}

// Modify calculateGPA function to call chart update
function calculateGPA() {
  if (grades.length === 0) return (gpaResult.textContent = "0.00");
  const avg = grades.reduce((sum, g) => sum + g.score, 0) / grades.length;
  const gpa = (avg / 20).toFixed(2);
  gpaResult.textContent = gpa;
  updateGPAChart(gpa);
  localStorage.setItem("grades", JSON.stringify(grades));
}

// 🌓 Update Chart Colors for Dark Mode
function updateChartTheme(isDark) {
  const textColor = isDark ? "#ddd" : "#666";
  studyChart.options.scales.x.ticks.color = textColor;
  studyChart.options.scales.y.ticks.color = textColor;
  gpaChart.options.scales.x.ticks.color = textColor;
  gpaChart.options.scales.y.ticks.color = textColor;
  studyChart.update();
  gpaChart.update();
}

// Watch for theme changes
const observer = new MutationObserver(() => {
  const dark = document.body.classList.contains("dark");
  updateChartTheme(dark);
});
observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });

