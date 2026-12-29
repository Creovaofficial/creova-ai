// ========================================
// CREOVA AI - WORKSPACE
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
    const voiceButton = document.getElementById("voiceButton");
    const menuToggle = document.getElementById("menuToggle");
    const upgradeButton = document.getElementById("upgradeButton");

    let selectedFiles = [];
    let recognition = null;
    let listening = false;

    function notify(message) {
        alert(message);
    }

    // ADD CHAT MESSAGE

    function addMessage(text, sender) {
        const message = document.createElement("div");

        message.className =
            sender === "user"
                ? "message user"
                : "message assistant";

        message.textContent = text;

        messages.appendChild(message);

        messages.style.display = "flex";
        welcomeScreen.style.display = "none";

        messages.scrollTop = messages.scrollHeight;
    }

    // NEW CHAT

    if (newChat) {
        newChat.addEventListener("click", () => {

            messages.innerHTML = "";
            messages.style.display = "none";

            welcomeScreen.style.display = "block";

            messageInput.value = "";
            selectedFiles = [];

            if (fileInput) fileInput.value = "";
            if (filePreview) filePreview.innerHTML = "";

            if (recognition && listening) {
                recognition.stop();
            }

        });
    }

    // CHANGE AI TOOL

    toolButtons.forEach(button => {

        button.addEventListener("click", () => {

            toolButtons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            const toolName = button.dataset.tool;

            if (currentTool) {
                currentTool.textContent = toolName;
            }

            messageInput.placeholder =
                `Ask CREOVA AI about ${toolName}...`;

            document.getElementById("sidebar")
                ?.classList.remove("open");

        });

    });

    // QUICK PROMPTS

    document.querySelectorAll("[data-prompt]").forEach(button => {

        button.addEventListener("click", () => {

            messageInput.value = button.dataset.prompt;
            messageInput.focus();

        });

    });

    // FILE ATTACHMENT

    if (attachButton && fileInput) {

        attachButton.addEventListener("click", () => {
            fileInput.click();
        });

    }

    if (fileInput) {

        fileInput.addEventListener("change", () => {

            selectedFiles = Array.from(fileInput.files);

            filePreview.innerHTML = "";

            selectedFiles.forEach(file => {

                const item = document.createElement("div");

                item.className = "file-chip";
                item.textContent = "📎 " + file.name;

                filePreview.appendChild(item);

            });

        });

    }

    // VOICE INPUT

    if (voiceButton) {

        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        if (!SpeechRecognition) {

            voiceButton.addEventListener("click", () => {

                notify(
                    "Voice input is not supported by this browser. Please try Google Chrome or Microsoft Edge."
                );

            });

        } else {

            recognition = new SpeechRecognition();

            recognition.lang = "en-NG";
            recognition.continuous = false;
            recognition.interimResults = true;

            voiceButton.addEventListener("click", () => {

                if (listening) {
                    recognition.stop();
                    return;
                }

                try {

                    recognition.start();

                } catch (error) {

                    notify(
                        "Please wait a moment and try the microphone again."
                    );

                }

            });

            recognition.onstart = () => {

                listening = true;

                voiceButton.classList.add("listening");
                voiceButton.textContent = "🔴";

                messageInput.placeholder =
                    "Listening... Speak now";

            };

            recognition.onresult = (event) => {

                let spokenText = "";

                for (
                    let i = event.resultIndex;
                    i < event.results.length;
                    i++
                ) {

                    spokenText += event.results[i][0].transcript;

                }

                messageInput.value = spokenText;
                messageInput.focus();

            };

            recognition.onend = () => {

                listening = false;

                voiceButton.classList.remove("listening");
                voiceButton.textContent = "🎙";

                messageInput.placeholder =
                    "Message CREOVA AI...";

            };

            recognition.onerror = (event) => {

                listening = false;

                voiceButton.classList.remove("listening");
                voiceButton.textContent = "🎙";

                if (
                    event.error !== "no-speech" &&
                    event.error !== "aborted"
                ) {

                    notify(
                        "Microphone problem. Please check your browser microphone permission."
                    );

                }

            };

        }

    }

    // SEND MESSAGE

    if (chatForm) {

        chatForm.addEventListener("submit", event => {

            event.preventDefault();

            const userText = messageInput.value.trim();

            if (!userText && selectedFiles.length === 0) {

                notify("Please type a message or select a file.");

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

            fileInput.value = "";
            filePreview.innerHTML = "";

            setTimeout(() => {

                addMessage(
                    "Welcome to CREOVA AI! Your workspace is ready. The real AI engine and file analysis service are not connected yet. They will be activated when we complete the secure backend integration.",
                    "assistant"
                );

            }, 500);

        });

    }

    // MOBILE MENU

    if (menuToggle) {

        menuToggle.addEventListener("click", () => {

            document.getElementById("sidebar")
                ?.classList.toggle("open");

        });

    }

    // UPGRADE BUTTON

    if (upgradeButton) {

        upgradeButton.addEventListener("click", () => {

            notify(
                "CREOVA AI subscription plans will be activated after payment integration is completed."
            );

        });

    }

    console.log("CREOVA AI workspace loaded successfully.");

});
