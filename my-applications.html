
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>My Applications</title>

    <link rel="stylesheet" href="style.css">
</head>

<body>

    <header>
        <h2>JobPortal</h2>

        <nav>
            <a href="index.html">Home</a>
            <a href="my-applications.html">My Applications</a>
            <a href="login.html">Login</a>
        </nav>
    </header>

    <section class="applications">

        <h1>My Applications</h1>

        <div id="applicationList"></div>

    </section>

    <script>

        const container = document.getElementById("applicationList");

        // Get applications from localStorage
        let applications = [];

        try {
            const savedApplications =
                JSON.parse(localStorage.getItem("applications"));

            if (Array.isArray(savedApplications)) {
                applications = savedApplications;
            } else {
                applications = [];
            }

            // Support older saved application data
            if (applications.length === 0) {
                const oldApplication =
                    JSON.parse(localStorage.getItem("application"));

                if (oldApplication) {
                    applications.push(oldApplication);
                }
            }

        } catch (error) {
            applications = [];
        }

        // Show message if no applications
        if (applications.length === 0) {

            const message = document.createElement("p");
            message.textContent =
                "You have not applied for any job yet.";

            container.appendChild(message);

        }

        // Display all applications
        else {

            applications.forEach(function(application, index) {

                const card = document.createElement("div");
                card.className = "job-card";

                function addText(label, value) {

                    const paragraph = document.createElement("p");

                    const strong = document.createElement("strong");
                    strong.textContent = label + ": ";

                    paragraph.appendChild(strong);
                    paragraph.appendChild(
                        document.createTextNode(value || "Not provided")
                    );

                    card.appendChild(paragraph);
                }

                const heading = document.createElement("h2");
                heading.textContent = "Application " + (index + 1);
                card.appendChild(heading);

                const jobTitle = document.createElement("h3");
                jobTitle.textContent = application.job || "Internship";
                card.appendChild(jobTitle);

                addText("Name", application.name);
                addText("Email", application.email);
                addText("Phone", application.phone);
                addText("Education", application.education);
                addText("Resume", application.resume);
                addText("Status", application.status);
                addText("Application Date", application.date);

                container.appendChild(card);

            });

        }

    </script>

</body>

</html>
