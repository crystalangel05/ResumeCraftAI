const resumeData = JSON.parse(localStorage.getItem("resumeData"));

console.log(resumeData);

// all elements to be updated on page
const fullName = document.getElementById("fullName");
const professionalTitle = document.getElementById("professionalTitle");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const linkedin = document.getElementById("linkedin");
const github = document.getElementById("github");
const portfolio = document.getElementById("portfolio");
const summary = document.getElementById("summary");
const technicalSkillsSection = document.getElementById("technicalSkillsSection");
const languagesSection = document.getElementById("languagesSection");
const certificationsSection = document.getElementById("certificationsSection");
const educationSection = document.getElementById("educationSection");
const experienceSection = document.getElementById("experienceSection");

const projectsSection = document.getElementById("projectsSection");
const profileImageDisplay = document.getElementById("profileImageDisplay");

// display image 
if (resumeData.personalInfo.profileImage) {

    profileImageDisplay.src = resumeData.personalInfo.profileImage;

}

// display personal info
fullName.textContent =
    `${resumeData.personalInfo.firstName} ${resumeData.personalInfo.lastName}`;
   
 professionalTitle.textContent = resumeData.personalInfo.professionalTitle;

email.textContent = resumeData.personalInfo.email;

phone.textContent = resumeData.personalInfo.phone;

// display links under projects
linkedin.textContent = resumeData.projects[0].linkedin;
github.textContent = resumeData.projects[0].github;
portfolio.textContent = resumeData.projects[0].portfolio;
summary.textContent = resumeData.projects[0].additionalInfo;

// dsisplay education 
resumeData.education.forEach(function (education) {

    const educationCard = document.createElement("div");
    educationCard.classList.add("resume-card");

    educationCard.innerHTML = `
        <h3>${education.qualification}</h3>
        <p><strong>Institution:</strong> ${education.institution}</p>
        <p><strong>Field:</strong> ${education.field}</p>
        <p><strong>Duration:</strong> ${education.startDate} - ${education.endDate}</p>
        <p><strong>GPA:</strong> ${education.gpa}</p>
        <p>${education.description}</p>
    `;

    educationSection.appendChild(educationCard);

});

// display work experience
resumeData.experience.forEach(function (experience) {

    const experienceCard = document.createElement("div");
    experienceCard.classList.add("resume-card");

    experienceCard.innerHTML = `
        <h3>${experience.jobTitle}</h3>
        <p><strong>Company:</strong> ${experience.companyName}</p>
        <p><strong>Location:</strong> ${experience.location}</p>
        <p><strong>Duration:</strong> ${experience.workStartDate} - ${experience.workEndDate}</p>
        <p>${experience.jobDescription}</p>
    `;

    experienceSection.appendChild(experienceCard);

});

// skills
resumeData.skills.forEach(function(skill){

    // Technical Skills
    skill.technicalSkills.forEach(function(technical){

        const pill = document.createElement("span");

        pill.classList.add("skill-pill");

        pill.textContent = technical.trim();

        technicalSkillsSection.appendChild(pill);

    });

    // Languages
    skill.languages.forEach(function(language){

        const pill = document.createElement("span");

        pill.classList.add("skill-pill");

        pill.textContent = language.trim();

        languagesSection.appendChild(pill);

    });

    // Certifications
    skill.certifications.forEach(function(certification){

        const pill = document.createElement("span");

        pill.classList.add("skill-pill");

        pill.textContent = certification.trim();

        certificationsSection.appendChild(pill);

    });

});

// projects
resumeData.projects.forEach(function (project) {

    const projectCard = document.createElement("div");
    projectCard.classList.add("resume-card");

    projectCard.innerHTML = `
        <h3>${project.projectName}</h3>
        <p>${project.projectDescription}</p>

        <p><strong>GitHub:</strong> ${project.github}</p>
        <p><strong>LinkedIn:</strong> ${project.linkedin}</p>
        <p><strong>Portfolio:</strong> ${project.portfolio}</p>
    `;

    projectsSection.appendChild(projectCard);

});

const downloadBtn = document.getElementById("downloadBtn");
const resume = document.querySelector(".resume-container");

downloadBtn.addEventListener("click", function () {

    const options = {

        margin:0.5,

        filename:`${resumeData.personalInfo.firstName}-${resumeData.personalInfo.lastName}-Resume.pdf`,

        image:{ type:"jpeg", quality:1 },

        html2canvas:{ scale:2 },

        jsPDF:{ unit:"in", format:"letter", orientation:"portrait" }

    };

    html2pdf().set(options).from(resume).save();

});

