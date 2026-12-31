// ======================================================
// CREOVA AI - WORKSPACE APPLICATION
// Wallet Integration + General AI + Workspace Navigation
// About Page + Secure Logout
// ======================================================

document.addEventListener("DOMContentLoaded", async () => {

    // ==================================================
    // 1. INITIALIZATION
    // ==================================================

    const config = window.CREOVA_CONFIG;

    if (
        !config ||
        !config.SUPABASE_URL ||
        !config.SUPABASE_PUBLISHABLE_KEY ||
        !window.supabase
    ) {
        alert("CREOVA AI could not load its connection settings.");
        return;
    }

    const supabaseClient = window.supabase.createClient(
        config.SUPABASE_URL.trim(),
        config.SUPABASE_PUBLISHABLE_KEY.trim()
    );

    // ==================================================
    // 2. HTML ELEMENTS
    // ==================================================

    const homeView = document.getElementById("homeView");
    const chatView = document.getElementById("chatView");
    const studioView = document.getElementById("studioView");
    const settingsView = document.getElementById("settingsView");
    const walletView = document.getElementById("walletView");
    const aboutView = document.getElementById("aboutView");

    const chatMessages = document.getElementById("chatMessages");

    const chatPrompt = document.getElementById("chatPrompt");
    const homePrompt = document.getElementById("homePrompt");

    const chatSend = document.getElementById("chatSend");
    const homeSend = document.getElementById("homeSend");

    const walletButton = document.getElementById("walletButton");
    const walletButtonSidebar = document.getElementById("walletButtonSidebar");

    const walletBalance = document.getElementById("walletBalance");
    const walletPageBalance = document.getElementById("walletPageBalance");
    const walletTransactions = document.getElementById("walletTransactions");
    const refreshWallet = document.getElementById("refreshWallet");

    const breadcrumbTitle = document.getElementById("breadcrumbTitle");

    const menuButton = document.getElementById("menuButton");
    const closeSidebar = document.getElementById("closeSidebar");
    const mobileOverlay = document.getElementById("mobileOverlay");
    const sidebar = document.querySelector(".sidebar");

    const studioPageTitle = document.getElementById("studioPageTitle");
    const studioPageDescription = document.getElementById("studioPageDescription");
    const studioPageIcon = document.getElementById("studioPageIcon");

    const newChat = document.getElementById("newChat");

    const profileAvatar = document.getElementById("profileAvatar");

    const backHome = document.getElementById("backHome");

    const settingsButton = document.getElementById("settingsButton");

    const logoutButton = document.getElementById("logoutButton");

    // ==================================================
    // 3. APPLICATION STATE
    // ==================================================

    let currentUser = null;

    let conversation = [];

    let isSending = false;

    let isLoggingOut = false;

    let currentWalletBalance = 0;

    // ==================================================
    // 4. GENERAL HELPERS
    // ==================================================

    function notify(message) {
        alert(message);
    }

    function formatCredits(amount) {
        return Number(amount || 0).toLocaleString("en-US");
    }

    function formatDate(dateValue) {

        if (!dateValue) return "Date unavailable";

        const date = new Date(dateValue);

        if (Number.isNaN(date.getTime())) {
            return "Date unavailable";
        }

        return date.toLocaleString("en-NG", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    }

    function setButtonLoading(button, loading, originalText) {

        if (!button) return;

        button.disabled = loading;

        if (loading) {
            button.textContent = "Please wait...";
        } else {
            button.textContent = originalText;
        }
    }

    // ==================================================
    // 5. AUTHENTICATION
    // ==================================================

    async function initializeAuthentication() {

        const {
            data: { session },
            error
        } = await supabaseClient.auth.getSession();

        if (error || !session) {
            window.location.replace("login.html");
            return false;
        }

        currentUser = session.user;

        return true;
    }

    // ==================================================
    // 6. USER PROFILE
    // ==================================================

    async function loadUserProfile() {

        if (!currentUser) return;

        const { data, error } = await supabaseClient
            .from("profiles")
            .select("full_name")
            .eq("id", currentUser.id)
            .maybeSingle();

        if (error) {
            console.warn("Profile loading issue:", error.message);
        }

        const name =
            data?.full_name ||
            currentUser.email?.split("@")[0] ||
            "User";

        if (profileAvatar) {

            profileAvatar.textContent =
                name.trim().charAt(0).toUpperCase() || "U";

            profileAvatar.title = name;
        }
    }

    // ==================================================
    // 7. WALLET BALANCE
    // ==================================================

    async function loadWalletBalance() {

        if (!currentUser) return;

        if (walletBalance) {
            walletBalance.textContent = "Loading...";
        }

        if (walletPageBalance) {
            walletPageBalance.textContent = "Loading...";
        }

        const { data, error } = await supabaseClient
            .from("credit_wallets")
            .select("balance")
            .eq("user_id", currentUser.id)
            .maybeSingle();

        if (error) {

            console.error("Wallet loading error:", error);

            if (walletBalance) {
                walletBalance.textContent = "Unavailable";
            }

            if (walletPageBalance) {
                walletPageBalance.textContent = "Unavailable";
            }

            return;
        }

        currentWalletBalance = Number(data?.balance || 0);

        const formattedBalance = formatCredits(currentWalletBalance);

        if (walletBalance) {
            walletBalance.textContent = formattedBalance;
        }

        if (walletPageBalance) {
            walletPageBalance.textContent = formattedBalance;
        }
    }

    // ==================================================
    // 8. WALLET TRANSACTION HISTORY
    // ==================================================

    async function loadWalletTransactions() {

        if (!currentUser || !walletTransactions) return;

        walletTransactions.textContent = "Loading transactions...";

        const { data, error } = await supabaseClient
            .from("credit_transactions")
            .select(`
                id,
                transaction_type,
                amount,
                balance_after,
                description,
                reference_id,
                created_at
            `)
            .eq("user_id", currentUser.id)
            .order("created_at", { ascending: false })
            .limit(50);

        if (error) {

            console.error("Transaction loading error:", error);

            walletTransactions.textContent =
                "Unable to load transaction history. Please try again.";

            return;
        }

        if (!data || data.length === 0) {

            walletTransactions.textContent =
                "You do not have any transactions yet.";

            return;
        }

        walletTransactions.innerHTML = "";

        const transactionList = document.createElement("div");

        transactionList.className = "transaction-list";

        data.forEach(transaction => {

            const row = document.createElement("div");

            row.className = "transaction-row";

            const description = document.createElement("div");

            description.className = "transaction-description";

            const title = document.createElement("strong");

            title.textContent =
                transaction.description ||
                transaction.transaction_type ||
                "Credit transaction";

            const date = document.createElement("small");

            date.textContent = formatDate(transaction.created_at);

            description.appendChild(title);
            description.appendChild(date);

            const amountContainer = document.createElement("div");

            amountContainer.className = "transaction-amount";

            const amount = Number(transaction.amount || 0);

            const type = String(
                transaction.transaction_type || ""
            ).toLowerCase();

            const isCredit =
                amount > 0 ||
                type.includes("purchase") ||
                type.includes("credit") ||
                type.includes("deposit");

            const sign = isCredit ? "+" : "−";

            const amountText = document.createElement("strong");

            amountText.textContent =
                sign + formatCredits(Math.abs(amount)) + " credits";

            const balance = document.createElement("small");

            balance.textContent =
                "Balance: " +
                formatCredits(transaction.balance_after);

            amountContainer.appendChild(amountText);
            amountContainer.appendChild(balance);

            row.appendChild(description);
            row.appendChild(amountContainer);

            transactionList.appendChild(row);

        });

        walletTransactions.appendChild(transactionList);
    }

    // ==================================================
    // 9. REFRESH WALLET
    // ==================================================

    async function refreshWalletData() {

        if (refreshWallet) {
            refreshWallet.disabled = true;
            refreshWallet.textContent = "Refreshing...";
        }

        try {

            await loadWalletBalance();

            await loadWalletTransactions();

        } finally {

            if (refreshWallet) {
                refreshWallet.disabled = false;
                refreshWallet.textContent = "↻ Refresh Wallet";
            }
        }
    }

    // ==================================================
    // 10. WORKSPACE NAVIGATION
    // ==================================================

    const studioInformation = {

        website: {
            title: "Website Creator",
            icon: "▣",
            description:
                "Plan, design and build professional websites and web experiences."
        },

        content: {
            title: "Content Creator",
            icon: "✎",
            description:
                "Create captions, scripts, campaigns and social media content."
        },

        business: {
            title: "Business Assistant",
            icon: "◈",
            description:
                "Develop business ideas, plans, strategies and growth opportunities."
        },

        design: {
            title: "Image & Design Studio",
            icon: "✧",
            description:
                "Explore visual concepts, branding, logos and creative designs."
        },

        writing: {
            title: "Writing Studio",
            icon: "▤",
            description:
                "Write, edit and improve professional documents and stories."
        },

        coding: {
            title: "Coding Assistant",
            icon: "⌘",
            description:
                "Learn programming, develop applications and solve coding problems."
        },

        documents: {
            title: "Documents & Files",
            icon: "▧",
            description:
                "Organise, create and analyse your documents and files."
        },

        presentation: {
            title: "Presentation Maker",
            icon: "▥",
            description:
                "Plan and create clear, professional presentations."
        },

        study: {
            title: "Study Assistant",
            icon: "◉",
            description:
                "Understand topics, practise questions and improve your learning."
        }

    };

    // ==================================================
    // 11. CLOSE MOBILE SIDEBAR
    // ==================================================

    function closeMobileSidebar() {

        sidebar?.classList.remove("open");

        mobileOverlay?.classList.remove("active");
    }

    // ==================================================
    // 12. SHOW WORKSPACE VIEW
    // ==================================================

    function showView(viewName, title, activeNavigation = null) {

        const views = [
            homeView,
            chatView,
            studioView,
            settingsView,
            walletView,
            aboutView
        ];

        views.forEach(view => {

            if (view) {
                view.classList.remove("active-view");
            }

        });

        const selectedView = document.getElementById(viewName);

        if (selectedView) {
            selectedView.classList.add("active-view");
        }

        if (breadcrumbTitle) {
            breadcrumbTitle.textContent = title;
        }

        // Correctly highlight navigation using its data-view value.
        document.querySelectorAll(".nav-item[data-view]").forEach(button => {

            button.classList.remove("active");

            if (
                activeNavigation &&
                button.dataset.view === activeNavigation
            ) {
                button.classList.add("active");
            }

        });

        // Close the mobile sidebar after navigation.
        if (window.innerWidth <= 768) {
            closeMobileSidebar();
        }
    }

    // ==================================================
    // 13. OPEN SPECIALIST STUDIOS
    // ==================================================

    function openStudio(studioName) {

        const studio = studioInformation[studioName];

        if (!studio) return;

        if (studioPageTitle) {
            studioPageTitle.textContent = studio.title;
        }

        if (studioPageDescription) {
            studioPageDescription.textContent = studio.description;
        }

        if (studioPageIcon) {
            studioPageIcon.textContent = studio.icon;
        }

        showView(
            "studioView",
            studio.title,
            studioName
        );
    }

    // ==================================================
    // 14. NAVIGATION BUTTONS
    // ==================================================

    document.querySelectorAll("[data-view]").forEach(button => {

        button.addEventListener("click", () => {

            const view = button.dataset.view;

            if (view === "home") {

                showView("homeView", "AI Home", "home");

            } else if (view === "assistant") {

                showView("chatView", "AI Assistant", "assistant");

            } else if (view === "about") {

                if (!aboutView) {
                    console.error("About page HTML element was not found.");
                    return;
                }

                showView(
                    "aboutView",
                    "About CREOVA AI",
                    "about"
                );

            } else if (studioInformation[view]) {

                openStudio(view);

            }

        });

    });

    // ==================================================
    // 15. BACK TO HOME
    // ==================================================

    if (backHome) {

        backHome.addEventListener("click", () => {

            showView("homeView", "AI Home", "home");

        });

    }

    // ==================================================
    // 16. WALLET NAVIGATION
    // ==================================================

    async function openWallet() {

        showView("walletView", "My Wallet");

        await refreshWalletData();
    }

    if (walletButton) {

        walletButton.addEventListener("click", openWallet);

    }

    if (walletButtonSidebar) {

        walletButtonSidebar.addEventListener("click", openWallet);

    }

    if (refreshWallet) {

        refreshWallet.addEventListener("click", refreshWalletData);

    }

    // ==================================================
    // 17. ACCOUNT SETTINGS
    // ==================================================

    if (settingsButton) {

        settingsButton.addEventListener("click", () => {

            showView("settingsView", "Account Settings");

        });

    }

    const upgradeButton = document.getElementById("upgradeButton");

    const settingsUpgrade = document.getElementById("settingsUpgrade");

    function openCreditPackages() {

        window.location.href = "pricing.html";

    }

    if (upgradeButton) {

        upgradeButton.addEventListener("click", openCreditPackages);

    }

    if (settingsUpgrade) {

        settingsUpgrade.addEventListener("click", openCreditPackages);

    }

    // ==================================================
    // 18. SECURE SUPABASE LOGOUT
    // ==================================================

    if (logoutButton) {

        logoutButton.addEventListener("click", async () => {

            if (isLoggingOut) return;

            const confirmed = window.confirm(
                "Are you sure you want to log out of CREOVA AI?"
            );

            if (!confirmed) return;

            isLoggingOut = true;

            logoutButton.disabled = true;

            logoutButton.textContent = "Logging out...";

            try {

                const { error } = await supabaseClient.auth.signOut();

                if (error) {
                    throw error;
                }

                // The authentication listener will redirect
                // the user to the public homepage.

            } catch (error) {

                console.error("Logout error:", error);

                notify(
                    "We could not log you out. Please try again.\n\n" +
                    error.message
                );

                isLoggingOut = false;

                logoutButton.disabled = false;

                logoutButton.innerHTML = '⇥ <span>Logout</span>';

            }

        });

    }

    // ==================================================
    // 19. MOBILE SIDEBAR
    // ==================================================

    if (menuButton) {

        menuButton.addEventListener("click", () => {

            sidebar?.classList.add("open");

            mobileOverlay?.classList.add("active");

        });

    }

    if (closeSidebar) {

        closeSidebar.addEventListener("click", closeMobileSidebar);

    }

    if (mobileOverlay) {

        mobileOverlay.addEventListener("click", closeMobileSidebar);

    }

    // ==================================================
    // 20. CHAT MESSAGE DISPLAY
    // ==================================================

    function addMessage(text, sender) {

        if (!chatMessages) return;

        const message = document.createElement("div");

        message.className =
            sender === "user"
                ? "message user-message"
                : "message assistant-message";

        const paragraph = document.createElement("p");

        paragraph.textContent = text;

        message.appendChild(paragraph);

        chatMessages.appendChild(message);

        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // ==================================================
    // 21. LOADING MESSAGE
    // ==================================================

    function showThinkingMessage() {

        if (!chatMessages) return null;

        const message = document.createElement("div");

        message.className = "message assistant-message";

        message.id = "creovaThinking";

        const paragraph = document.createElement("p");

        paragraph.textContent = "CREOVA AI is thinking...";

        message.appendChild(paragraph);

        chatMessages.appendChild(message);

        chatMessages.scrollTop = chatMessages.scrollHeight;

        return message;
    }

    // ==================================================
    // 22. READ EDGE FUNCTION ERROR
    // ==================================================

    async function getFunctionError(error, data) {

        if (data?.error) {
            return data.error;
        }

        if (error?.context) {

            try {

                const response = error.context.clone
                    ? error.context.clone()
                    : error.context;

                if (response.json) {

                    const body = await response.json();

                    if (body?.error) {
                        return body.error;
                    }

                    if (body?.message) {
                        return body.message;
                    }

                }

            } catch (parseError) {

                console.warn(
                    "Could not read function error response:",
                    parseError
                );

            }

        }

        return error?.message ||
            "An unexpected AI service error occurred.";
    }

    // ==================================================
    // 23. GENERAL AI REQUEST
    // ==================================================

    async function sendMessage(text) {

        text = String(text || "").trim();

        if (!text || isSending) return;

        if (!currentUser) {

            notify("Please sign in again to continue.");

            window.location.replace("login.html");

            return;
        }

        isSending = true;

        if (chatSend) chatSend.disabled = true;

        if (homeSend) homeSend.disabled = true;

        // GENERAL AI IS FREE.
        // NO WALLET CREDITS ARE DEDUCTED HERE.

        conversation.push({
            role: "user",
            content: text
        });

        addMessage(text, "user");

        const thinkingMessage = showThinkingMessage();

        try {

            const { data, error } = await supabaseClient.functions.invoke(
                "creova-general-ai",
                {
                    body: {
                        messages: conversation
                    }
                }
            );

            if (thinkingMessage) {
                thinkingMessage.remove();
            }

            if (error) {

                const errorMessage = await getFunctionError(
                    error,
                    data
                );

                throw new Error(errorMessage);
            }

            if (data?.error) {
                throw new Error(data.error);
            }

            if (!data?.success || !data?.answer) {

                throw new Error(
                    "CREOVA AI could not produce a response. Please try again."
                );
            }

            const answer = String(data.answer);

            conversation.push({
                role: "assistant",
                content: answer
            });

            addMessage(answer, "assistant");

            // General AI does not deduct credits.
            // Refresh wallet display without charging.

            loadWalletBalance();

        } catch (error) {

            console.error("CREOVA AI error:", error);

            conversation.pop();

            if (thinkingMessage) {
                thinkingMessage.remove();
            }

            addMessage(
                "I'm sorry, I couldn't complete your request.\n\n" +
                error.message +
                "\n\nPlease try again.",
                "assistant"
            );

        } finally {

            isSending = false;

            if (chatSend) chatSend.disabled = false;

            if (homeSend) homeSend.disabled = false;

            chatPrompt?.focus();

        }
    }

    // ==================================================
    // 24. CHAT SEND BUTTON
    // ==================================================

    if (chatSend) {

        chatSend.addEventListener("click", async () => {

            const text = chatPrompt?.value.trim();

            if (!text) return;

            chatPrompt.value = "";

            await sendMessage(text);

        });

    }

    // ==================================================
    // 25. HOME SEND BUTTON
    // ==================================================

    if (homeSend) {

        homeSend.addEventListener("click", async () => {

            const text = homePrompt?.value.trim();

            if (!text) return;

            homePrompt.value = "";

            showView("chatView", "AI Assistant", "assistant");

            await sendMessage(text);

        });

    }

    // ==================================================
    // 26. ENTER KEY TO SEND
    // ==================================================

    function setupEnterToSend(textarea, sendButton) {

        if (!textarea || !sendButton) return;

        textarea.addEventListener("keydown", event => {

            if (
                event.key === "Enter" &&
                !event.shiftKey &&
                !event.isComposing
            ) {

                event.preventDefault();

                sendButton.click();

            }

        });

    }

    setupEnterToSend(chatPrompt, chatSend);

    setupEnterToSend(homePrompt, homeSend);

    // ==================================================
    // 27. NEW CHAT
    // ==================================================

    if (newChat) {

        newChat.addEventListener("click", () => {

            conversation = [];

            if (chatMessages) {
                chatMessages.innerHTML = "";
            }

            if (chatPrompt) {
                chatPrompt.value = "";
            }

            if (homePrompt) {
                homePrompt.value = "";
            }

            showView("chatView", "AI Assistant", "assistant");

            if (chatPrompt) {
                chatPrompt.focus();
            }

        });

    }

    // ==================================================
    // 28. QUICK PROMPT SUGGESTIONS
    // ==================================================

    document.querySelectorAll(".suggestion").forEach(button => {

        button.addEventListener("click", async () => {

            const prompt = button.dataset.prompt;

            if (!prompt) return;

            showView("chatView", "AI Assistant", "assistant");

            await sendMessage(prompt);

        });

    });

    // ==================================================
    // 29. FILE NAME DISPLAY
    // ==================================================

    function setupFileInput(inputId, displayId) {

        const input = document.getElementById(inputId);

        const display = document.getElementById(displayId);

        if (!input || !display) return;

        input.addEventListener("change", () => {

            const file = input.files?.[0];

            display.textContent = file
                ? file.name
                : "";

        });

    }

    setupFileInput("homeFile", "homeFileName");

    setupFileInput("chatFile", "chatFileName");

    // ==================================================
    // 30. VOICE INPUT
    // ==================================================

    function setupVoiceInput(buttonId, textareaId) {

        const button = document.getElementById(buttonId);

        const textarea = document.getElementById(textareaId);

        if (!button || !textarea) return;

        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        if (!SpeechRecognition) {

            button.addEventListener("click", () => {

                notify(
                    "Voice input is not supported by this browser. " +
                    "Please try a supported browser."
                );

            });

            return;
        }

        const recognition = new SpeechRecognition();

        recognition.lang = "en-NG";

        recognition.continuous = false;

        recognition.interimResults = false;

        button.addEventListener("click", () => {

            try {

                recognition.start();

                button.classList.add("listening");

            } catch (error) {

                console.warn("Voice recognition:", error);

            }

        });

        recognition.onresult = event => {

            const transcript =
                event.results[0][0].transcript;

            textarea.value =
                textarea.value.trim()
                    ? textarea.value.trim() + " " + transcript
                    : transcript;

        };

        recognition.onerror = event => {

            console.error("Voice input error:", event.error);

            button.classList.remove("listening");

        };

        recognition.onend = () => {

            button.classList.remove("listening");

        };

    }

    setupVoiceInput("homeVoice", "homePrompt");

    setupVoiceInput("chatVoice", "chatPrompt");

    // ==================================================
    // 31. AUTHENTICATION STATE CHANGES
    // ==================================================

    supabaseClient.auth.onAuthStateChange(
        (event, session) => {

            if (event === "SIGNED_OUT") {

                window.location.replace("index.html");

            }

        }
    );

    // ==================================================
    // 32. START WORKSPACE
    // ==================================================

    const authenticated = await initializeAuthentication();

    if (!authenticated) return;

    await Promise.all([
        loadUserProfile(),
        loadWalletBalance(),
        loadWalletTransactions()
    ]);

    showView("homeView", "AI Home", "home");

    console.log(
        "CREOVA AI workspace initialized successfully."
    );

});
