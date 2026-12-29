// ========================================
// CREOVA AI - WORKSPACE JAVASCRIPT
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    const newChat = document.getElementById("newChat");
    const currentTool = document.getElementById("currentTool");
    const toolButtons = document.querySelectorAll(".menu button[data-tool]");
    const welcomeScreen = document.getElementById("welcomeScreen");
    const messages = document.getElementById("messages");
    const chatForm = document.getElementById("chatForm");
    const messageInput = document.getElementById("messageInput");
    const fileInput = document.getElementById("fileInput");
    const attachButton = document.getElementById("attachButton");
    const filePreview = document.getElementById("filePreview");
    const menuToggle = document.getElementById("menuToggle");
    const upgradeButton = document.getElementById("upgradeButton");

    let selectedFiles = [];

    // Show a temporary notification
    function notify(message) {
        alert(message);
    }

    // Add a message to the chat
    function addMessage(text, sender) {
        const message = document.createElement("div");
        message.className = sender === "user"
            ? "message user-message"
            : "message assistant-message";

        const content = document.createElement("p");
        content.textContent = text;

        message.appendChild(content);
        messages.appendChild(message);

        messages.style.display = "flex";
        welcomeScreen.style.display = "none";

        messages.scrollTop = messages.scrollHeight;
    }

    // Start a new chat
    if (newChat) {
        newChat.addEventListener("click", () => {
            messages.innerHTML = "";
            messages.style.display = "none";
            welcomeScreen.style.display = "block";

            messageInput.value = "";
            selectedFiles = [];

            if (fileInput) fileInput.value = "";
            if (filePreview) filePreview.innerHTML = "";
        });
    }

    // Switch between AI tools
    toolButtons.forEach(button => {
        button.addEventListener("click", () => {

            toolButtons.forEach(item => item.classList.remove("active"));
            button.classList.add("active");

            const toolName = button.dataset.tool;

            if (currentTool) {
                currentTool.textContent = toolName;
            }

            if (messageInput) {
                messageInput.placeholder =
                    `Ask CREOVA AI about ${toolName}...`;
            }

            if (window.innerWidth <= 768) {
                document.querySelector(".sidebar")?.classList.remove("open");
            }
        });
    });

    // Quick tool cards
    document.querySelectorAll("[data-prompt]").forEach(button => {
        button.addEventListener("click", () => {
            messageInput.value = button.dataset.prompt;
            messageInput.focus();
        });
    });

    // Open file selector
    if (attachButton && fileInput) {
        attachButton.addEventListener("click", () => {
            fileInput.click();
        });
    }

    // Display selected files
    if (fileInput) {
        fileInput.addEventListener("change", () => {
            selectedFiles = Array.from(fileInput.files);

            if (filePreview) {
                filePreview.innerHTML = "";

                selectedFiles.forEach(file => {
                    const item = document.createElement("div");
                    item.className = "file-chip";
                    item.textContent = "📎 " + file.name;
                    filePreview.appendChild(item);
                });
            }
        });
    }

    // Send a message
    if (chatForm) {
        chatForm.addEventListener("submit", event => {
            event.preventDefault();

            const userText = messageInput.value.trim();

            if (!userText && selectedFiles.length === 0) {
                notify("Please enter a message or select a file.");
                return;
            }

            let displayText = userText;

            if (selectedFiles.length > 0) {
                const filenames = selectedFiles
                    .map(file => file.name)
                    .join(", ");

                displayText +=
                    (displayText ? "\n" : "") +
                    "Selected files: " + filenames;
            }

            addMessage(displayText, "user");

            messageInput.value = "";
            selectedFiles = [];

            if (fileInput) fileInput.value = "";
            if (filePreview) filePreview.innerHTML = "";

            setTimeout(() => {
                addMessage(
                    "Welcome to CREOVA AI! Your workspace is ready. " +
                    "The AI engine is not connected yet. We will activate " +
                    "real AI responses, file analysis and other features " +
                    "when the secure backend is connected.",
                    "assistant"
                );
            }, 600);
        });
    }

    // Mobile sidebar menu
    if (menuToggle) {
        menuToggle.addEventListener("click", () => {
            document.querySelector(".sidebar")?.classList.toggle("open");
        });
    }

    // Upgrade button
    if (upgradeButton) {
        upgradeButton.addEventListener("click", () => {
            notify(
                "CREOVA AI subscription plans will be activated " +
                "after payment integration is completed."
            );
        });
    }

    console.log("CREOVA AI workspace loaded successfully.");

});
