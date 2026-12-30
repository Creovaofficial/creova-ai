// ========================================
// CREOVA AI - WORKING GENERAL AI WORKSPACE
// ========================================

document.addEventListener("DOMContentLoaded", async () => {

    const config = window.CREOVA_CONFIG;

    if (!config || !window.supabase) {
        alert("CREOVA AI could not load its connection settings.");
        return;
    }

    const supabaseClient = window.supabase.createClient(
        config.SUPABASE_URL.trim(),
        config.SUPABASE_PUBLISHABLE_KEY.trim()
    );

    // Workspace elements
    const homeView = document.getElementById("homeView");
    const chatView = document.getElementById("chatView");
    const studioView = document.getElementById("studioView");
    const settingsView = document.getElementById("settingsView");

    const chatMessages = document.getElementById("chatMessages");
    const chatPrompt = document.getElementById("chatPrompt");
    const homePrompt = document.getElementById("homePrompt");

    const chatSend = document.getElementById("chatSend");
    const homeSend = document.getElementById("homeSend");

    const breadcrumbTitle = document.getElementById("breadcrumbTitle");

    const menuButton = document.getElementById("menuButton");
    const closeSidebar = document.getElementById("closeSidebar");
    const mobileOverlay = document.getElementById("mobileOverlay");

    const sidebar = document.querySelector(".sidebar");

    const studioPageTitle = document.getElementById("studioPageTitle");
    const studioPageDescription =
        document.getElementById("studioPageDescription");

    const studioPageIcon = document.getElementById("studioPageIcon");

    const newChat = document.getElementById("newChat");

    let conversation = [];
    let isSending = false;

    // Check login session
    const {
        data: { session },
        error: sessionError
    } = await supabaseClient.auth.getSession();

    if (sessionError || !session) {
        window.location.replace("login.html");
        return;
    }

    // Display notifications
    function notify(message) {
        alert(message);
    }

    // Switch workspace views
    function showView(viewName, title) {

        [homeView, chatView, studioView, settingsView]
            .forEach(view => {
                if (view) view.classList.remove("active-view");
            });

        const selectedView = document.getElementById(viewName);

        if (selectedView) {
            selectedView.classList.add("active-view");
        }

        if (breadcrumbTitle) {
            breadcrumbTitle.textContent = title;
        }

        if (window.innerWidth <= 768) {
            sidebar?.classList.remove("open");
            mobileOverlay?.classList.remove("active");
        }
    }

    // Add a message to the conversation
    function addMessage(text, sender) {

        const message = document.createElement("div");

        message.className = sender === "user"
            ? "message user-message"
            : "message assistant-message";

        const paragraph = document.createElement("p");

        paragraph.textContent = text;

        message.appendChild(paragraph);
        chatMessages.appendChild(message);

        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Show loading message
    function showLoading() {

        const loading = document.createElement("div");

        loading.className = "message assistant-message";
        loading.id = "creovaLoading";

        loading.textContent = "CREOVA AI is thinking...";

        chatMessages.appendChild(loading);

        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function removeLoading() {
        document.getElementById("creovaLoading")?.remove();
    }

    // Send a message to the real AI backend
    async function sendMessage(input, sourceButton) {

        const text = input.value.trim();

        if (!text) {
            notify("Please enter a message first.");
            return;
        }

        if (isSending) return;

        if (text.length > 12000) {
            notify("Your message cannot exceed 12,000 characters.");
            return;
        }

        if (text.length > 2000) {
            const credits =
                text.length <= 4000 ? 2 :
                text.length <= 8000 ? 4 : 6;

            const confirmed = confirm(
                `This message requires ${credits} credits. Continue?`
            );

            if (!confirmed) return;
        }

        isSending = true;

        if (sourceButton) {
            sourceButton.disabled = true;
            sourceButton.textContent = "Sending...";
        }

        // Switch to assistant chat
        showView("chatView", "AI Assistant");

        addMessage(text, "user");

        conversation.push({
            role: "user",
            content: text
        });

        input.value = "";

        showLoading();

        try {

            // Get current login session
            const {
                data: { session },
                error: sessionError
            } = await supabaseClient.auth.getSession();

            if (sessionError || !session) {
                throw new Error("Your session has expired. Please log in again.");
            }

            // Call Supabase Edge Function
            const { data, error } =
                await supabaseClient.functions.invoke(
                    "creova-general-ai",
                    {
                        body: {
                            messages: conversation
                        }
                    }
                );

            removeLoading();

            if (error) {
                throw new Error(
                    data?.error || error.message ||
                    "Unable to contact CREOVA AI."
                );
            }

            if (!data || !data.success || !data.answer) {
                throw new Error(
                    data?.error || "CREOVA AI could not generate a response."
                );
            }

            // Display real AI answer
            addMessage(data.answer, "assistant");

            conversation.push({
                role: "assistant",
                content: data.answer
            });

            // Show remaining credits
            if (typeof data.remaining_credits !== "undefined") {
                console.log(
                    "Remaining CREOVA credits:",
                    data.remaining_credits
                );
            }

        } catch (error) {

            removeLoading();

            console.error("CREOVA AI request error:", error);

            addMessage(
                "Sorry, I couldn't complete your request. " +
                error.message,
                "assistant"
            );

            // Remove failed user message from conversation history
            conversation.pop();

            if (
                error.message.toLowerCase().includes("session")
            ) {
                await supabaseClient.auth.signOut();
                window.location.replace("login.html");
            }

        } finally {

            isSending = false;

            if (sourceButton) {
                sourceButton.disabled = false;
                sourceButton.textContent = "Send ↑";
            }
        }
    }

    // Home message box
    if (homeSend && homePrompt) {
        homeSend.addEventListener("click", () => {
            sendMessage(homePrompt, homeSend);
        });

        homePrompt.addEventListener("keydown", event => {
            if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                sendMessage(homePrompt, homeSend);
            }
        });
    }

    // Assistant message box
    if (chatSend && chatPrompt) {
        chatSend.addEventListener("click", () => {
            sendMessage(chatPrompt, chatSend);
        });

        chatPrompt.addEventListener("keydown", event => {
            if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                sendMessage(chatPrompt, chatSend);
            }
        });
    }

    // Navigation buttons
    document.querySelectorAll("[data-view]").forEach(button => {

        button.addEventListener("click", () => {

            const view = button.dataset.view;

            document.querySelectorAll(".nav-item")
                .forEach(item => item.classList.remove("active"));

            if (button.classList.contains("nav-item")) {
                button.classList.add("active");
            }

            if (view === "home") {
                showView("homeView", "AI Home");
            }

            else if (view === "assistant") {
                showView("chatView", "AI Assistant");
            }

            else {

                const studios = {
                    website: ["Website Creator", "▣"],
                    content: ["Content Creator", "✎"],
                    business: ["Business Assistant", "◈"],
                    design: ["Image & Design Studio", "✧"],
                    writing: ["Writing Studio", "▤"],
                    coding: ["Coding Assistant", "⌘"],
                    documents: ["Documents & Files", "▧"],
                    presentation: ["Presentation Maker", "▥"],
                    study: ["Study Assistant", "◉"]
                };

                const studio = studios[view];

                if (studio) {
                    studioPageTitle.textContent = studio[0];
                    studioPageIcon.textContent = studio[1];

                    studioPageDescription.textContent =
                        studio[0] + " is part of the CREOVA AI platform.";

                    showView("studioView", studio[0]);
                }
            }
        });
    });

    // Return from studio to home
    document.getElementById("backHome")?.addEventListener("click", () => {
        showView("homeView", "AI Home");
    });

    // Quick suggestions
    document.querySelectorAll("[data-prompt]").forEach(button => {
        button.addEventListener("click", () => {
            homePrompt.value = button.dataset.prompt;
            homePrompt.focus();
        });
    });

    // New chat
    newChat?.addEventListener("click", () => {

        conversation = [];

        chatMessages.innerHTML = "";
        chatPrompt.value = "";
        homePrompt.value = "";

        showView("homeView", "AI Home");
    });

    // Settings
    document.getElementById("settingsButton")
        ?.addEventListener("click", () => {
            showView("settingsView", "Account Settings");
        });

    document.getElementById("settingsUpgrade")
        ?.addEventListener("click", () => {
            notify("CREOVA AI payment plans are being prepared.");
        });

    document.getElementById("upgradeButton")
        ?.addEventListener("click", () => {
            notify("CREOVA AI payment plans are being prepared.");
        });

    // Mobile sidebar
    menuButton?.addEventListener("click", () => {
        sidebar?.classList.add("open");
        mobileOverlay?.classList.add("active");
    });

    closeSidebar?.addEventListener("click", () => {
        sidebar?.classList.remove("open");
        mobileOverlay?.classList.remove("active");
    });

    mobileOverlay?.addEventListener("click", () => {
        sidebar?.classList.remove("open");
        mobileOverlay.classList.remove("active");
    });

    console.log("CREOVA AI General Assistant initialized.");

});
