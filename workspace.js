// ============================================================
// CREOVA AI — COMPLETE WORKSPACE APPLICATION
// Version 2.3
// Account Settings + Credit Purchase Navigation
// Worldwide Awareness + Live Source Citations
// Create Without Limits.
// ============================================================

document.addEventListener("DOMContentLoaded", async () => {
    "use strict";

    // ========================================================
    // 1. CONFIGURATION AND SUPABASE INITIALIZATION
    // ========================================================

    const config = window.CREOVA_CONFIG;

    if (
        !config ||
        !config.SUPABASE_URL ||
        !config.SUPABASE_PUBLISHABLE_KEY ||
        !window.supabase
    ) {
        console.error("CREOVA AI: Supabase configuration is missing.");
        alert("CREOVA AI could not load its connection settings.");
        return;
    }

    const supabaseClient = window.supabase.createClient(
        config.SUPABASE_URL.trim(),
        config.SUPABASE_PUBLISHABLE_KEY.trim()
    );

    const LOGIN_PAGE = "login.html";
    const HOME_PAGE = "index.html";
    const PRICING_PAGE = "pricing.html";

    // ========================================================
    // 2. HTML ELEMENT REFERENCES
    // ========================================================

    const $ = (id) => document.getElementById(id);

    const elements = {
        homeView: $("homeView"),
        chatView: $("chatView"),
        studioView: $("studioView"),
        settingsView: $("settingsView"),
        walletView: $("walletView"),
        aboutView: $("aboutView"),

        chatMessages: $("chatMessages"),

        chatPrompt: $("chatPrompt"),
        homePrompt: $("homePrompt"),

        chatSend: $("chatSend"),
        homeSend: $("homeSend"),

        homeFile: $("homeFile"),
        chatFile: $("chatFile"),

        homeFileName: $("homeFileName"),
        chatFileName: $("chatFileName"),

        homeVoice: $("homeVoice"),
        chatVoice: $("chatVoice"),

        walletButton: $("walletButton"),
        walletButtonSidebar: $("walletButtonSidebar"),

        walletBalance: $("walletBalance"),
        walletPageBalance: $("walletPageBalance"),
        walletTransactions: $("walletTransactions"),
        refreshWallet: $("refreshWallet"),

        breadcrumbTitle: $("breadcrumbTitle"),

        menuButton: $("menuButton"),
        closeSidebar: $("closeSidebar"),
        mobileOverlay: $("mobileOverlay"),
        sidebar: $("sidebar"),

        studioPageTitle: $("studioPageTitle"),
        studioPageDescription: $("studioPageDescription"),
        studioPageIcon: $("studioPageIcon"),

        backHome: $("backHome"),
        newChat: $("newChat"),

        profileAvatar: $("profileAvatar"),

        settingsButton: $("settingsButton"),
        settingsUpgrade: $("settingsUpgrade"),
        upgradeButton: $("upgradeButton"),

        // Account Settings
        settingsBack: $("settingsBack"),

        accountCustomerId: $("accountCustomerId"),
        accountEmail: $("accountEmail"),
        accountFullName: $("accountFullName"),

        saveProfileButton: $("saveProfileButton"),
        profileStatus: $("profileStatus"),

        newAccountPassword: $("newAccountPassword"),
        confirmAccountPassword: $("confirmAccountPassword"),

        changePasswordButton: $("changePasswordButton"),
        passwordStatus: $("passwordStatus"),

        settingsWalletButton: $("settingsWalletButton"),
        settingsLogoutButton: $("settingsLogoutButton"),

        logoutButton: $("logoutButton")
    };

    // ========================================================
    // 3. APPLICATION STATE
    // ========================================================

    let currentUser = null;
    let currentWalletBalance = 0;

    let conversation = [];
    let isSending = false;

    let currentView = "homeView";

    // Remember where the customer came from before
    // opening Account Settings.
    let settingsReturnView = "homeView";
    let settingsReturnTitle = "AI Home";
    let settingsReturnActiveKey = "home";

    let currentActiveKey = "home";

    // ========================================================
    // 4. WORLDWIDE CUSTOMER SETTINGS
    // ========================================================

    function getCustomerTimezone() {
        try {
            return Intl.DateTimeFormat()
                .resolvedOptions()
                .timeZone || "UTC";

        } catch (error) {
            console.warn(
                "CREOVA AI: Could not detect timezone.",
                error
            );

            return "UTC";
        }
    }

    function getCustomerLocale() {
        try {
            return navigator.language || "en";

        } catch (error) {
            console.warn(
                "CREOVA AI: Could not detect browser language.",
                error
            );

            return "en";
        }
    }

    const CUSTOMER_TIMEZONE = getCustomerTimezone();
    const CUSTOMER_LOCALE = getCustomerLocale();

    function getCustomerTimeContext() {
        return {
            timezone: CUSTOMER_TIMEZONE,
            locale: CUSTOMER_LOCALE
        };
    }

    console.log(
        "CREOVA AI customer timezone:",
        CUSTOMER_TIMEZONE
    );

    console.log(
        "CREOVA AI customer language:",
        CUSTOMER_LOCALE
    );

    // ========================================================
    // 5. GENERAL HELPERS
    // ========================================================

    function notify(message) {
        alert(message);
    }

    function formatCredits(amount) {
        const number = Number(amount);

        return Number.isFinite(number)
            ? number.toLocaleString("en-US")
            : "0";
    }

    function formatDate(value) {
        if (!value) return "Date unavailable";

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) {
            return "Date unavailable";
        }

        try {
            return new Intl.DateTimeFormat(CUSTOMER_LOCALE, {
                timeZone: CUSTOMER_TIMEZONE,
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            }).format(date);

        } catch (error) {
            console.warn(
                "CREOVA AI: Date formatting fallback.",
                error
            );

            return date.toLocaleString();
        }
    }

    function formatSourceDate(value) {
        if (!value) return "";

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) {
            return "";
        }

        try {
            return new Intl.DateTimeFormat(CUSTOMER_LOCALE, {
                timeZone: CUSTOMER_TIMEZONE,
                year: "numeric",
                month: "short",
                day: "numeric"
            }).format(date);

        } catch (error) {
            console.warn(
                "CREOVA AI: Source date formatting issue.",
                error
            );

            return date.toLocaleDateString();
        }
    }

    function setText(element, value) {
        if (element) {
            element.textContent = value;
        }
    }

    function setLoading(button, loading, originalText) {
        if (!button) return;

        button.disabled = loading;

        button.textContent = loading
            ? "Please wait..."
            : originalText;
    }

    function setStatus(element, message, isError = false) {
        if (!element) return;

        element.textContent = message;

        element.style.color = isError
            ? "#ef4444"
            : "#16a34a";
    }

    // ========================================================
    // 6. AUTHENTICATION
    // ========================================================

    async function initializeAuthentication() {
        try {
            const {
                data,
                error
            } = await supabaseClient.auth.getSession();

            if (error) {
                console.error("Authentication error:", error);

                window.location.replace(LOGIN_PAGE);

                return false;
            }

            if (!data.session) {
                window.location.replace(LOGIN_PAGE);

                return false;
            }

            currentUser = data.session.user;

            return true;

        } catch (error) {
            console.error(
                "Session initialization failed:",
                error
            );

            window.location.replace(LOGIN_PAGE);

            return false;
        }
    }

    async function logout() {
        if (!confirm("Are you sure you want to log out?")) {
            return;
        }

        try {
            const { error } = await supabaseClient.auth.signOut();

            if (error) {
                throw error;
            }

            window.location.replace(HOME_PAGE);

        } catch (error) {
            console.error("Logout error:", error);

            notify(
                "Unable to log out right now. Please try again."
            );
        }
    }

    // ========================================================
    // 7. USER PROFILE
    // ========================================================

    function getUserDisplayName() {
        return (
            currentUser?.user_metadata?.full_name ||
            currentUser?.email?.split("@")[0] ||
            "User"
        );
    }

    function updateProfileAvatar(name) {
        if (!elements.profileAvatar) return;

        const cleanName = String(name || "User").trim();

        elements.profileAvatar.textContent =
            cleanName.charAt(0).toUpperCase() || "U";

        elements.profileAvatar.title = cleanName;
    }

    async function loadUserProfile() {
        if (!currentUser) return;

        let fullName = getUserDisplayName();

        try {
            const { data, error } = await supabaseClient
                .from("profiles")
                .select("full_name")
                .eq("id", currentUser.id)
                .maybeSingle();

            if (error) {
                console.warn(
                    "Profile loading issue:",
                    error.message
                );

            } else if (data?.full_name) {
                fullName = data.full_name;
            }

        } catch (error) {
            console.error("Profile loading error:", error);
        }

        updateProfileAvatar(fullName);

        // Populate Account Settings.
        setText(
            elements.accountCustomerId,
            currentUser.id
        );

        if (elements.accountCustomerId) {
            elements.accountCustomerId.value =
                currentUser.id || "";
        }

        if (elements.accountEmail) {
            elements.accountEmail.value =
                currentUser.email || "";
        }

        if (elements.accountFullName) {
            elements.accountFullName.value =
                fullName === "User" ? "" : fullName;
        }
    }

    // ========================================================
    // 8. SAVE PROFILE CHANGES
    // ========================================================

    async function saveProfileChanges() {
        if (!currentUser) {
            notify("Please sign in again.");
            return;
        }

        const fullName = elements.accountFullName
            ?.value
            .trim();

        if (!fullName) {
            setStatus(
                elements.profileStatus,
                "Please enter your full name.",
                true
            );

            return;
        }

        const button = elements.saveProfileButton;

        setLoading(
            button,
            true,
            "Save Profile Changes"
        );

        setStatus(
            elements.profileStatus,
            "Saving your profile..."
        );

        try {
            // Save the customer's name in the profiles table.
            const { error: profileError } = await supabaseClient
                .from("profiles")
                .upsert(
                    {
                        id: currentUser.id,
                        full_name: fullName
                    },
                    {
                        onConflict: "id"
                    }
                );

            if (profileError) {
                throw profileError;
            }

            // Also update Supabase authentication metadata.
            const { error: metadataError } =
                await supabaseClient.auth.updateUser({
                    data: {
                        full_name: fullName
                    }
                });

            if (metadataError) {
                console.warn(
                    "Profile metadata update warning:",
                    metadataError.message
                );
            }

            updateProfileAvatar(fullName);

            setStatus(
                elements.profileStatus,
                "Your profile has been updated successfully."
            );

        } catch (error) {
            console.error("Profile update error:", error);

            setStatus(
                elements.profileStatus,
                error.message ||
                "Unable to save your profile. Please try again.",
                true
            );

        } finally {
            setLoading(
                button,
                false,
                "Save Profile Changes"
            );
        }
    }

    elements.saveProfileButton?.addEventListener(
        "click",
        saveProfileChanges
    );

    // ========================================================
    // 9. UPDATE ACCOUNT PASSWORD
    // ========================================================

    async function changeAccountPassword() {
        if (!currentUser) {
            notify("Please sign in again.");
            return;
        }

        const newPassword =
            elements.newAccountPassword?.value || "";

        const confirmPassword =
            elements.confirmAccountPassword?.value || "";

        if (!newPassword || !confirmPassword) {
            setStatus(
                elements.passwordStatus,
                "Please complete both password fields.",
                true
            );

            return;
        }

        if (newPassword.length < 8) {
            setStatus(
                elements.passwordStatus,
                "Your new password must contain at least 8 characters.",
                true
            );

            return;
        }

        if (newPassword !== confirmPassword) {
            setStatus(
                elements.passwordStatus,
                "The passwords do not match.",
                true
            );

            return;
        }

        const button = elements.changePasswordButton;

        setLoading(
            button,
            true,
            "Update Password"
        );

        setStatus(
            elements.passwordStatus,
            "Updating your password..."
        );

        try {
            const { error } =
                await supabaseClient.auth.updateUser({
                    password: newPassword
                });

            if (error) {
                throw error;
            }

            if (elements.newAccountPassword) {
                elements.newAccountPassword.value = "";
            }

            if (elements.confirmAccountPassword) {
                elements.confirmAccountPassword.value = "";
            }

            setStatus(
                elements.passwordStatus,
                "Your password has been updated successfully."
            );

        } catch (error) {
            console.error("Password update error:", error);

            setStatus(
                elements.passwordStatus,
                error.message ||
                "Unable to update your password. Please try again.",
                true
            );

        } finally {
            setLoading(
                button,
                false,
                "Update Password"
            );
        }
    }

    elements.changePasswordButton?.addEventListener(
        "click",
        changeAccountPassword
    );

    // ========================================================
    // 10. CUSTOMER WALLET
    // ========================================================

    function displayWalletBalance(balance) {
        currentWalletBalance = Number(balance || 0);

        const formatted = formatCredits(
            currentWalletBalance
        );

        setText(elements.walletBalance, formatted);

        setText(
            elements.walletPageBalance,
            formatted
        );
    }

    async function loadWalletBalance() {
        if (!currentUser) return;

        setText(elements.walletBalance, "Loading...");

        setText(
            elements.walletPageBalance,
            "Loading..."
        );

        try {
            const { data, error } = await supabaseClient
                .from("credit_wallets")
                .select("balance")
                .eq("user_id", currentUser.id)
                .maybeSingle();

            if (error) {
                throw error;
            }

            displayWalletBalance(data?.balance ?? 0);

        } catch (error) {
            console.error(
                "Wallet loading error:",
                error
            );

            setText(
                elements.walletBalance,
                "Unavailable"
            );

            setText(
                elements.walletPageBalance,
                "Unavailable"
            );
        }
    }

    // ========================================================
    // 11. WALLET TRANSACTION HISTORY
    // ========================================================

    async function loadWalletTransactions() {
        if (!currentUser || !elements.walletTransactions) {
            return;
        }

        elements.walletTransactions.textContent =
            "Loading transactions...";

        try {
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
                .order("created_at", {
                    ascending: false
                })
                .limit(50);

            if (error) {
                throw error;
            }

            if (!data || data.length === 0) {
                elements.walletTransactions.textContent =
                    "You do not have any transactions yet.";

                return;
            }

            elements.walletTransactions.innerHTML = "";

            const list = document.createElement("div");

            list.className = "transaction-list";

            data.forEach(transaction => {
                const row = document.createElement("div");

                row.className = "transaction-row";

                const description = document.createElement("div");

                description.className =
                    "transaction-description";

                const title = document.createElement("strong");

                title.textContent =
                    transaction.description ||
                    transaction.transaction_type ||
                    "Credit transaction";

                const date = document.createElement("small");

                date.textContent = formatDate(
                    transaction.created_at
                );

                description.append(title, date);

                const amountContainer =
                    document.createElement("div");

                amountContainer.className =
                    "transaction-amount";

                const amount = Number(
                    transaction.amount || 0
                );

                const type = String(
                    transaction.transaction_type || ""
                ).toLowerCase();

                const isCredit =
                    amount > 0 ||
                    type.includes("purchase") ||
                    type.includes("credit") ||
                    type.includes("deposit");

                const amountText =
                    document.createElement("strong");

                amountText.textContent =
                    (isCredit ? "+" : "−") +
                    formatCredits(Math.abs(amount)) +
                    " credits";

                const balance =
                    document.createElement("small");

                balance.textContent =
                    "Balance: " +
                    formatCredits(transaction.balance_after);

                amountContainer.append(
                    amountText,
                    balance
                );

                row.append(
                    description,
                    amountContainer
                );

                list.appendChild(row);
            });

            elements.walletTransactions.appendChild(list);

        } catch (error) {
            console.error(
                "Transaction history error:",
                error
            );

            elements.walletTransactions.textContent =
                "Unable to load transaction history. Please try again.";
        }
    }

    // ========================================================
    // 12. BUY CREDITS — WALLET PURCHASE NAVIGATION
    // ========================================================

    function openCreditPackages() {
        // Customers select a credit package on the pricing page.
        // Actual payment confirmation and credit allocation
        // must be handled securely by the payment backend.

        window.location.href = PRICING_PAGE;
    }

    function createWalletPurchaseButton() {
        if (!elements.walletView) return;

        // Do not create another button if one already exists.
        if ($("buyCreditsButton")) {
            return;
        }

        const walletCard =
            elements.walletPageBalance?.closest(".wallet-card");

        if (!walletCard) {
            console.warn(
                "CREOVA AI: Wallet card not found. " +
                "Buy Credits button was not inserted."
            );

            return;
        }

        const button = document.createElement("button");

        button.type = "button";
        button.id = "buyCreditsButton";
        button.className = "send-button";

        button.textContent = "＋ Buy Credits";

        button.title = "Purchase more CREOVA AI credits";

        button.addEventListener(
            "click",
            openCreditPackages
        );

        // Place the purchase button before the refresh button.
        if (elements.refreshWallet) {
            walletCard.insertBefore(
                button,
                elements.refreshWallet
            );
        } else {
            walletCard.appendChild(button);
        }
    }

    // ========================================================
    // 13. REFRESH WALLET
    // ========================================================

    async function refreshWalletData() {
        const button = elements.refreshWallet;

        if (button) {
            button.disabled = true;
            button.textContent = "Refreshing...";
        }

        try {
            await Promise.all([
                loadWalletBalance(),
                loadWalletTransactions()
            ]);

        } finally {
            if (button) {
                button.disabled = false;
                button.textContent = "↻ Refresh Wallet";
            }
        }
    }

    // ========================================================
    // 14. ALL 23 SPECIALIST STUDIOS
    // ========================================================

    const studioInformation = {
        website: {
            title: "Website Creator",
            icon: "▣",
            description:
                "Plan, design and build professional websites and web experiences."
        },

        websiteBuilder: {
            title: "Website Builder Studio",
            icon: "🌐",
            description:
                "Create website layouts, pages, components and complete web experiences."
        },

        content: {
            title: "Content Studio",
            icon: "✎",
            description:
                "Create captions, scripts, articles, campaigns and engaging content."
        },

        social: {
            title: "Social Media Manager",
            icon: "📱",
            description:
                "Plan social media strategies, content calendars and platform campaigns."
        },

        business: {
            title: "Business Assistant",
            icon: "◈",
            description:
                "Develop business ideas, plans, strategies and growth opportunities."
        },

        design: {
            title: "Design Studio",
            icon: "✧",
            description:
                "Explore branding, visual concepts, layouts and creative designs."
        },

        image: {
            title: "Image Creation Studio",
            icon: "🖼",
            description:
                "Create and develop visual concepts using specialist image-generation tools."
        },

        video: {
            title: "Video Creation Studio",
            icon: "🎬",
            description:
                "Plan and create videos, scenes, scripts and visual storytelling."
        },

        writing: {
            title: "Writing Studio",
            icon: "▤",
            description:
                "Write, edit and improve professional documents, stories and communications."
        },

        coding: {
            title: "Coding Studio",
            icon: "⌘",
            description:
                "Learn programming, build applications and solve software development problems."
        },

        documents: {
            title: "Documents Studio",
            icon: "▧",
            description:
                "Create, organise, understand and work with documents."
        },

        presentation: {
            title: "Presentation Studio",
            icon: "▥",
            description:
                "Plan and create clear, professional presentations."
        },

        study: {
            title: "Study Studio",
            icon: "◉",
            description:
                "Understand difficult topics, practise questions and improve learning."
        },

        research: {
            title: "Research Studio",
            icon: "🔎",
            description:
                "Explore topics, organise research and develop evidence-based reports."
        },

        data: {
            title: "Data Analysis Studio",
            icon: "📊",
            description:
                "Explore datasets, calculate results and understand information."
        },

        voice: {
            title: "Voice Studio",
            icon: "🎙",
            description:
                "Work with voice, audio, speech and related creative tools."
        },

        language: {
            title: "Language Learning Studio",
            icon: "🌍",
            description:
                "Learn languages through vocabulary, grammar, pronunciation, listening and conversation."
        },

        career: {
            title: "Career Studio",
            icon: "💼",
            description:
                "Explore career opportunities, improve CVs and prepare professional applications."
        },

        interview: {
            title: "AI Interview Coach",
            icon: "🎯",
            description:
                "Practise interviews and receive feedback on your answers."
        },

        finance: {
            title: "Personal Finance Learning",
            icon: "💰",
            description:
                "Learn about budgeting, saving, debt, interest and financial planning."
        },

        meeting: {
            title: "Meeting Assistant",
            icon: "📝",
            description:
                "Organise meeting notes, decisions, summaries and action items."
        },

        app: {
            title: "App Planner Studio",
            icon: "📲",
            description:
                "Turn application ideas into structured plans, features and development roadmaps."
        },

        productivity: {
            title: "Personal Productivity Studio",
            icon: "⚡",
            description:
                "Organise tasks, manage priorities and build productive routines."
        }
    };

    // ========================================================
    // 15. WORKSPACE NAVIGATION
    // ========================================================

    function closeMobileSidebar() {
        elements.sidebar?.classList.remove("open");

        elements.mobileOverlay?.classList.remove("active");
    }

    function showView(viewId, title, activeKey = null) {
        const allViews = [
            elements.homeView,
            elements.chatView,
            elements.studioView,
            elements.settingsView,
            elements.walletView,
            elements.aboutView
        ];

        allViews.forEach(view => {
            view?.classList.remove("active-view");
        });

        const selectedView = $(viewId);

        if (!selectedView) {
            console.warn(
                "CREOVA AI: View not found:",
                viewId
            );

            return;
        }

        selectedView.classList.add("active-view");

        currentView = viewId;

        currentActiveKey = activeKey;

        setText(
            elements.breadcrumbTitle,
            title
        );

        document.querySelectorAll("[data-view]").forEach(button => {
            button.classList.toggle(
                "active",
                Boolean(activeKey) &&
                button.dataset.view === activeKey
            );
        });

        if (window.innerWidth <= 768) {
            closeMobileSidebar();
        }
    }

    function openStudio(studioKey) {
        const studio = studioInformation[studioKey];

        if (!studio) return;

        setText(
            elements.studioPageTitle,
            studio.title
        );

        setText(
            elements.studioPageDescription,
            studio.description
        );

        setText(
            elements.studioPageIcon,
            studio.icon
        );

        showView(
            "studioView",
            studio.title,
            studioKey
        );
    }

    function navigate(viewKey) {
        if (studioInformation[viewKey]) {
            openStudio(viewKey);
            return;
        }

        if (viewKey === "home") {
            showView(
                "homeView",
                "AI Home",
                "home"
            );

            return;
        }

        if (viewKey === "assistant") {
            showView(
                "chatView",
                "AI Assistant",
                "assistant"
            );

            return;
        }

        if (viewKey === "about" && elements.aboutView) {
            showView(
                "aboutView",
                "About CREOVA AI",
                "about"
            );

            return;
        }

        if (viewKey === "settings") {
            // Remember the previous page so Back works correctly.
            if (currentView !== "settingsView") {
                settingsReturnView = currentView;

                settingsReturnTitle =
                    elements.breadcrumbTitle?.textContent ||
                    "AI Home";

                settingsReturnActiveKey = currentActiveKey;
            }

            showView(
                "settingsView",
                "Account Settings"
            );

            return;
        }

        if (viewKey === "wallet") {
            showView(
                "walletView",
                "My Wallet"
            );

            refreshWalletData();

            return;
        }
    }

    document.querySelectorAll("[data-view]").forEach(button => {
        button.addEventListener("click", () => {
            navigate(button.dataset.view);
        });
    });

    elements.backHome?.addEventListener("click", () => {
        navigate("home");
    });

    // ========================================================
    // 16. ACCOUNT SETTINGS BACK BUTTON
    // ========================================================

    elements.settingsBack?.addEventListener("click", () => {
        const previousView = $(settingsReturnView);

        if (previousView) {
            showView(
                settingsReturnView,
                settingsReturnTitle,
                settingsReturnActiveKey
            );

        } else {
            navigate("home");
        }
    });

    // ========================================================
    // 17. WALLET NAVIGATION
    // ========================================================

    elements.walletButton?.addEventListener("click", () => {
        navigate("wallet");
    });

    elements.walletButtonSidebar?.addEventListener("click", () => {
        navigate("wallet");
    });

    elements.settingsWalletButton?.addEventListener(
        "click",
        () => {
            navigate("wallet");
        }
    );

    elements.refreshWallet?.addEventListener(
        "click",
        refreshWalletData
    );

    // ========================================================
    // 18. SETTINGS AND CREDIT PACKAGES
    // ========================================================

    elements.settingsButton?.addEventListener("click", () => {
        navigate("settings");
    });

    elements.upgradeButton?.addEventListener(
        "click",
        openCreditPackages
    );

    elements.settingsUpgrade?.addEventListener(
        "click",
        openCreditPackages
    );

    // ========================================================
    // 19. LOGOUT BUTTONS
    // ========================================================

    elements.logoutButton?.addEventListener(
        "click",
        logout
    );

    elements.settingsLogoutButton?.addEventListener(
        "click",
        logout
    );

    // ========================================================
    // 20. MOBILE SIDEBAR
    // ========================================================

    elements.menuButton?.addEventListener("click", () => {
        elements.sidebar?.classList.add("open");

        elements.mobileOverlay?.classList.add("active");
    });

    elements.closeSidebar?.addEventListener(
        "click",
        closeMobileSidebar
    );

    elements.mobileOverlay?.addEventListener(
        "click",
        closeMobileSidebar
    );

    // ========================================================
    // 21. LIVE SOURCE VALIDATION AND DISPLAY
    // ========================================================

    function getSafeSourceUrl(value) {
        if (
            typeof value !== "string" ||
            !value.trim()
        ) {
            return null;
        }

        try {
            const url = new URL(value.trim());

            if (
                url.protocol !== "https:" &&
                url.protocol !== "http:"
            ) {
                return null;
            }

            return url.href;

        } catch (error) {
            return null;
        }
    }

    function normalizeSources(sources) {
        if (!Array.isArray(sources)) {
            return [];
        }

        return sources
            .map(source => {
                if (
                    !source ||
                    typeof source !== "object"
                ) {
                    return null;
                }

                const url = getSafeSourceUrl(source.url);

                if (!url) {
                    return null;
                }

                const title =
                    typeof source.title === "string" &&
                    source.title.trim()
                        ? source.title.trim()
                        : new URL(url).hostname;

                const publishedAt =
                    typeof source.published_at === "string"
                        ? source.published_at
                        : "";

                const snippet =
                    typeof source.snippet === "string"
                        ? source.snippet.trim()
                        : "";

                return {
                    title,
                    url,
                    publishedAt,
                    snippet
                };
            })
            .filter(Boolean);
    }

    function addSourceLinks(message, sources) {
        const safeSources = normalizeSources(sources);

        if (!safeSources.length) {
            return;
        }

        const sourceContainer =
            document.createElement("div");

        sourceContainer.className = "creova-sources";

        const heading =
            document.createElement("strong");

        heading.className = "creova-sources-heading";

        heading.textContent = "Sources";

        sourceContainer.appendChild(heading);

        const sourceList =
            document.createElement("div");

        sourceList.className = "creova-source-list";

        safeSources.forEach((source, index) => {
            const sourceItem =
                document.createElement("div");

            sourceItem.className = "creova-source-item";

            const sourceLink =
                document.createElement("a");

            sourceLink.className = "creova-source-link";

            sourceLink.href = source.url;

            sourceLink.target = "_blank";

            sourceLink.rel = "noopener noreferrer";

            sourceLink.textContent =
                `${index + 1}. ${source.title}`;

            sourceItem.appendChild(sourceLink);

            const sourceDetails = [];

            const publicationDate =
                formatSourceDate(source.publishedAt);

            if (publicationDate) {
                sourceDetails.push(publicationDate);
            }

            try {
                sourceDetails.push(
                    new URL(source.url).hostname
                );

            } catch (error) {
                // The URL has already been validated.
            }

            if (sourceDetails.length) {
                const metadata =
                    document.createElement("small");

                metadata.className = "creova-source-date";

                metadata.textContent =
                    sourceDetails.join(" · ");

                sourceItem.appendChild(metadata);
            }

            if (source.snippet) {
                const snippet =
                    document.createElement("p");

                snippet.className = "creova-source-snippet";

                snippet.textContent = source.snippet;

                sourceItem.appendChild(snippet);
            }

            sourceList.appendChild(sourceItem);
        });

        sourceContainer.appendChild(sourceList);

        message.appendChild(sourceContainer);
    }

    // ========================================================
    // 22. CHAT MESSAGE DISPLAY
    // ========================================================

    function addMessage(text, sender, sources = []) {
        if (!elements.chatMessages) return;

        const message = document.createElement("div");

        message.className =
            sender === "user"
                ? "message user-message"
                : "message assistant-message";

        const paragraph = document.createElement("p");

        paragraph.textContent = String(text);

        message.appendChild(paragraph);

        if (
            sender !== "user" &&
            Array.isArray(sources)
        ) {
            addSourceLinks(message, sources);
        }

        elements.chatMessages.appendChild(message);

        elements.chatMessages.scrollTop =
            elements.chatMessages.scrollHeight;
    }

    function showThinkingMessage() {
        if (!elements.chatMessages) return null;

        const message = document.createElement("div");

        message.className = "message assistant-message";

        message.id = "creovaThinking";

        const paragraph = document.createElement("p");

        paragraph.textContent =
            "CREOVA AI is thinking...";

        message.appendChild(paragraph);

        elements.chatMessages.appendChild(message);

        elements.chatMessages.scrollTop =
            elements.chatMessages.scrollHeight;

        return message;
    }

    // ========================================================
    // 23. EDGE FUNCTION ERROR HANDLING
    // ========================================================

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
                    "Could not parse AI error:",
                    parseError
                );
            }
        }

        return error?.message ||
            "An unexpected AI service error occurred.";
    }

    // ========================================================
    // 24. GENERAL AI — FREE CONVERSATION
    // ========================================================

    async function sendMessage(text) {
        text = String(text || "").trim();

        if (!text || isSending) return;

        if (!currentUser) {
            notify("Please sign in again to continue.");

            window.location.replace(LOGIN_PAGE);

            return;
        }

        isSending = true;

        if (elements.chatSend) {
            elements.chatSend.disabled = true;
        }

        if (elements.homeSend) {
            elements.homeSend.disabled = true;
        }

        const userMessage = {
            role: "user",
            content: text
        };

        conversation.push(userMessage);

        addMessage(text, "user");

        const thinkingMessage = showThinkingMessage();

        try {
            // IMPORTANT:
            // General AI is FREE.
            // No credit deduction happens here.
            // Never call charge_ai_credits from this function.

            const timeContext = getCustomerTimeContext();

            const { data, error } =
                await supabaseClient.functions.invoke(
                    "creova-general-ai",
                    {
                        body: {
                            messages: conversation,

                            timezone: timeContext.timezone,

                            locale: timeContext.locale
                        }
                    }
                );

            if (thinkingMessage) {
                thinkingMessage.remove();
            }

            if (error) {
                const message =
                    await getFunctionError(error, data);

                throw new Error(message);
            }

            if (data?.error) {
                throw new Error(data.error);
            }

            if (
                !data?.success ||
                typeof data.answer !== "string"
            ) {
                throw new Error(
                    "CREOVA AI could not produce a response. Please try again."
                );
            }

            const answer = data.answer;

            const sources = normalizeSources(data.sources);

            conversation.push({
                role: "assistant",
                content: answer
            });

            addMessage(
                answer,
                "assistant",
                sources
            );

            // General AI never deducts credits.
            // Refresh only displays the existing wallet balance.

            loadWalletBalance();

        } catch (error) {
            console.error(
                "CREOVA AI request failed:",
                error
            );

            if (thinkingMessage) {
                thinkingMessage.remove();
            }

            conversation.pop();

            addMessage(
                "I'm sorry, I couldn't complete your request.\n\n" +
                error.message +
                "\n\nPlease try again.",
                "assistant"
            );

        } finally {
            isSending = false;

            if (elements.chatSend) {
                elements.chatSend.disabled = false;
            }

            if (elements.homeSend) {
                elements.homeSend.disabled = false;
            }

            elements.chatPrompt?.focus();
        }
    }

    // ========================================================
    // 25. CHAT SEND BUTTON
    // ========================================================

    elements.chatSend?.addEventListener("click", async () => {
        const text = elements.chatPrompt?.value.trim();

        if (!text) return;

        elements.chatPrompt.value = "";

        await sendMessage(text);
    });

    // ========================================================
    // 26. HOME SEND BUTTON
    // ========================================================

    elements.homeSend?.addEventListener("click", async () => {
        const text = elements.homePrompt?.value.trim();

        if (!text) return;

        elements.homePrompt.value = "";

        navigate("assistant");

        await sendMessage(text);
    });

    // ========================================================
    // 27. ENTER KEY TO SEND
    // ========================================================

    function setupEnterToSend(textarea, button) {
        if (!textarea || !button) return;

        textarea.addEventListener("keydown", event => {
            if (
                event.key === "Enter" &&
                !event.shiftKey &&
                !event.isComposing
            ) {
                event.preventDefault();

                button.click();
            }
        });
    }

    setupEnterToSend(
        elements.chatPrompt,
        elements.chatSend
    );

    setupEnterToSend(
        elements.homePrompt,
        elements.homeSend
    );

    // ========================================================
    // 28. NEW CHAT
    // ========================================================

    elements.newChat?.addEventListener("click", () => {
        if (isSending) {
            notify(
                "Please wait for the current response to finish."
            );

            return;
        }

        conversation = [];

        if (elements.chatMessages) {
            elements.chatMessages.innerHTML = "";
        }

        if (elements.chatPrompt) {
            elements.chatPrompt.value = "";
        }

        if (elements.homePrompt) {
            elements.homePrompt.value = "";
        }

        navigate("assistant");

        elements.chatPrompt?.focus();
    });

    // ========================================================
    // 29. QUICK PROMPT SUGGESTIONS
    // ========================================================

    document.querySelectorAll(".suggestion").forEach(button => {
        button.addEventListener("click", async () => {
            const prompt = button.dataset.prompt;

            if (!prompt) return;

            navigate("assistant");

            await sendMessage(prompt);
        });
    });

    // ========================================================
    // 30. FILE ATTACHMENT DISPLAY
    // ========================================================

    function setupFileInput(input, display) {
        if (!input || !display) return;

        input.addEventListener("change", () => {
            const file = input.files?.[0];

            display.textContent =
                file ? file.name : "";
        });
    }

    setupFileInput(
        elements.homeFile,
        elements.homeFileName
    );

    setupFileInput(
        elements.chatFile,
        elements.chatFileName
    );

    // File names are displayed, but file contents are not
    // currently uploaded or analysed by General AI.
    // Do not silently pretend file analysis is available.

    // ========================================================
    // 31. VOICE INPUT — WORLDWIDE BROWSER LANGUAGE
    // ========================================================

    function setupVoiceInput(button, textarea) {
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

        recognition.lang = CUSTOMER_LOCALE;

        recognition.continuous = false;

        recognition.interimResults = false;

        button.addEventListener("click", () => {
            try {
                recognition.start();

                button.classList.add("listening");

            } catch (error) {
                console.warn(
                    "Voice recognition:",
                    error
                );
            }
        });

        recognition.onresult = event => {
            const transcript =
                event.results[0][0].transcript;

            textarea.value = textarea.value.trim()
                ? textarea.value.trim() + " " + transcript
                : transcript;
        };

        recognition.onerror = event => {
            console.error(
                "Voice input error:",
                event.error
            );

            button.classList.remove("listening");
        };

        recognition.onend = () => {
            button.classList.remove("listening");
        };
    }

    setupVoiceInput(
        elements.homeVoice,
        elements.homePrompt
    );

    setupVoiceInput(
        elements.chatVoice,
        elements.chatPrompt
    );

    // ========================================================
    // 32. AUTHENTICATION STATE CHANGES
    // ========================================================

    supabaseClient.auth.onAuthStateChange(
        (event, session) => {
            if (
                event === "SIGNED_OUT" ||
                !session
            ) {
                window.location.replace(LOGIN_PAGE);
            }
        }
    );

    // ========================================================
    // 33. INITIALIZE WORKSPACE
    // ========================================================

    const authenticated =
        await initializeAuthentication();

    if (!authenticated) return;

    // Create the wallet purchase button.
    createWalletPurchaseButton();

    // Load the customer's account and wallet information.
    await Promise.all([
        loadUserProfile(),
        loadWalletBalance(),
        loadWalletTransactions()
    ]);

    navigate("home");

    console.log(
        "CREOVA AI workspace initialized successfully."
    );

    console.log(
        "Registered specialist studios:",
        Object.keys(studioInformation).length
    );

    console.log(
        "Worldwide awareness initialized:",
        CUSTOMER_TIMEZONE,
        CUSTOMER_LOCALE
    );

    console.log(
        "Live source citation display initialized."
    );

    console.log(
        "Account Settings initialized."
    );

    console.log(
        "Wallet and Buy Credits navigation initialized."
    );

});
