
const express = require("express");
const path = require("path");
const displayEmployee = require("./employee");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static CSS and JavaScript
app.use(express.static(path.join(__dirname, "public"), {
    index: false
}));

// Common Website Layout
function createPage(title, content) {
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title} | Employee Hub</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>

        <nav class="navbar">
            <a href="/" class="logo">EMPLOYEE<span>HUB.</span></a>

            <div class="nav-links">
                <a href="/">Home</a>
                <a href="/about">About</a>
                <a href="/employees">Employees</a>
                <a href="/employee-details">Profile</a>
                <a href="/contact">Contact</a>
                <a href="/register" class="nav-button">Join Us</a>
            </div>
        </nav>

        <main class="page-content">
            ${content}
        </main>

        <footer class="footer">
            <div>
                <a href="/" class="logo">EMPLOYEE<span>HUB.</span></a>
                <p>Connecting people. Building possibilities.</p>
            </div>
            <div class="footer-bottom">
                <p>© 2026 ABC Technologies. All rights reserved.</p>
                <p>Designed for people who make a difference.</p>
            </div>
        </footer>

    </body>
    </html>
    `;
}

// HOME PAGE
app.get("/", (req, res) => {
    const content = `
        <section class="hero">
            <div class="hero-content">
                <span class="eyebrow">WELCOME TO ABC TECHNOLOGIES</span>
                <h1>Great People.<br><span>Greater Possibilities.</span></h1>
                <p>
                    Discover our people, explore our culture and
                    build a better future together.
                </p>
                <div class="hero-actions">
                    <a href="/employees" class="primary-btn">Explore Our Team ↗</a>
                    <a href="/about" class="secondary-btn">Discover More</a>
                </div>
            </div>

            <div class="hero-visual">
                <div class="visual-circle">
                    <div class="visual-center">EH.</div>
                    <span class="orbit orbit-one">✦</span>
                    <span class="orbit orbit-two">✧</span>
                    <span class="orbit orbit-three">✦</span>
                </div>
                <div class="floating-card">
                    <span class="live-dot"></span>
                    Building Tomorrow Together
                </div>
            </div>
        </section>

        <section class="stats-section">
            <div class="stat-card">
                <span>01</span>
                <h2>03</h2>
                <p>Team Members</p>
            </div>
            <div class="stat-card">
                <span>02</span>
                <h2>03</h2>
                <p>Departments</p>
            </div>
            <div class="stat-card">
                <span>03</span>
                <h2>100%</h2>
                <p>Team Commitment</p>
            </div>
        </section>

        <section class="welcome-section">
            <div>
                <span class="eyebrow">OUR CULTURE</span>
                <h2>People are our <span>greatest strength.</span></h2>
            </div>
            <p>
                We believe great work begins with great people.
                Our team brings creativity, knowledge and passion
                to every challenge.
            </p>
        </section>
    `;

    res.send(createPage("Home", content));
});

// ABOUT PAGE
app.get("/about", (req, res) => {
    const content = `
        <section class="inner-hero">
            <span class="eyebrow">GET TO KNOW US</span>
            <h1>More Than A Company.<br><span>A Community.</span></h1>
            <p>We bring people and technology together to create meaningful solutions.</p>
        </section>

        <section class="about-grid">
            <div class="about-card about-highlight">
                <span class="about-icon">✦</span>
                <h2>Our Mission</h2>
                <p>To empower people and build innovative digital solutions that make a positive difference.</p>
            </div>
            <div class="about-card">
                <span class="about-icon">◎</span>
                <h2>Our Vision</h2>
                <p>To create a collaborative workplace where ideas grow and people succeed together.</p>
            </div>
            <div class="about-card">
                <span class="about-icon">↗</span>
                <h2>Our Values</h2>
                <p>Creativity, teamwork, integrity, continuous learning and excellence.</p>
            </div>
        </section>
    `;

    res.send(createPage("About Us", content));
});

// EMPLOYEES PAGE
app.get("/employees", (req, res) => {
    const employees = [
        {
            name: "Rahul",
            id: "WB101",
            department: "Development",
            role: "Software Developer",
            icon: "💻",
            color: "teal"
        },
        {
            name: "Priya",
            id: "WB102",
            department: "Testing",
            role: "QA Engineer",
            icon: "🧪",
            color: "gold"
        },
        {
            name: "Ankit",
            id: "WB103",
            department: "Data Analytics",
            role: "Data Analyst",
            icon: "📊",
            color: "purple"
        }
    ];

    const cards = employees.map((employee, index) => `
        <article class="team-card ${employee.color}">
            <div class="team-card-top">
                <span class="team-index">0${index + 1}</span>
                <span class="team-symbol">${employee.icon}</span>
            </div>

            <div class="team-avatar">
                ${employee.name.charAt(0)}
            </div>

            <h2>${employee.name}</h2>
            <p class="team-role">${employee.role}</p>

            <div class="team-divider"></div>

            <div class="team-details">
                <div><span>EMPLOYEE ID</span><strong>${employee.id}</strong></div>
                <div><span>DEPARTMENT</span><strong>${employee.department}</strong></div>
            </div>

            <div class="active-status">
                <span></span> Active Member
            </div>
        </article>
    `).join("");

    const content = `
        <section class="inner-hero team-hero">
            <span class="eyebrow">THE PEOPLE BEHIND OUR SUCCESS</span>
            <h1>Meet Our <span>Team.</span></h1>
            <p>Different talents. Shared goals. One great team.</p>
        </section>

        <section class="team-stats">
            <div><h2>${employees.length}</h2><p>Total Members</p></div>
            <div><h2>03</h2><p>Departments</p></div>
            <div><h2>100%</h2><p>Team Active</p></div>
        </section>

        <section class="team-section">
            <div class="section-heading">
                <div>
                    <span class="eyebrow">OUR PEOPLE</span>
                    <h2>Meet the professionals</h2>
                </div>
                <span class="member-count">03 MEMBERS ↗</span>
            </div>
            <div class="team-grid">
                ${cards}
            </div>
        </section>
    `;

    res.send(createPage("Our Employees", content));
});

// TASK 1 & 2 - EMPLOYEE DETAILS
app.get("/employee-details", (req, res) => {
    const employee = displayEmployee();

    const content = `
        <section class="inner-hero">
            <span class="eyebrow">EMPLOYEE PROFILE</span>
            <h1>Employee <span>Information.</span></h1>
            <p>Personal details from our custom Node.js module.</p>
        </section>

        <section class="profile-panel">
            <div class="profile-avatar">${employee.name.charAt(0)}</div>
            <div>
                <span class="eyebrow">TEAM MEMBER</span>
                <h2>${employee.name}</h2>
                <p>Employee ID: ${employee.id}</p>
            </div>
            <div class="profile-details">
                <div><span>DEPARTMENT</span><strong>${employee.department}</strong></div>
                <div><span>COMPANY</span><strong>${employee.companyName}</strong></div>
            </div>
        </section>
    `;

    res.send(createPage("Employee Profile", content));
});

// CONTACT PAGE
app.get("/contact", (req, res) => {
    const content = `
        <section class="inner-hero">
            <span class="eyebrow">WE WOULD LOVE TO HEAR FROM YOU</span>
            <h1>Let's Start A <span>Conversation.</span></h1>
            <p>Have a question? Connect with the ABC Technologies team.</p>
        </section>

        <section class="contact-grid">
            <div class="contact-card">
                <span class="contact-icon">✉</span>
                <h3>Email Us</h3>
                <p>info@abctech.com</p>
            </div>
            <div class="contact-card">
                <span class="contact-icon">☎</span>
                <h3>Call Us</h3>
                <p>+91 98765 43210</p>
            </div>
            <div class="contact-card">
                <span class="contact-icon">⌖</span>
                <h3>Visit Us</h3>
                <p>Bengaluru, India</p>
            </div>
        </section>
    `;

    res.send(createPage("Contact Us", content));
});

// TASK 4 - REGISTRATION FORM PAGE
app.get("/register", (req, res) => {
    const content = `
        <section class="inner-hero">
            <span class="eyebrow">BECOME PART OF OUR TEAM</span>
            <h1>Employee <span>Registration.</span></h1>
            <p>Enter your details to register with ABC Technologies.</p>
        </section>

        <section class="registration-panel">
            <form id="registerForm">
                <label>Full Name</label>
                <input type="text" name="name" placeholder="Enter your name" required>

                <label>Email Address</label>
                <input type="email" name="email" placeholder="Enter your email" required>

                <label>Phone Number</label>
                <input type="tel" name="phone" placeholder="Enter your phone number" required>

                <label>Department</label>
                <select name="department" required>
                    <option value="">Select department</option>
                    <option>Development</option>
                    <option>Testing</option>
                    <option>Data Analytics</option>
                    <option>Design</option>
                </select>

                <button type="submit" class="primary-btn">Submit Registration ↗</button>
                <p id="formMessage"></p>
            </form>
        </section>

        <script>
            document.getElementById("registerForm").addEventListener("submit", async function(event) {
                event.preventDefault();

                const formData = new FormData(this);
                const employee = Object.fromEntries(formData.entries());
                const message = document.getElementById("formMessage");

                try {
                    const response = await fetch("/register", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(employee)
                    });

                    const result = await response.json();

                    message.textContent = result.message;
                    message.className = response.ok ? "success-message" : "error-message";

                    if (response.ok) this.reset();
                } catch (error) {
                    message.textContent = "Registration failed. Please try again.";
                    message.className = "error-message";
                }
            });
        </script>
    `;

    res.send(createPage("Register", content));
});

// TASK 3 - POST /employees
app.post("/employees", (req, res) => {
    res.status(201).json({
        message: "Employee details received successfully!",
        employee: req.body
    });
});

// TASK 4 - POST /register
app.post("/register", (req, res) => {
    const { name, email, phone, department } = req.body;

    if (!name || !email || !phone || !department) {
        return res.status(400).json({
            message: "Please provide all employee details."
        });
    }

    res.status(201).json({
        message: "Employee registered successfully!",
        employeeDetails: {
            name,
            email,
            phone,
            department
        }
    });
});

// Start Server
app.listen(PORT, () => {
    console.log("==================================");
    console.log("      EMPLOYEE HUB SERVER");
    console.log("==================================");
    console.log(`Website: http://localhost:${PORT}`);
    console.log("Server running successfully!");
});
