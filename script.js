// Paste your deployed Google Apps Script Web App URL here.
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbz9BCgImpy-ulepYqP2J-dGM4wF6BsgO8z1-Fey512IJfa9_FmGgh1gD_bi8R9-ekFzXg/exec";

const form = document.getElementById("pledgeForm");
const category = document.getElementById("category");
const courseWrap = document.getElementById("course-wrap");
const courseSelect = document.getElementById("course");
const otherWrap = document.getElementById("other-wrap");
const message = document.getElementById("formMessage");
const submitBtn = document.getElementById("submitBtn");
const countEl = document.getElementById("registration-count");

category.addEventListener("change", () => {
  const isStudent = category.value === "Student";
  courseWrap.hidden = !isStudent;
  courseSelect.required = isStudent;
  if (!isStudent) courseSelect.value = "";
  otherWrap.hidden = category.value !== "Others";
});

async function loadCount() {
  if (SCRIPT_URL.includes("PASTE_YOUR")) {
    countEl.textContent = "0";
    return;
  }
  try {
    const response = await fetch(`${SCRIPT_URL}?action=count`, { method: "GET" });
    const data = await response.json();
    if (data.success) countEl.textContent = Number(data.count || 0).toLocaleString("en-IN");
  } catch (error) {
    countEl.textContent = "—";
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.textContent = "";
  message.className = "form-message";

  if (SCRIPT_URL.includes("PASTE_YOUR")) {
    message.textContent = "Website setup pending: add your deployed Apps Script URL in script.js.";
    message.classList.add("error");
    return;
  }

  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());
  payload.pledgeAccepted = form.querySelector('[name="pledgeAccepted"]').checked;
  if (payload.category !== "Student") payload.course = "";

  submitBtn.disabled = true;
  submitBtn.innerHTML = "Submitting…";
  try {
    // text/plain avoids a browser CORS preflight for Apps Script.
    const response = await fetch(SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!result.success) throw new Error(result.message || "Submission failed.");
    message.textContent = "Thank you! Your Green Pledge has been registered.";
    message.classList.add("success");
    form.reset();
    courseWrap.hidden = true;
    otherWrap.hidden = true;
    courseSelect.required = false;
    await loadCount();
  } catch (error) {
    message.textContent = error.message || "Unable to submit right now. Please try again.";
    message.classList.add("error");
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = 'Submit My Pledge <span>→</span>';
  }
});

loadCount();
