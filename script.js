
alert("JavaScript is working!");


// ===============================
// SEARCH JOBS
// ===============================

const searchButton = document.querySelector(".search-box button");

if (searchButton) {

    searchButton.addEventListener("click", function () {

        const inputs = document.querySelectorAll(".search-box input");

        const jobInput = inputs[0].value.toLowerCase().trim();
        const locationInput = inputs[1].value.toLowerCase().trim();

        const jobs = document.querySelectorAll(".job-card");

        jobs.forEach(function (job) {

            const jobText = job.innerText.toLowerCase();

            if (
                jobText.includes(jobInput) &&
                jobText.includes(locationInput)
            ) {
                job.style.display = "block";
            } else {
                job.style.display = "none";
            }

        });

    });

}


// ===============================
// VIEW JOB DETAILS
// ===============================

function viewJob(title, company, location, description, skills) {

    document.getElementById("detailTitle").innerText = title;
    document.getElementById("detailCompany").innerText = company;
    document.getElementById("detailLocation").innerText = location;
    document.getElementById("detailDescription").innerText = description;
    document.getElementById("detailSkills").innerText = skills;

    document.getElementById("jobDetails").style.display = "block";

    document.getElementById("jobDetails").scrollIntoView({
        behavior: "smooth"
    });

}


// ===============================
// CLOSE JOB DETAILS
// ===============================

function closeDetails() {

    document.getElementById("jobDetails").style.display = "none";

}


// ===============================
// APPLY FOR JOB
// ===============================

function applyJob(title) {

    const loggedIn = localStorage.getItem("loggedIn");

    if (loggedIn !== "true") {

        alert("Please login first to apply for this job.");

        window.location.href = "login.html";

        return;
    }

    localStorage.setItem("selectedJob", title);

    const form = document.getElementById("applyForm");

    form.style.display = "block";

    form.scrollIntoView({
        behavior: "smooth"
    });

}


// ===============================
// SUBMIT APPLICATION
// ===============================

function submitApplication() {

    const name = document.getElementById("appName").value.trim();
    const email = document.getElementById("appEmail").value.trim();
    const phone = document.getElementById("appPhone").value.trim();
    const education = document.getElementById("appEducation").value.trim();

    const resumeInput = document.getElementById("appResume");
    const resume = resumeInput ? resumeInput.files[0] : null;

    if (!name || !email || !phone || !education) {

        alert("Please fill all the details.");

        return;
    }

    const job = localStorage.getItem("selectedJob");

    const application = {

        name: name,
        email: email,
        phone: phone,
        education: education,

        resume: resume
            ? resume.name
            : "No resume uploaded",

        job: job || "Internship",

        status: "Application Submitted",

        date: new Date().toLocaleDateString()

    };


    // GET EXISTING APPLICATIONS

    let applications = [];

    try {

        applications =
            JSON.parse(localStorage.getItem("applications")) || [];

        if (!Array.isArray(applications)) {
            applications = [];
        }

    } catch (error) {

        applications = [];

    }


    // ADD NEW APPLICATION

    applications.push(application);


    // SAVE ALL APPLICATIONS

    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );


    // SAVE LATEST APPLICATION

    localStorage.setItem(
        "application",
        JSON.stringify(application)
    );


    alert("Application submitted successfully!");


    // CLEAR FORM

    document.getElementById("appName").value = "";
    document.getElementById("appEmail").value = "";
    document.getElementById("appPhone").value = "";
    document.getElementById("appEducation").value = "";

    if (resumeInput) {
        resumeInput.value = "";
    }

}
