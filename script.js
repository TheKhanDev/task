let currentStep = 0;
const steps = document.querySelectorAll(".form-step");
const tabs = document.querySelectorAll(".tab");

function showStep(step) {
    steps.forEach((s, i) => {
        s.classList.toggle("active", i === step);
        tabs[i].classList.toggle("active", i === step);
    });
}

function nextStep() {
    if (currentStep < steps.length - 1) {
        currentStep++;
        showStep(currentStep);
    }
}

function prevStep() {
    if (currentStep > 0) {
        currentStep--;
        showStep(currentStep);
    }
}

function startForm() {
    document.querySelector(".start-btn").style.display = "none";
    showStep(0);
}

showStep(currentStep);
