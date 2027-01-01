/* =====================================================
   CREOVA AI — PROFESSIONAL WRITING STUDIO
   Connected to creova-writing-studio Edge Function
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const studio = document.getElementById("writingStudio");
  const config = window.CREOVA_CONFIG;

  if (!studio) {
    console.error("Writing Studio container not found.");
    return;
  }

  if (
    !config ||
    !config.SUPABASE_URL ||
    !config.SUPABASE_PUBLISHABLE_KEY ||
    !window.supabase
  ) {
    studio.innerHTML =
      "<p>CREOVA AI connection is unavailable. Please refresh.</p>";
    return;
  }

  const client = window.supabase.createClient(
    config.SUPABASE_URL.trim(),
    config.SUPABASE_PUBLISHABLE_KEY.trim()
  );

  /* ================= DESIGN ================= */

  const style = document.createElement("style");

  style.textContent = `
    #writingStudio {
      width: 100%;
      color: var(--text-primary, #e8eaf0);
      font-family: inherit;
    }

    #writingStudio .ws-shell {
      max-width: 1050px;
      margin: 0 auto;
    }

    #writingStudio .ws-hero {
      padding: 32px;
      border-radius: 20px;
      background: linear-gradient(135deg,#171b36,#29245a,#40318a);
      margin-bottom: 25px;
    }

    #writingStudio .ws-tag {
      color: #c4b5fd;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 2px;
    }

    #writingStudio .ws-hero h2 {
      font-size: 29px;
      margin: 13px 0;
      color: white;
    }

    #writingStudio .ws-hero p {
      color: #dedbf3;
      line-height: 1.8;
      margin: 0;
    }

    #writingStudio .ws-card {
      padding: 26px;
      border: 1px solid var(--border-color,#34364b);
      border-radius: 17px;
      background: var(--card-bg,#171827);
      margin-bottom: 23px;
    }

    #writingStudio .ws-card h3 {
      margin-top: 0;
    }

    #writingStudio .ws-grid {
      display: grid;
      grid-template-columns: repeat(2,minmax(0,1fr));
      gap: 18px;
    }

    #writingStudio label {
      display: block;
      font-weight: 600;
      margin-bottom: 9px;
    }

    #writingStudio select,
    #writingStudio textarea {
      width: 100%;
      padding: 14px;
      border-radius: 11px;
      border: 1px solid var(--border-color,#44465a);
      background: var(--input-bg,#10111e);
      color: var(--text-primary,#fff);
      font: inherit;
      box-sizing: border-box;
      outline: none;
    }

    #writingStudio textarea {
      min-height: 150px;
      resize: vertical;
      line-height: 1.7;
    }

    #writingStudio select:focus,
    #writingStudio textarea:focus {
      border-color: #9578ff;
      box-shadow: 0 0 0 3px rgba(149,120,255,.12);
    }

    #writingStudio .ws-field {
      margin-bottom: 21px;
    }

    #writingStudio .ws-muted {
      color: var(--text-secondary,#a5a6b5);
      font-size: 13px;
      margin-top: 7px;
      line-height: 1.6;
    }

    #writingStudio .ws-primary {
      border: none;
      border-radius: 11px;
      padding: 15px 25px;
      background: linear-gradient(135deg,#7455e8,#9b65ef);
      color: white;
      font-weight: 700;
      font-size: 15px;
      cursor: pointer;
      transition: opacity .2s;
    }

    #writingStudio .ws-primary:hover {
      opacity: .9;
    }

    #writingStudio .ws-primary:disabled {
      opacity: .6;
      cursor: not-allowed;
    }

    #writingStudio .ws-secondary {
      border: 1px solid var(--border-color,#555);
      border-radius: 9px;
      padding: 11px 17px;
      background: transparent;
      color: inherit;
      cursor: pointer;
      margin: 5px 8px 5px 0;
    }

    #writingStudio .ws-secondary:hover {
      border-color: #9578ff;
    }

    #writingStudio .ws-status {
      margin-top: 17px;
      line-height: 1.7;
      font-size: 14px;
      overflow-wrap: anywhere;
    }

    #writingStudio .ws-success {
      color: #48d597;
    }

    #writingStudio .ws-error {
      color: #ff8585;
    }

    #writingStudio .ws-result {
      min-height: 300px;
      margin-top: 15px;
    }

    #writingStudio .ws-hidden {
      display: none;
    }

    #writingStudio .ws-credit-note {
      padding: 15px;
      border-radius: 11px;
      background: rgba(139,117,245,.10);
      border: 1px solid rgba(139,117,245,.25);
      margin-bottom: 22px;
      line-height: 1.7;
      font-size: 13px;
    }

    @media(max-width:650px) {
      #writingStudio .ws-grid {
        grid-template-columns: 1fr;
      }

      #writingStudio .ws-card {
        padding: 18px;
      }

      #writingStudio .ws-hero {
        padding: 23px;
      }

      #writingStudio .ws-hero h2 {
        font-size: 24px;
      }

      #writingStudio .ws-primary {
        width: 100%;
      }
    }
  `;

  document.head.appendChild(style);

  /* ================= INTERFACE ================= */

  studio.innerHTML = `
    <div class="ws-shell">

      <div class="ws-hero">
        <div class="ws-tag">CREOVA AI • CREATIVE WORKSPACE</div>

        <h2>Writing Studio</h2>

        <p>
          Create exceptional content, refine your ideas and produce
          clear, polished and professional writing with CREOVA AI.
        </p>
      </div>

      <div class="ws-credit-note">
        <strong>✦ Your free writing benefits</strong><br>
        Enjoy 3 free successful generations.
        After your free trials, each new successful generation costs
        10 credits. CREOVA AI will ask for your confirmation before
        charging. Failed generations should not consume trials or credits.
      </div>

      <div class="ws-card">

        <h3>What would you like to create?</h3>

        <p class="ws-muted">
          Choose your writing service and provide the details.
        </p>

        <div class="ws-field">
          <label for="wsTask">Writing task</label>

          <select id="wsTask">
            <option value="generate">Create new content</option>
            <option value="proofread">Proofread and correct</option>
            <option value="rewrite">Rewrite my content</option>
            <option value="improve">Improve my writing</option>
            <option value="summarize">Summarize my content</option>
          </select>
        </div>

        <div class="ws-field">
          <label for="wsInstructions">Your instructions</label>

          <textarea
            id="wsInstructions"
            placeholder="Describe what you want CREOVA AI to write or how you want your content improved..."
          ></textarea>

          <div class="ws-muted">
            Explain your requirements, subject, audience and important details.
          </div>
        </div>

        <div class="ws-field">
          <label for="wsSource">Your existing content</label>

          <textarea
            id="wsSource"
            placeholder="Paste your existing text here when proofreading, rewriting, improving or summarizing..."
          ></textarea>

          <div class="ws-muted">
            Required for proofreading, rewriting, improving and summarizing.
            Leave empty when creating new content.
          </div>
        </div>

        <div class="ws-grid">

          <div class="ws-field">
            <label for="wsTone">Writing tone</label>

            <select id="wsTone">
              <option value="professional">Professional</option>
              <option value="friendly">Friendly</option>
              <option value="persuasive">Persuasive</option>
              <option value="academic">Academic</option>
              <option value="creative">Creative</option>
              <option value="formal">Formal</option>
            </select>
          </div>

          <div class="ws-field">
            <label for="wsLength">Writing length</label>

            <select id="wsLength">
              <option value="Short">Short</option>
              <option value="Medium" selected>Medium</option>
              <option value="Long">Long</option>
            </select>
          </div>

        </div>

        <button
          type="button"
          class="ws-primary"
          id="wsGenerate"
        >
          ✦ Generate Writing
        </button>

        <div
          class="ws-status"
          id="wsStatus"
          aria-live="polite"
        ></div>

      </div>

      <div
        class="ws-card ws-hidden"
        id="wsResultPanel"
      >

        <h3>Your Writing Result</h3>

        <p class="ws-muted">
          Your generated content is ready.
          You can edit the result directly below.
        </p>

        <textarea
          id="wsResult"
          class="ws-result"
          spellcheck="true"
        ></textarea>

        <div style="margin-top:15px">

          <button
            type="button"
            class="ws-secondary"
            id="wsCopy"
          >
            Copy Result
          </button>

          <button
            type="button"
            class="ws-secondary"
            id="wsRegenerate"
          >
            Regenerate
          </button>

        </div>

        <p class="ws-muted">
          Editing your existing result does not start another AI generation.
          Regenerating may use a free trial or cost credits.
        </p>

      </div>

    </div>
  `;

  /* ================= ELEMENTS ================= */

  const get = id => document.getElementById(id);

  const generateButton = get("wsGenerate");
  const status = get("wsStatus");
  const resultPanel = get("wsResultPanel");
  const result = get("wsResult");

  let busy = false;
  let lastRequest = null;

  function setStatus(message, type = "") {
    status.className = "ws-status";

    if (type) {
      status.classList.add("ws-" + type);
    }

    status.textContent = message;
  }

  function requestId() {
    if (window.crypto?.randomUUID) {
      return window.crypto.randomUUID();
    }

    return (
      Date.now() +
      "-" +
      Math.random().toString(36).slice(2)
    );
  }

  /* ================= ERROR HANDLING ================= */

  async function getErrorMessage(error) {
    try {
      const context = error?.context;

      if (context) {
        const response = context.clone
          ? context.clone()
          : context;

        if (typeof response.json === "function") {
          const body = await response.json();

          if (body?.error) return String(body.error);
          if (body?.message) return String(body.message);
        }
      }
    } catch (_) {
      // Use the original error message below.
    }

    return (
      error?.message ||
      "CREOVA AI could not complete your request. Please try again."
    );
  }

  /* ================= WALLET ================= */

  function updateWallet(data) {
    if (data?.remaining_credits === undefined) {
      return;
    }

    const balance = Number(
      data.remaining_credits
    ).toLocaleString("en-US");

    const wallet = document.getElementById("walletBalance");
    const walletPage = document.getElementById("walletPageBalance");

    if (wallet) wallet.textContent = balance;
    if (walletPage) walletPage.textContent = balance;
  }

  /* ================= REQUEST BUILDER ================= */

  function buildRequest() {
    const operation = get("wsTask").value;

    const instructions = get("wsInstructions").value.trim();
    const source = get("wsSource").value.trim();

    if (!instructions && !source) {
      throw new Error(
        "Please enter your instructions or existing content."
      );
    }

    if (operation !== "generate" && !source) {
      throw new Error(
        "Please paste the existing content you want CREOVA AI to work on."
      );
    }

    return {
      operation: operation,

      task: "general writing",

      instructions: instructions,

      prompt: instructions || source,

      text: source || instructions,

      source_text: source,

      tone: get("wsTone").value,

      length: get("wsLength").value,

      request_id: requestId(),

      confirm_paid_generation: false
    };
  }

  /* ================= BACKEND CONNECTION ================= */

  async function invokeWritingFunction(request) {
    const response = await client.functions.invoke(
      "creova-writing-studio",
      {
        body: request
      }
    );

    if (response.error) {
      throw new Error(
        await getErrorMessage(response.error)
      );
    }

    const data = response.data;

    if (data?.error) {
      throw new Error(String(data.error));
    }

    return data || {};
  }

  /* ================= GENERATION ================= */

  async function generateWriting(regenerate = false) {
    if (busy) return;

    let request;

    try {
      if (regenerate && lastRequest) {
        request = {
          ...lastRequest,
          request_id: requestId(),
          confirm_paid_generation: false
        };
      } else {
        request = buildRequest();
      }
    } catch (error) {
      setStatus(error.message, "error");
      return;
    }

    busy = true;

    generateButton.disabled = true;

    generateButton.textContent =
      "CREOVA AI is writing...";

    setStatus(
      "CREOVA AI is preparing your writing. Please wait..."
    );

    try {
      let data = await invokeWritingFunction(request);

      /* PAID GENERATION CONFIRMATION */

      if (data.payment_confirmation_required) {
        const price = Number(
          data.generation_price || 10
        );

        const accepted = window.confirm(
          "Your three free Writing Studio trials have been used. " +
          "The next successful generation costs " +
          price +
          " credits. Continue?"
        );

        if (!accepted) {
          setStatus(
            "Generation cancelled. No credits were deducted."
          );

          return;
        }

        request = {
          ...request,
          confirm_paid_generation: true
        };

        data = await invokeWritingFunction(request);
      }

      /* CHECK RESULT */

      const answer =
        data.answer ||
        data.result ||
        data.output;

      if (!answer || typeof answer !== "string") {
        throw new Error(
          "CREOVA AI did not return a valid writing result."
        );
      }

      result.value = answer;

      resultPanel.classList.remove("ws-hidden");

      lastRequest = {
        ...request,
        confirm_paid_generation: false
      };

      /* USAGE MESSAGE */

      if (data.free_trial_used) {
        setStatus(
          "Writing completed successfully! " +
          "Free trial used. Remaining free trials: " +
          (
            data.free_trials_remaining ??
            "Check your account"
          ),
          "success"
        );

      } else if (Number(data.credits_deducted) > 0) {

        setStatus(
          "Writing completed successfully! " +
          data.credits_deducted +
          " credits deducted.",
          "success"
        );

      } else {

        setStatus(
          "Your writing is ready!",
          "success"
        );
      }

      updateWallet(data);

      resultPanel.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    } catch (error) {
      console.error(
        "CREOVA Writing Studio error:",
        error
      );

      setStatus(
        await getErrorMessage(error),
        "error"
      );

    } finally {
      busy = false;

      generateButton.disabled = false;

      generateButton.textContent =
        "✦ Generate Writing";
    }
  }

  /* ================= BUTTONS ================= */

  generateButton.addEventListener(
    "click",
    () => generateWriting(false)
  );

  get("wsCopy").addEventListener(
    "click",
    async () => {
      if (!result.value.trim()) {
        setStatus(
          "There is no writing to copy."
        );
        return;
      }

      try {
        await navigator.clipboard.writeText(
          result.value
        );

        setStatus(
          "Your writing has been copied successfully!",
          "success"
        );

      } catch (_) {
        result.select();

        setStatus(
          "Select the text and press Ctrl + C to copy it."
        );
      }
    }
  );

  get("wsRegenerate").addEventListener(
    "click",
    () => {
      if (!lastRequest) {
        setStatus(
          "Generate your first result before regenerating."
        );
        return;
      }

      const accepted = window.confirm(
        "Generate another version? This may use a free trial or cost 10 credits."
      );

      if (accepted) {
        generateWriting(true);
      }
    }
  );

});
