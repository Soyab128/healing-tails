// =========================
// BASE CONFIG
// =========================
const BASE_URL = "http://localhost:5000/api";

// =========================
// GENERIC API REQUEST (SAFE)
// =========================
async function apiRequest(endpoint, method = "GET", body = null) {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(BASE_URL + endpoint, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { "Authorization": "Bearer " + token } : {})
      },
      body: body ? JSON.stringify(body) : null
    });

    const text = await res.text();

    let data;
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      throw new Error("Invalid JSON from server");
    }

    if (!res.ok) {
      throw new Error(data?.msg || "Request failed");
    }

    return data;

  } catch (err) {
    console.error("API Error:", err);
    alert(err?.message || "Something went wrong");
    return null; // 🔥 important
  }
}

window.apiRequest = apiRequest;

// =========================
// AUTH APIs
// =========================
async function loginUser(email, password) {
  const data = await apiRequest("/auth/login", "POST", { email, password });

  // 🔥 critical guard
  if (!data || !data.token) {
    alert("Login failed ❌");
    return;
  }

  localStorage.setItem("token", data.token);
  localStorage.setItem("userEmail", email);

  window.location.href = "index.html";
}

async function registerUser(email, password) {
const data = await apiRequest("/auth/register", "POST", { email, password });

if (data) {
alert("Registered successfully 💚 Please login.");
}
}

function logoutUser() {
localStorage.removeItem("token");
localStorage.removeItem("userEmail");
window.location.href = "login.html";
}

// =========================
// COMMUNITY APIs (SPACES)
// =========================

// 🔹 Get all communities
async function getAllCommunities() {
return await apiRequest("/spaces/all");
}

// 🔹 Create community
async function createCommunityAPI(name) {
return await apiRequest("/spaces/create", "POST", { name });
}

// 🔹 Join community
async function joinCommunityAPI(spaceId) {
return await apiRequest("/spaces/join", "POST", { spaceId });
}

// 🔹 Leave community (if implemented)
async function leaveCommunityAPI(spaceId) {
return await apiRequest("/spaces/leave", "POST", { spaceId });
}

// 🔹 Get joined communities (if implemented)
async function getJoinedCommunitiesAPI() {
return await apiRequest("/spaces/joined");
}

// =========================
// REFLECTION APIs
// =========================

// 🔹 Save reflection
async function saveReflectionAPI(text) {
return await apiRequest("/reflection", "POST", { text });
}

// 🔹 Get reflection
async function getReflectionAPI() {
return await apiRequest("/reflection");
}

// =========================
// GLOBAL EXPORTS
// =========================
window.loginUser = loginUser;
window.registerUser = registerUser;
window.logoutUser = logoutUser;

window.getAllCommunities = getAllCommunities;
window.createCommunityAPI = createCommunityAPI;
window.joinCommunityAPI = joinCommunityAPI;
window.leaveCommunityAPI = leaveCommunityAPI;
window.getJoinedCommunitiesAPI = getJoinedCommunitiesAPI;

window.saveReflectionAPI = saveReflectionAPI;
window.getReflectionAPI = getReflectionAPI;
