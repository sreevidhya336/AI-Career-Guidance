
// ======================================
// AI CAREER GUIDANCE CENTER
// COMPLETE SCRIPT.JS
// ======================================


// 1. PAGE NAVIGATION

function login() {
    window.location.href = "login.html";
}

function getStarted() {
    window.location.href = "register.html";
}


// 2. CAREER DATABASE

const careers = [
    {
        name: "Software Developer",
        description: "Develop software applications and programs.",
        skills: ["Java", "Python", "SQL", "OOP"],
        keywords: ["software", "java", "programming", "coding"]
    },
    {
        name: "Data Analyst",
        description: "Analyze data and generate business insights.",
        skills: ["Excel", "SQL", "Power BI", "Python"],
        keywords: ["data", "excel", "analytics", "power bi"]
    },
    {
        name: "AI / ML Engineer",
        description: "Develop AI and machine learning applications.",
        skills: ["Python", "Machine Learning", "TensorFlow"],
        keywords: ["ai", "ml", "machine learning"]
    },
    {
        name: "Cybersecurity Analyst",
        description: "Protect computer systems and networks.",
        skills: ["Networking", "Linux", "Security"],
        keywords: ["cybersecurity", "security", "network"]
    },
    {
        name: "Software Tester",
        description: "Test applications and identify software bugs.",
        skills: ["Manual Testing", "Java", "Selenium"],
        keywords: ["testing", "tester", "qa", "selenium"]
    },
    {
        name: "Frontend Developer",
        description: "Create attractive and responsive websites.",
        skills: ["HTML", "CSS", "JavaScript", "React"],
        keywords: ["frontend", "html", "css", "javascript"]
    },
    {
        name: "UI / UX Designer",
        description: "Design user-friendly applications.",
        skills: ["Figma", "UI Design", "UX Research"],
        keywords: ["ui", "ux", "design", "figma"]
    },
    {
        name: "Cloud Engineer",
        description: "Manage cloud infrastructure.",
        skills: ["AWS", "Azure", "Linux"],
        keywords: ["cloud", "aws", "azure"]
    },
    {
        name: "Database Administrator",
        description: "Manage and maintain databases.",
        skills: ["SQL", "MySQL", "Oracle"],
        keywords: ["database", "sql", "mysql", "oracle"]
    },
    {
        name: "IT Support Engineer",
        description: "Solve hardware and software problems.",
        skills: ["Networking", "Windows", "Troubleshooting"],
        keywords: ["support", "hardware", "troubleshooting"]
    },
    {
        name: "Java Developer",
        description: "Build applications using Java.",
        skills: ["Java", "Spring Boot", "MySQL"],
        keywords: ["java", "spring boot"]
    },
    {
        name: "Python Developer",
        description: "Develop applications using Python.",
        skills: ["Python", "Django", "Flask"],
        keywords: ["python", "django", "flask"]
    },
    {
        name: "Backend Developer",
        description: "Develop server-side applications and APIs.",
        skills: ["Java", "SQL", "Spring Boot"],
        keywords: ["backend", "api", "server"]
    },
    {
        name: "Full Stack Developer",
        description: "Develop frontend and backend applications.",
        skills: ["HTML", "CSS", "JavaScript", "Java", "MySQL"],
        keywords: ["full stack", "fullstack", "web development"]
    },
    {
        name: "Business Analyst",
        description: "Analyze business requirements and processes.",
        skills: ["Excel", "SQL", "Communication"],
        keywords: ["business analyst", "business"]
    },
    {
        name: "MIS Executive",
        description: "Prepare reports and manage business data.",
        skills: ["Excel", "Reporting", "SQL"],
        keywords: ["mis", "reporting"]
    }
];


// 3. CAREER SEARCH

function searchCareer() {
    const input = document.getElementById("careerSearch");

    if (!input) return;

    displayResults(
        input.value,
        "careerSearchResult",
        "careerSearch"
    );
}


// 4. AI CAREER FINDER

function findCareer() {
    const input = document.getElementById("careerInput");

    if (!input) return;

    displayResults(
        input.value,
        "careerResult",
        "careerInput"
    );
}


// 5. DISPLAY CAREER RESULTS

function displayResults(query, resultId, inputId) {

    const resultBox = document.getElementById(resultId);

    if (!resultBox) return;

    const search = query.trim().toLowerCase();

    if (!search) {
        resultBox.innerHTML =
            "<p>Please enter a career name or skill.</p>";
        return;
    }

    const results = careers.filter(career => {

        const nameMatch =
            career.name.toLowerCase().includes(search);

        const skillMatch =
            career.skills.some(skill =>
                skill.toLowerCase().includes(search)
            );

        const keywordMatch =
            career.keywords.some(keyword =>
                keyword.includes(search) ||
                search.includes(keyword)
            );

        return nameMatch || skillMatch || keywordMatch;
    });

    if (results.length === 0) {
        resultBox.innerHTML = `
            <div class="search-message">
                <h3>No Matching Career Found!</h3>
                <p>Try Java, Python, Excel, SQL or HTML.</p>
                <button onclick="clearSearch('${resultId}', '${inputId}')">
                    Clear Search
                </button>
            </div>
        `;
        return;
    }

    let output = `
        <h3>${results.length} Career Results Found</h3>
        <div class="search-results">
    `;

    results.forEach((career, index) => {

        const careerIndex = careers.indexOf(career);

        output += `
            <div class="search-result-card">
                <h3>${index + 1}. ${career.name}</h3>
                <p>${career.description}</p>
                <p>
                    <strong>Skills:</strong>
                    ${career.skills.join(", ")}
                </p>
                <button onclick="viewCareer(${careerIndex}, '${resultId}', '${inputId}')">
                    View Details
                </button>
            </div>
        `;
    });

    output += `
        </div>
        <button class="clear-search-btn"
            onclick="clearSearch('${resultId}', '${inputId}')">
            Clear Search
        </button>
    `;

    resultBox.innerHTML = output;
}


// 6. VIEW CAREER DETAILS

function viewCareer(index, resultId, inputId) {

    const career = careers[index];

    if (!career) return;

    const resultBox = document.getElementById(resultId);

    if (!resultBox) return;

    resultBox.innerHTML = `
        <div class="career-detail-result">
            <h2>${career.name}</h2>
            <p>${career.description}</p>

            <h3>Required Skills</h3>
            <ul>
                ${career.skills.map(skill =>
                    `<li>${skill}</li>`
                ).join("")}
            </ul>

            <button onclick="clearSearch('${resultId}', '${inputId}')">
                Back to Search
            </button>
        </div>
    `;

    resultBox.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// 7. CLEAR SEARCH

function clearSearch(resultId, inputId) {

    const resultBox = document.getElementById(resultId);
    const input = document.getElementById(inputId);

    if (input) {
        input.value = "";
        input.focus();
    }

    if (resultBox) {
        resultBox.innerHTML = "";
    }
}


// 8. ENTER KEY SEARCH

document.addEventListener("DOMContentLoaded", function () {

    const careerSearch = document.getElementById("careerSearch");
    const careerInput = document.getElementById("careerInput");

    if (careerSearch) {
        careerSearch.addEventListener("keydown", function(event) {
            if (event.key === "Enter") {
                searchCareer();
            }
        });
    }

    if (careerInput) {
        careerInput.addEventListener("keydown", function(event) {
            if (event.key === "Enter") {
                findCareer();
            }
        });
    }

});

// 9. STUDENT REGISTRATION

document.addEventListener("DOMContentLoaded", function () {

    const registerForm = document.getElementById("registerForm");
    if (!registerForm) return;

    registerForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const education = document.getElementById("education").value.trim();
        const skills = document.getElementById("skills").value.trim();
        const interest = document.getElementById("interest").value.trim();
        const resumeFile = document.getElementById("resume").files[0];

        if (!resumeFile || !resumeFile.name.toLowerCase().endsWith(".pdf")) {
            alert("Please upload a valid PDF resume.");
            return;
        }

        try {

            // Register student
            const response = await fetch("http://127.0.0.1:5000/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name, email, education, skills, interest
                })
            });

            const data = await response.json();

            // Existing email: Login page
            if (response.status === 409) {
                localStorage.setItem("pendingLoginEmail", email);
                window.location.href = "login.html";
                return;
            }

            if (!response.ok) {
                alert(data.error || "Registration failed");
                return;
            }

            // Upload resume
            const formData = new FormData();
            formData.append("email", email);
            formData.append("resume", resumeFile);

            const resumeResponse = await fetch(
                "http://127.0.0.1:5000/resume/upload",
                {
                    method: "POST",
                    body: formData
                }
            );

            const resumeData = await resumeResponse.json();

            if (!resumeResponse.ok) {
                alert(resumeData.error || "Resume upload failed");
                return;
            }

            // Save student details
            const student = {
                name: name,
                email: email,
                education: education,
                skills: skills,
                interest: interest,
                resumeName: resumeFile.name,
                resumeText: resumeData.resume_text || ""
            };

            localStorage.setItem(
                "currentStudent",
                JSON.stringify(student)
            );

            let students = JSON.parse(
                localStorage.getItem("students") || "[]"
            );

            students = students.filter(
                item => item.email &&
                item.email.toLowerCase() !== email
            );

            students.push(student);

            localStorage.setItem(
                "students",
                JSON.stringify(students)
            );

            // Direct Dashboard
            window.location.replace(
                "http://127.0.0.1:5500/frontend/dashboard.html"
            );

        } catch (error) {
            alert("Error: " + error.message);
        }

    });

});

// 10. STUDENT LOGOUT

function logout() {

    localStorage.removeItem("currentStudent");

    alert("Logged out successfully!");

    window.location.href = "index.html";
}


// 11. STUDENT LOGIN

document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");

    if (!loginForm) return;
const pendingEmail = localStorage.getItem("pendingLoginEmail");

if (pendingEmail) {
    document.getElementById("loginEmail").value = pendingEmail;
    localStorage.removeItem("pendingLoginEmail");
}
    loginForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail")
            .value.trim().toLowerCase();

        if (!email) {
            alert("Please enter your email.");
            return;
        }

        try {

            const response = await fetch(
                "http://127.0.0.1:5000/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ email: email })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.error || "Login failed.");
                return;
            }

            const serverStudent = data.student;

            // Preserve locally saved resume information when available
            const savedStudents =
                JSON.parse(localStorage.getItem("students")) || [];

            const savedStudent = savedStudents.find(
                item => item.email &&
                    item.email.toLowerCase() === email
            );

            const student = {
                ...(savedStudent || {}),
                ...serverStudent,
                resumeName: savedStudent?.resumeName || "",
                resumeText: savedStudent?.resumeText || ""
            };

            localStorage.setItem(
                "currentStudent",
                JSON.stringify(student)
            );

            const index = savedStudents.findIndex(
                item => item.email &&
                    item.email.toLowerCase() === email
            );

            if (index === -1) {
                savedStudents.push(student);
            } else {
                savedStudents[index] = student;
            }

            localStorage.setItem(
                "students",
                JSON.stringify(savedStudents)
            );

            alert("Login Successful!");

            window.location.href = "dashboard.html";

        } catch (error) {
            alert("Login connection failed: " + error.message);
        }

    });

});


// 12. HTML TEXT SAFETY

function escapeHTML(value) {

    return String(value || "").replace(/[&<>"']/g, function(character) {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];
    });
}


// 13. RESUME SKILL ANALYSIS

function analyzeStudentResume(student) {

    const resumeText = (student.resumeText || "").toLowerCase();
    const studentSkills = (student.skills || "")
        .toLowerCase()
        .split(/[,;]+/)
        .map(skill => skill.trim())
        .filter(Boolean);

    const combinedText = resumeText + " " + studentSkills.join(" ");

    const targetText = (student.interest || "").toLowerCase();

    let targetCareer = careers.find(career =>
        career.name.toLowerCase() === targetText
    );

    if (!targetCareer) {
        targetCareer = careers.find(career =>
            career.keywords.some(keyword =>
                targetText.includes(keyword)
            )
        );
    }

    if (!targetCareer) {
        targetCareer = careers.find(career =>
            career.name.toLowerCase().includes(targetText) ||
            targetText.includes(career.name.toLowerCase())
        );
    }

    if (!targetCareer) {
        targetCareer = careers.find(career =>
            career.name === "Software Developer"
        );
    }

    const requiredSkills = targetCareer.skills;

    const matchedSkills = requiredSkills.filter(skill =>
        combinedText.includes(skill.toLowerCase())
    );

    const missingSkills = requiredSkills.filter(skill =>
        !combinedText.includes(skill.toLowerCase())
    );

    const score = Math.round(
        (matchedSkills.length / requiredSkills.length) * 100
    );

    return {
        targetCareer,
        requiredSkills,
        matchedSkills,
        missingSkills,
        score,
        hasResumeText: resumeText.trim().length > 0
    };
}


// 14. DISPLAY RESUME ANALYSIS

function displayResumeAnalysis(student) {

    const resumeBox = document.getElementById("resumeDetails");

    if (!resumeBox) return;

    if (!student.resumeText || !student.resumeText.trim()) {

        resumeBox.innerHTML = `
            <p><strong>Resume:</strong>
            ${escapeHTML(student.resumeName || "Uploaded")}</p>

            <p>Resume text analysis is not available.</p>
            <p>Please upload a text-based PDF resume.</p>
        `;

        return;
    }

    const analysis = analyzeStudentResume(student);

    let matchedHTML = analysis.matchedSkills.length
        ? analysis.matchedSkills.map(skill =>
            `<li>${escapeHTML(skill)}</li>`
        ).join("")
        : "<li>No matching skills found.</li>";

    let missingHTML = analysis.missingSkills.length
        ? analysis.missingSkills.map(skill =>
            `<li>${escapeHTML(skill)}</li>`
        ).join("")
        : "<li>No missing skills found.</li>";

    let suggestions = [];

    if (analysis.missingSkills.length > 0) {
        suggestions.push(
            "Learn and practice the missing skills: " +
            analysis.missingSkills.join(", ") + "."
        );
    }

    if (!student.resumeText.toLowerCase().includes("project")) {
        suggestions.push(
            "Add your academic or personal projects to your resume."
        );
    }

    if (!student.resumeText.toLowerCase().includes("education")) {
        suggestions.push(
            "Make sure your education details are clearly mentioned."
        );
    }

    if (!student.resumeText.toLowerCase().includes("experience")) {
        suggestions.push(
            "Add internship, training or practical experience if available."
        );
    }

    if (suggestions.length === 0) {
        suggestions.push(
            "Keep updating your resume with new projects and skills."
        );
    }

    resumeBox.innerHTML = `
        <div class="resume-analysis">

            <p><strong>Uploaded Resume:</strong>
            ${escapeHTML(student.resumeName || "Resume uploaded")}</p>

            <h3>Resume Skill Match Score</h3>

            <h2>${analysis.score}%</h2>

            <p>
                Target Role:
                <strong>${escapeHTML(analysis.targetCareer.name)}</strong>
            </p>

            <h3>Skills Found in Your Resume</h3>
            <ul>${matchedHTML}</ul>

            <h3>Missing Skills to Improve</h3>
            <ul>${missingHTML}</ul>

            <h3>Resume Improvement Suggestions</h3>
            <ul>
                ${suggestions.map(item =>
                    `<li>${escapeHTML(item)}</li>`
                ).join("")}
            </ul>

            <p>
                <small>
                    This is a basic skill-match estimate based on the
                    selected career role, not a professional ATS score.
                </small>
            </p>

        </div>
    `;
}


// 15. JOB RECOMMENDATIONS

function displayCareerRecommendations(student) {

    const recommendationBox =
        document.getElementById("careerRecommendations");

    if (!recommendationBox) return;

    const studentSkills = (student.skills || "")
        .toLowerCase()
        .split(/[,;]+/)
        .map(skill => skill.trim())
        .filter(Boolean);

    const resumeText = (student.resumeText || "").toLowerCase();

    const combinedText =
        studentSkills.join(" ") + " " + resumeText;

    const interest = (student.interest || "").toLowerCase();

    const recommendations = careers.map(career => {

        let matchCount = 0;

        career.skills.forEach(skill => {
            if (combinedText.includes(skill.toLowerCase())) {
                matchCount++;
            }
        });

        const interestMatch =
            career.name.toLowerCase().includes(interest) ||
            interest.includes(career.name.toLowerCase()) ||
            career.keywords.some(keyword =>
                interest.includes(keyword)
            );

        const matchPercentage = Math.round(
            (matchCount / career.skills.length) * 100
        );

        return {
            ...career,
            matchCount,
            matchPercentage,
            interestMatch
        };

    });

    recommendations.sort((a, b) => {

        if (a.interestMatch !== b.interestMatch) {
            return b.interestMatch - a.interestMatch;
        }

        return b.matchPercentage - a.matchPercentage;
    });

    const topRecommendations = recommendations.slice(0, 3);

    recommendationBox.innerHTML = `
        <div class="recommended-jobs">

            ${topRecommendations.map((career, index) => {

                const missing = career.skills.filter(skill =>
                    !combinedText.includes(skill.toLowerCase())
                );

                return `
                    <div class="search-result-card">

                        <h3>${index + 1}. ${escapeHTML(career.name)}</h3>

                        <p>${escapeHTML(career.description)}</p>

                        <p>
                            <strong>Skill Match:</strong>
                            ${career.matchPercentage}%
                        </p>

                        <p>
                            <strong>Required Skills:</strong>
                            ${career.skills.map(escapeHTML).join(", ")}
                        </p>

                        <p>
                            <strong>Skills to Learn:</strong>
                            ${missing.length
                                ? missing.map(escapeHTML).join(", ")
                                : "Keep improving your existing skills."}
                        </p>

                    </div>
                `;
            }).join("")}

        </div>
    `;
}


// 16. STUDENT DASHBOARD

document.addEventListener("DOMContentLoaded", function () {

    const welcome = document.getElementById("welcomeMessage");
    const details = document.getElementById("studentDetails");

    // Run this code only on Dashboard page
    if (!welcome && !details) {
        return;
    }

    let student;

    try {
        student = JSON.parse(
            localStorage.getItem("currentStudent") || "null"
        );
    } catch (error) {
        student = null;
    }

 if (!student) {
    alert("Student details not found. Please register again.");
    window.location.href = "register.html";
    return;
}

    if (welcome) {
        welcome.textContent =
            "Welcome, " + (student.name || "Student") + "!";
    }

    if (details) {
        details.innerHTML = `
            <p><strong>Name:</strong>
            ${escapeHTML(student.name || "Not available")}</p>

            <p><strong>Email:</strong>
            ${escapeHTML(student.email || "Not available")}</p>

            <p><strong>Education:</strong>
            ${escapeHTML(student.education || "Not available")}</p>

            <p><strong>Skills:</strong>
            ${escapeHTML(student.skills || "Not available")}</p>

            <p><strong>Interest:</strong>
            ${escapeHTML(student.interest || "Not available")}</p>
        `;
    }

    displayResumeAnalysis(student);

    displayCareerRecommendations(student);

});
// EDIT STUDENT PROFILE
document.addEventListener("DOMContentLoaded", function () {

    const editBtn = document.getElementById("editProfileBtn");
    const editForm = document.getElementById("editProfileForm");
    const cancelBtn = document.getElementById("cancelEditBtn");

    if (!editBtn || !editForm) return;

    editBtn.addEventListener("click", function () {

        const student = JSON.parse(localStorage.getItem("currentStudent"));

        if (!student) {
            alert("Please login again.");
            return;
        }

        document.getElementById("editName").value = student.name || "";
        document.getElementById("editEmail").value = student.email || "";
        document.getElementById("editEducation").value = student.education || "";
        document.getElementById("editSkills").value = student.skills || "";
        document.getElementById("editInterest").value = student.interest || "";

        editForm.style.display = "block";
    });

    cancelBtn.addEventListener("click", function () {
        editForm.style.display = "none";
    });

    editForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const updatedStudent = {
            name: document.getElementById("editName").value.trim(),
            email: document.getElementById("editEmail").value.trim().toLowerCase(),
            education: document.getElementById("editEducation").value.trim(),
            skills: document.getElementById("editSkills").value.trim(),
            interest: document.getElementById("editInterest").value.trim()
        };

        try {
            const response = await fetch("http://127.0.0.1:5000/profile/update", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updatedStudent)
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.error || "Profile update failed.");
                return;
            }

            const oldStudent = JSON.parse(localStorage.getItem("currentStudent")) || {};
            const finalStudent = {
                ...oldStudent,
                ...data.student
            };

            localStorage.setItem("currentStudent", JSON.stringify(finalStudent));

            let students = JSON.parse(localStorage.getItem("students")) || [];
            students = students.map(student =>
                student.email.toLowerCase() === finalStudent.email
                    ? { ...student, ...finalStudent }
                    : student
            );
            localStorage.setItem("students", JSON.stringify(students));

            alert("Profile updated successfully!");

            editForm.style.display = "none";
            location.reload();

        } catch (error) {
            alert("Connection Error: " + error.message);
            console.error(error);
        }
    });
});