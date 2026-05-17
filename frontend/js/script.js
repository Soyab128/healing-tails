// =========================
// GLOBAL NAVIGATION
// =========================
function goToPage(page) {
  window.location.href = page;
}

// =========================
// GREETING
// =========================
function setGreeting() {
  const hour = new Date().getHours();
  let text = "Let’s check in 🌿";

  if (hour >= 12 && hour < 17) text = "Pause & breathe ☀️";
  else if (hour >= 17) text = "Unwind your mind 🌙";

  const greet = document.getElementById("greeting");
  if (greet) greet.innerText = text;
}

// =========================
// USER UI
// =========================
function setUserUI() {
  const user = localStorage.getItem("userEmail");

  const badge = document.getElementById("userBadge");
  const loginBtn = document.getElementById("loginBtn");

  if (user) {
    if (badge) {
      badge.innerText = user.charAt(0).toUpperCase();
      badge.classList.remove("hidden");
    }
    if (loginBtn) loginBtn.style.display = "none";
  } else {
    if (loginBtn) loginBtn.style.display = "block";
  }
}

// =========================
// MOOD SYSTEM
// =========================
const moodMessages = {
  "😡": "It's okay to feel angry 🌿",
  "😟": "You're stronger than worries 💛",
  "😐": "You're doing fine 🙂",
  "😊": "Keep smiling ✨",
  "😍": "Beautiful energy 💖"
};

function selectMood(el) {
  document.querySelectorAll(".mood").forEach(m => m.classList.remove("active"));
  el.classList.add("active");

  const mood = el.innerText;
  localStorage.setItem("mood", mood);

  const text = document.getElementById("selectedMoodText");
  if (text) text.innerText = moodMessages[mood];
}

function loadMood() {
  const saved = localStorage.getItem("mood");
  if (!saved) return;

  document.querySelectorAll(".mood").forEach(btn => {
    if (btn.innerText === saved) {
      btn.classList.add("active");

      const text = document.getElementById("selectedMoodText");
      if (text) text.innerText = moodMessages[saved];
    }
  });
}

// =========================
// COMMUNITIES (BACKEND)
// =========================
async function loadCommunities() {

  const communities = await getAllCommunities();

  const container = document.getElementById("communityList");

  if (!container) return;

  container.innerHTML = "";

  communities.forEach(space => {

    container.innerHTML += `
    
      <div class="community-card">

        <h3>${space.name}</h3>

      </div>

    `;

  });

}

// =========================
// CREATE COMMUNITY (API)
// =========================
async function createCommunity() {

  try {

    const input = document.getElementById("communityInput");

    const name = input.value.trim();

    console.log("Clicked Create");
    console.log("Community Name:", name);

    if (!name) {
      alert("Enter community name");
      return;
    }

    const result = await fetch("http://localhost:5000/api/spaces/create", {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + localStorage.getItem("token")
      },

      body: JSON.stringify({ name })

    });

    const data = await result.json();

    console.log(data);

    showToast(
  "Community Created 💚"
);

    input.value = "";

    closeModal();

    loadCommunities();

    renderJoinedCommunities();

  } catch (err) {

    console.error(err);

    alert("Create failed ❌");

  }

}

// =========================
// MODAL
// =========================
function openCreateCommunity() {
  document.getElementById("communityModal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("communityModal").classList.add("hidden");
}

// =========================
// CHATBOT
// =========================
let chats = JSON.parse(localStorage.getItem("chats")) || [];

function toggleChat() {
  const chatbox = document.getElementById("chatbox");
  if (chatbox) chatbox.classList.toggle("hidden");
}

function getBotReply(text) {
  const lower = text.toLowerCase();

  if (lower.includes("sad")) return "I'm here with you 💚";
  if (lower.includes("stress")) return "Take a deep breath 🌿";

  return "Tell me more 💭";
}

function sendChat() {
  const input = document.getElementById("chat-input");

  if (!input || !input.value.trim()) return;

  chats.push("You: " + input.value);
  chats.push("Bot: " + getBotReply(input.value));

  localStorage.setItem("chats", JSON.stringify(chats));

  input.value = "";
  renderChat();
}

function renderChat() {
  const box = document.getElementById("chat-messages");
  if (!box) return;

  box.innerHTML = chats.map(c => `<p>${c}</p>`).join("");
}

// =========================
// REFLECTION (API - FIXED)
// =========================
async function saveReflection() {
  const input = document.getElementById("reflectionInput");
  const msg = document.getElementById("reflectionMsg");

  const text = input.value.trim();
  if (!text) return;

  try {
    await saveReflectionAPI(text); // ✅ correct

    msg.innerText = "Saved 💚";

  } catch (err) {
    console.error(err);
    msg.innerText = "Error saving ❌";
  }
}

async function loadReflection() {
  const input = document.getElementById("reflectionInput");

  try {
    const data = await getReflectionAPI(); // ✅ correct

    if (data && data.text) {
      input.value = data.text;
    }

  } catch (err) {
    console.log("Failed to load reflection");
  }
}

// =========================
// INIT
// =========================
window.addEventListener("DOMContentLoaded", () => {
  setGreeting();
  loadMood();
  setUserUI();
  renderChat();
  loadReflection();
  loadCommunities();
});

window.createCommunity = createCommunity;

// 🔔 TOAST FUNCTION

function showToast(
  message,
  type = "success"
) {

  const toast =
    document.createElement("div");

  toast.className =
    `toast ${type}`;

  toast.innerText =
    message;

  document.body
    .appendChild(toast);

  setTimeout(() => {

    toast.remove();

  }, 3000);

}