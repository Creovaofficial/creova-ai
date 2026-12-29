const toolButtons = document.querySelectorAll("[data-tool]");
const welcomeArea = document.getElementById("welcomeArea");
const chatArea = document.getElementById("chatArea");
const chatHeading = document.getElementById("chatHeading");
const messages = document.getElementById("messages");
const chatForm = document.getElementById("chatForm");
const messageInput = document.getElementById("messageInput");
const newChatButton = document.getElementById("newChat");
const fileInput = document.getElementById("fileInput");
const attachmentPreview = document.getElementById("attachmentPreview");
const voiceButton = document.getElementById("voiceButton");
const sidebar = document.getElementById("sidebar");
const mobileMenu = document.getElementById("mobileMenu");
const upgradeButton = document.getElementById("upgradeButton");

let currentTool = "AI Assistant";
let selectedFiles = [];

function openTool(toolName) {
  currentTool = toolName;

  welcomeArea.style.display = "none";
  chatArea.classList.add("visible");
  chatHeading.textContent = toolName;

  document.querySelectorAll(".tool-link").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.tool === toolName
    );
  });

  sidebar.classList.remove("open");
  messageInput.placeholder = `Start working in ${toolName}...`;
  messageInput.focus();
}

toolButtons.forEach(button => {
  button.addEventListener("click", () => {
    openTool(button.dataset.tool);
  });
});

newChatButton.addEventListener("click", () => {
  messages.innerHTML = "";
  selectedFiles = [];
  fileInput.value = "";
  attachmentPreview.textContent = "";
  welcomeArea.style.display = "block";
  chatArea.classList.remove("visible");
  currentTool = "AI Assistant";
  chatHeading.textContent = currentTool;

  document.querySelectorAll(".tool-link").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.tool === currentTool
    );
  });

  sidebar.classList.remove("open");
  messageInput.value = "";
});

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.textContent = text;
  messages.appendChild(message);
  message.scrollIntoView({ behavior: "smooth", block: "end" });
}

chatForm.addEventListener("submit", event => {
  event.preventDefault();

  const text = messageInput.value.trim();

  if (!text && selectedFiles.length === 0) return;

  openTool(currentTool);

  let userContent = text;

  if (selectedFiles.length) {
    const names = selectedFiles.map(file => file.name).join(", ");
    userContent += (userContent ? "\n" : "") + "Selected files: " + names;
  }

  addMessage(userContent, "user");

  messageInput.value = "";
  selectedFiles = [];
  fileInput.value = "";
  attachmentPreview.textContent = "";

  addMessage(
    `Welcome to ${currentTool}.\n\nThe workspace interface is ready. To provide real AI responses and analyse your files, the CREOVA AI backend and AI service must be connected. This is currently a demonstration response, not a live AI answer.`,
    "assistant"
  );
});

fileInput.addEventListener("change", () => {
  selectedFiles = Array.from(fileInput.files || []);

  if (!selectedFiles.length) {
    attachmentPreview.textContent = "";
    return;
  }

  attachmentPreview.textContent =
    "Selected: " + selectedFiles.map(file => file.name).join(", ");
});

messageInput.addEventListener("input", () => {
  messageInput.style.height = "auto";
  messageInput.style.height =
    Math.min(messageInput.scrollHeight, 150) + "px";
});

mobileMenu.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

upgradeButton.addEventListener("click", event => {
  event.preventDefault();
  alert("CREOVA AI subscription plans will be available when payments are connected.");
});

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.lang = "en-NG";
  recognition.interimResults = false;

  voiceButton.addEventListener("click", () => {
    recognition.start();
    voiceButton.textContent = "●";
  });

  recognition.onresult = event => {
    const spokenText = event.results[0][0].transcript;
    messageInput.value +=
      (messageInput.value ? " " : "") + spokenText;
    messageInput.dispatchEvent(new Event("input"));
  };

  recognition.onend = () => {
    voiceButton.textContent = "🎙";
  };

  recognition.onerror = () => {
    voiceButton.textContent = "🎙";
    alert("Voice input could not start. Please check your microphone permission.");
  };
} else {
  voiceButton.addEventListener("click", () => {
    alert("Voice input is not supported by this browser. Please try a supported browser.");
  });
}
