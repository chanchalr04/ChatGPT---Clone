const API_BASE = "http://localhost:4000/api";
let authToken = "";

const statusEl = document.getElementById("status");
const profileOutput = document.getElementById("profile-output");

const showStatus = (message, isError = false) => {
  statusEl.textContent = message;
  statusEl.style.color = isError ? "#dc2626" : "#2563eb";
};

const handleResponse = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    const errorMessage = data.message || "Request failed";
    throw new Error(errorMessage);
  }
  return data;
};

document.getElementById("register-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);

  try {
    const payload = Object.fromEntries(formData.entries());
    const response = await fetch(`${API_BASE}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await handleResponse(response);
    showStatus(`Registered ${data.email}. You can now log in.`);
    event.target.reset();
  } catch (error) {
    showStatus(error.message, true);
  }
});

document.getElementById("login-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);

  try {
    const payload = Object.fromEntries(formData.entries());
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await handleResponse(response);
    authToken = data.token;
    showStatus(`Welcome back, ${data.user.name}. Token stored in memory.`);
    event.target.reset();
  } catch (error) {
    showStatus(error.message, true);
  }
});

document.getElementById("load-profile").addEventListener("click", async () => {
  if (!authToken) {
    showStatus("Please log in first.", true);
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/auth/profile`, {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    const data = await handleResponse(response);
    profileOutput.textContent = JSON.stringify(data, null, 2);
    showStatus("Profile loaded.");
  } catch (error) {
    showStatus(error.message, true);
  }
});
