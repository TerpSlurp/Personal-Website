/*
Author: Noah Karkanen
Date: 5/01/26
Purpose: Dynamic Portfolio website using DOM manipulation, arrays, objects, loops, and validation
*/

// ------------------------------- Home data -----------------------
const homeData = {
    name: "Noah Karkanen",
    about: "CIS Student interested in Cybersecurity and development.",
    hobbies: ["Gaming", "Coding", "3d Printing"],
    blogs: ["Coding Journey", "Why I love computers"],
    gallery: [
        "possibleimage1.jpg",
    ]
};

// COurses
const courses = [
    { name: "Computer Science I", learned: ["Variables", "Loops", "Methods"] },
    { name: "Computer Science II", learned: ["OOP", "Inheritance", "Interfaces"] },
    { name: "Web Development", learned: ["HTML", "CSS", "JS"] },
    { name: "Into to Cybersecurity", learned: ["Encryption", "Threats"] },
    { name: "Databases", learned: ["SQL", "Queries"] },
    { name: "Information Systems", learned: ["Excel", "MS Office"] },
    { name: "Operating Systems", learned: ["Processes", "Memory"] },
];

// ---------------------- PROJECTS ---------------------------
const projects = [
    {
        title: "Password Manager",
        desc: "Secure app to store credentials",
        tech: "Java, Swing",
        github: "https://github.com/TerpSlurp/Password-Manager-App",
        logo: "passwordmanagerlogo.png"
    },
    {
        title: "Portfolio Website",
        desc: "Dynamic JS portfolio",
        tech: "HTML, CSS, JS",
        github: "https://github.com/TerpSlurp/Personal-Website.git",
        logo: "PersonalWebsitelogo.png"
    }
];

//contact info
const contact = {
    email: "noahhk2000@gmail.com",
    github: "https://github.com/dashboard"
}

//navigation
function showSection(section) {
    if (section === "home") {
        loadHome();
    } else if (section === "courses") {
        loadCourses();
    } else if (section === "projects") {
        loadProjects();
    } else if (section === "contact") {
        loadContact();
    }
}

// ------------------- LOAD HOME ------------------
function loadHome() {
    let content = `
        <h1>${homeData.name}</h1>
        <p>${homeData.about}</p>

        <h3>Hobbies</h3>
        <ul>
            ${homeData.hobbies.map(h => `<li>${h}</li>`).join("")}
        </ul>

        <h3>Blogs</h3>
        <ul>
            ${homeData.blogs.map(b => `<li>${b}</li>`).join("")}
        </ul>

        <h3>Gallery</h3>
        ${homeData.gallery.map(img => `<img src="${img}" alt="gallery image">`).join("")}
    `;

    document.getElementById("content").innerHTML = content;
}

//Load courses
function loadCourses() {
    let content = "<h1>Courses</h1>";

    courses.forEach(course => {
        content += `
            <div class="card">
                <h3>${course.name}</h3>
                <ul>
                    ${course.learned.map(l => `<li>${l}</li>`).join("")}
                </ul>
            </div>
        `;
    });

    document.getElementById("content").innerHTML = content;
}

// -------------------- LOAD PROJECTS --------------------
function loadProjects() {
    let content = "<h1>Projects</h1>";

    projects.forEach(project => {
        content += `
            <div class="card">
                <img src="${project.logo}" alt="project logo">
                <h3>${project.title}</h3>
                <p>${project.desc}</p>
                <p><strong>Tech:</strong> ${project.tech}</p>
                <a href="${project.github}" target="_blank">GitHub</a>
            </div>
        `;
    });

    document.getElementById("content").innerHTML = content;
}

// -------------------- LOAD CONTACT --------------------
function loadContact() {
    let content = `
        <h1>Contact</h1>
        <p>Email: ${contact.email}</p>
        <p><a href="${contact.github}" target="_blank">GitHub</a></p>
        

        <h3>Contact Form</h3>
        <form onsubmit="return validateForm()">
            <input type="text" id="name" placeholder="Name"><br><br>
            <input type="number" id="age" placeholder="Age"><br><br>
            <input type="text" id="address" placeholder="Address"><br><br>
            <button type="submit">Submit</button>
        </form>
    `;

    document.getElementById("content").innerHTML = content;
}

// -------------------- FORM VALIDATION --------------------
function validateForm() {
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;

    if (name === "" || age === "") {
        alert("Please fill all required fields");
        return false;
    }
    else if (age < 0) {
        alert("Age must be valid");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}

// -------------------- INITIAL LOAD --------------------
loadHome();