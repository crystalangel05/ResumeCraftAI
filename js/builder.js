
let API_KEY = localStorage.getItem("groqApiKey");

let currentStep = 1;

const steps = document.querySelectorAll(".form-container");

function showStep (stepNumber) {
  steps.forEach(function(step){
    step.classList.remove("active");
  });
  steps[stepNumber - 1].classList.add("active");
}

// image code

const profileImage = document.getElementById("profileImage");

let profileImageData = "";

const photoPreview = document.getElementById("photoPreview");
const uploadIcon = document.getElementById("uploadIcon");
const uploadText = document.getElementById("uploadText");



profileImage.addEventListener("change", function () {


    const file = profileImage.files[0];

    if (file) {

        const reader = new FileReader();

        reader.onload = function () {

    profileImageData = reader.result;
    photoMessage.textContent = "✅ Photo uploaded successfully!";

};

        reader.readAsDataURL(file);

    }

});


const nextButtons = document.querySelectorAll(".next-btn");
nextButtons.forEach(function(button) {
button.addEventListener("click", function() {
  if (currentStep === 1) 
    // step 1 valibation 
  {
if (firstName.value.trim() === "" || lastName.value.trim() === "" || email.value.trim() === "" ||
 phone.value.trim() === "") {
step1Error.textContent="Please fill in all required fields.";
return;
}
step1Error.textContent = "";

resumeData.personalInfo = {
    firstName: firstName.value.trim(),
    lastName: lastName.value.trim(),
    professionalTitle: professionalTitle.value.trim(),
    email: email.value.trim(),
    phone: phone.value.trim(),
    profileImage: profileImageData
};
console.log(resumeData);
  }

// step 2 validation
if (currentStep === 2) {

if (
    institution.value.trim() === "" ||
    qualification.value.trim() === "" ||
    startDate.value === ""
) {

step2Error.textContent = "Please fill in all required fields.";
        return;
}
if (!currentlyStudying.checked && endDate.value === "") {

        step2Error.textContent = "Please enter your end date or check 'I currently study here'.";
        return;

    }

    step2Error.textContent = "";
    resumeData.education.push({
    institution: institution.value.trim(),
    qualification: qualification.value.trim(),
    field: field.value.trim(),
    startDate: startDate.value,
    endDate: currentlyStudying.checked ? "Present" : endDate.value,
    currentlyStudying: currentlyStudying.checked,
    gpa: gpa.value.trim(),
    description: description.value.trim()
});
console.log(resumeData);
}
 
// step3 validation 
if (currentStep === 3) {

if (
    jobTitle.value.trim() === "" ||
    companyName.value.trim() === "" ||
    workStartDate.value === ""
) {

step3Error.textContent = "Please fill in all required fields.";
        return;
}
if (!currentlyWorking.checked && workEndDate.value === "") {

        step3Error.textContent = "Please enter your end date or check 'I currently work here'.";
        return;

    }

    step3Error.textContent = "";
    resumeData.experience.push({
    jobTitle: jobTitle.value.trim(),
    companyName: companyName.value.trim(),
    location: workLocation.value.trim(),
    workStartDate: workStartDate.value,
    workEndDate: currentlyWorking.checked ? "Present" : workEndDate.value,
    currentlyWorking: currentlyWorking.checked,
    jobDescription: jobDescription.value.trim()
});
console.log(resumeData);
}

// step4 validation 
if (currentStep === 4) {

if (
    technicalSkills.value.trim() === "" ||
    softSkills.value.trim() === "" ||
    languages.value === ""
) {

step4Error.textContent = "Please fill in all required fields.";
        return;
}

    step4Error.textContent = "";
    resumeData.skills.push({
    technicalSkills: technicalSkills.value.split(","),
    softSkills: softSkills.value.split(","),
    languages: languages.value.split(","),
    certifications: certifications.value.trim() === ""
        ? []
        : certifications.value.split(",")
});
console.log(resumeData);
}


  currentStep++;
  showStep(currentStep);
  updateProgress();
  window.scrollTo({
    top:0,
    behavior:"smooth"
  });
});
});

const backButtons = document.querySelectorAll(".back-btn");
backButtons.forEach(function(button) {
  button.addEventListener("click", function() {
   if (currentStep >1) {
    currentStep--;
    showStep(currentStep);
    updateProgress();
    window.scrollTo({
      top:0,
      behavior:"smooth"}); 
    }
  });
}); 

// progress bar

const stepText = document.getElementById("step-text");
const progressBar = document.getElementById("progress-bar");

function updateProgress(){
  let totalSteps =steps.length;
  stepText.textContent = `Step ${currentStep} of ${totalSteps}`;
let progress = (currentStep / totalSteps) * 100;

progressBar.style.width = `${progress}%`;

}

// step 1 elements
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const professionalTitle = document.getElementById("professionalTitle");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const photoMessage = document.getElementById("photoMessage");



const step1Error = document.getElementById("step1-error");

// store input values
const resumeData = {
    personalInfo: {},
    education: [],
    experience: [],
    skills: [],
    projects: []
};

// step2 elements 
const institution = document.getElementById("institution");
const qualification = document.getElementById("qualification");
const field = document.getElementById("field");
const startDate = document.getElementById("startDate");
const endDate = document.getElementById("endDate");
const currentlyStudying = document.getElementById("currentlyStudying");
const gpa = document.getElementById("GPA");
const description = document.getElementById("description");

const step2Error = document.getElementById("step2-error");

// step 3 elements
const jobTitle = document.getElementById("jobTitle");
const companyName = document.getElementById("companyName");
const workLocation = document.getElementById("location");
const workStartDate = document.getElementById("workStartDate");
const workEndDate = document.getElementById("workEndDate");
const currentlyWorking = document.getElementById("currentlyWorking");
const jobDescription = document.getElementById("jobDescription");

const step3Error = document.getElementById("step3-error");

// step 4 elements

const technicalSkills = document.getElementById("technicalSkills");
const softSkills = document.getElementById("softSkills");
const languages = document.getElementById("languages");
const certifications = document.getElementById("certifications");

const step4Error = document.getElementById("step4-error");

// step5 elements
const projectName = document.getElementById("projectName");
const projectDescription = document.getElementById("projectDescription");
const linkedin = document.getElementById("linkedin");
const github = document.getElementById("github");
const portfolio = document.getElementById("portfolio");
const additionalInfo = document.getElementById("additionalInfo");

const step5Error = document.getElementById("step5-error");
const apiModal = document.getElementById("apiModal");
const closeApiModal = document.getElementById("closeApiModal");
const saveApiKeyBtn = document.getElementById("saveApiKeyBtn");
const groqApiKeyInput = document.getElementById("groqApiKeyInput");
const apiKeyError = document.getElementById("apiKeyError");
apiModal.style.display = "none";


showStep(currentStep);
updateProgress();

const generateSummaryBtn = document.getElementById("generateSummaryBtn");


// API function

async function generateSummary() {

    generateSummaryBtn.textContent = "🤖 Thinking...";

    const prompt = `
You are a professional resume writer.

Write a professional summary for a resume.

Rules:
- 3 to 4 sentences.
- Professional tone.
- No bullet points.
- Don't invent information.
- Use only the information provided.
- Make it suitable for ATS systems.

Education:
${qualification.value}

Skills:
${technicalSkills.value}

Work Experience:
${jobTitle.value} at ${companyName.value}

Project:
${projectName.value}

Project Description:
${projectDescription.value}
`;

    try {
const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {

    method: "POST",

    headers: {

        "Content-Type": "application/json",

        "Authorization": `Bearer ${API_KEY}`

    },

    body: JSON.stringify({

        model: "llama-3.1-8b-instant",

        messages: [

            {

                role: "user",

                content: prompt

            }

        ]

    })

});

const data = await response.json();

console.log(data);

if (!response.ok) {

    throw new Error(data.error.message);

}

additionalInfo.value =
    data.choices[0].message.content;

        generateSummaryBtn.textContent =
            "✅ Summary Generated";

    }

    catch (error) {

        console.error(error);

        generateSummaryBtn.textContent =
            "❌ Try Again";

    }

}
generateSummaryBtn.addEventListener("click", function () {

    if (!API_KEY) {

        apiModal.style.display = "flex";

        groqApiKeyInput.focus();

        return;
    }

    generateSummary();

});

saveApiKeyBtn.addEventListener("click", function () {

    const enteredKey = groqApiKeyInput.value.trim();

    if (enteredKey === "") {

        apiKeyError.textContent =
            "Please enter your Groq API key.";

        return;
    }

    API_KEY = enteredKey;

    localStorage.setItem("groqApiKey", API_KEY);

    apiKeyError.textContent = "";

    apiModal.style.display = "none";

    generateSummary();

});

// generate button
const generateBtn = document.querySelector(".generate-btn");

generateBtn.addEventListener("click", function () {

if (
    projectName.value.trim() === "" ||
    projectDescription.value.trim() === "" ||
    linkedin.value.trim() === ""
) {

step5Error.textContent = "Please fill in all required fields.";
        return;
}
    step5Error.textContent = "";
    resumeData.projects = [
      { 
    projectName: projectName.value.trim(),
    projectDescription: projectDescription.value.trim(),
    github: github.value.trim(),
    linkedin: linkedin.value.trim(),
    portfolio: portfolio.value.trim(),
    additionalInfo: additionalInfo.value.trim(),}];

localStorage.setItem("resumeData", JSON.stringify(resumeData));
window.location.href = "../pages/resume.html";


console.log(JSON.parse(localStorage.getItem("resumeData")));

});
