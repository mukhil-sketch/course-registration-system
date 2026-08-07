const API_BASE_URL = "http://localhost:8080";

// Handle Tab Switching
function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

    document.getElementById(tabId).classList.add('active');
    
    // Highlight correct button
    const activeBtn = Array.from(document.querySelectorAll('.nav-btn')).find(
        btn => btn.getAttribute('onclick').includes(tabId)
    );
    if (activeBtn) activeBtn.classList.add('active');

    // Load data dynamically
    if (tabId === 'courses') showCourses();
    if (tabId === 'students') showEnrolledStudents();
}

// Fetch and Display Courses
function showCourses() {
    fetch(`${API_BASE_URL}/courses`)
        .then(response => response.json())
        .then(courses => {
            const dataTable = document.getElementById("coursetable");
            dataTable.innerHTML = "";
            if (courses.length === 0) {
                dataTable.innerHTML = `<tr><td colspan="4" class="empty-state">No courses available.</td></tr>`;
                return;
            }
            courses.forEach(course => {
                const row = `
                    <tr>
                        <td><strong>${course.courseId}</strong></td>
                        <td>${course.courseName}</td>
                        <td>${course.durationInWeeks} weeks</td>
                        <td>${course.trainer}</td>
                    </tr>`;
                dataTable.innerHTML += row;
            });
        })
        .catch(err => console.error("Error fetching courses:", err));
}

// Fetch and Display Enrolled Students
function showEnrolledStudents() {
    fetch(`${API_BASE_URL}/courses/enrolled`)
        .then(response => response.json())
        .then(registrations => {
            const dataTable = document.getElementById("studenttable");
            dataTable.innerHTML = "";
            if (registrations.length === 0) {
                dataTable.innerHTML = `<tr><td colspan="4" class="empty-state">No students enrolled yet.</td></tr>`;
                return;
            }
            registrations.forEach(reg => {
                const row = `
                    <tr>
                        <td><strong>${reg.rollNo}</strong></td>
                        <td>${reg.name}</td>
                        <td>${reg.emailId}</td>
                        <td>${reg.courseName}</td>
                    </tr>`;
                dataTable.innerHTML += row;
            });
        })
        .catch(err => console.error("Error fetching enrolled students:", err));
}

// Handle Form Submissions Asynchronously
document.addEventListener("DOMContentLoaded", () => {
    // Initial fetch
    showCourses();

    // Add Course Form Event
    document.getElementById("addCourseForm").addEventListener("submit", function(e) {
        e.preventDefault();
        const formData = new FormData(this);
        const data = Object.fromEntries(formData.entries());

        fetch(`${API_BASE_URL}/courses/add`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        })
        .then(res => {
            if (res.ok) {
                alert("Course added successfully!");
                this.reset();
                switchTab('courses');
            } else {
                alert("Failed to add course.");
            }
        })
        .catch(err => console.error("Error adding course:", err));
    });

    // Register Student Form Event
    document.getElementById("registerForm").addEventListener("submit", function(e) {
        e.preventDefault();
        const formData = new FormData(this);
        const data = Object.fromEntries(formData.entries());

        fetch(`${API_BASE_URL}/courses/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        })
        .then(res => {
            if (res.ok) {
                alert("Student registered successfully!");
                this.reset();
                switchTab('students');
            } else {
                alert("Failed to register student.");
            }
        })
        .catch(err => console.error("Error registering student:", err));
    });
});