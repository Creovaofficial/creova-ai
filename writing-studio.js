/* ==========================================
   CREOVA AI — PROFESSIONAL WRITING STUDIO
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  const studio = document.getElementById("writingStudio");
  const config = window.CREOVA_CONFIG;

  if (!studio) {
    console.error("Writing Studio container not found.");
    return;
  }

  if (!config || !window.supabase) {
    studio.innerHTML = "<p>CREOVA AI connection is unavailable. Please refresh.</p>";
    return;
  }

  const client = window.supabase.createClient(
    config.SUPABASE_URL,
    config.SUPABASE_PUBLISHABLE_KEY
  );

  /* PROFESSIONAL DESIGN */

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
      padding: 30px;
      border-radius: 18px;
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
      font-size: 27px;
      margin: 12px 0;
      color: white;
    }

    #writingStudio .ws-hero p {
      color: #d6d4ed;
      line-height: 1.7;
      margin: 0;
    }

    #writingStudio .ws-card {
      padding: 25px;
      border: 1px solid var(--border-color, #34364b);
      border-radius: 16px;
      background: var(--card-bg, #171827);
      margin-bottom: 22px;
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
      padding: 13px;
      border-radius: 10px;
      border: 1px solid var(--border-color,#44465a);
      background: var(--input-bg,#10111e);
      color: var(--text-primary,#fff);
      font: inherit;
      box-sizing: border-box;
      outline: none;
    }

    #writingStudio textarea {
      min-height: 145px;
      resize: vertical;
      line-height: 1.6;
    }

    #writingStudio select:focus,
    #writingStudio textarea:focus {
      border-color: #8b75f5;
    }

    #writingStudio .ws-field {
      margin-bottom: 20px;
    }

    #writingStudio .ws-muted {
      color: var(--text-secondary,#a5a6b5);
      font-size: 13px;
      margin-top: 7px;
      line-height: 1.5;
    }

    #writingStudio .ws-primary {
      border: none;
      border-radius: 10px;
      padding: 14px 24px;
      background: linear-gradient(135deg,#7455e8,#9b65ef);
      color: white;
      font-weight: 700;
      font-size: 15px;
      cursor: pointer;
    }

    #writingStudio .ws-primary:disabled {
      opacity: .6;
      cursor: not-allowed;
    }

    #writingStudio .ws-secondary {
      border: 1px solid var(--border-color,#555);
      border-radius: 9px;
      padding: 10px 17px;
      background: transparent;
      color: inherit;
      cursor: pointer;
      margin-right: 8px;
    }

    #writingStudio .ws-status {
      margin-top: 16px;
      line-height: 1.6;
      font-size: 14px;
    }

    #writingStudio .ws-result {
      min-height: 260px;
      margin-top: 15px;
    }

    #writingStudio .ws-hidden {
      display: none;
    }

    @media(max-width:650px) {
      #writingStudio .ws-grid {
        grid-template-columns: 1fr;
      }

      #writingStudio .ws-card {
        padding: 17px;
      }

      #writingStudio .ws-hero {
        padding: 22px;
      }
    }
  `;

  document.head.appendChild(style);

  /* WRITING STUDIO INTERFACE */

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

      <div class="ws-card">

        <h3>What would you like to do?</h3>
        <p class="ws-muted">
          Choose the writing service that best matches your task.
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
          <textarea id="wsInstructions"
            placeholder="Tell CREOVA AI what you want it to create or how you want your text improved..."></textarea>
        </div>

        <div class="ws-field">
          <label for="wsSource">Your existing content (optional)</label>
          <textarea id="wsSource"
            placeholder="Paste the text you want CREOVA AI to proofread, rewrite, improve or summarize..."></textarea>
          <div class="ws-muted">
            For new content, you can leave this box empty.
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
              <option value="short">Short</option>
              <option value="medium" selected>Medium</option>
              <option value="long">Long</option>
            </select>
          </div>

        </div>

        <button type="button" class="ws-primary" id="wsGenerate">
          ✦ Generate Writing
        </button>

        <div class="ws-status" id="wsStatus" aria-live="polite"></div>

      </div>

      <div class="ws-card ws-hidden" id="wsResultPanel">

        <h3>Your Writing Result</h3>
        <p class="ws-muted">
          Your generated content is ready. You can edit it below.
        </p>

        <textarea id="wsResult" class="ws-result"></textarea>

        <div style="margin-top:15px">
          <button type="button" class="ws-secondary" id="wsCopy">
            Copy Result
          </button>
          <button type="button" class="ws-secondary" id="wsRegenerate">
            Regenerate
          </button>
        </div>

      </div>

    </div>
  `;

  /* FUNCTIONALITY */

  const get = id => document.getElementById(id);

  const generateButton = get("wsGenerate");
  const status = get("wsStatus");
  const resultPanel = get("wsResultPanel");
  const result = get("wsResult");

  let busy = false;

  function requestId() {
    return crypto.randomUUID
      ? crypto.randomUUID()
      : Date.now() + "-" + Math.random().toString(36).slice(2);
  }

  async function generateWriting() {

    if (busy) return;

    const operation = get("wsTask").value;
    const instructions = get("wsInstructions").value.trim();
    const source = get("wsSource").value.trim();

    if (!instructions && !source) {
      status.textContent = "Please enter your instructions or content.";
      return;
    }

    if (operation !== "generate" && !source) {
      status.textContent = "Please paste the existing content you want CREOVA AI to work on.";
      return;
    }

    const request = {
      operation,
      task: "general writing",
      instructions: instructions,
      prompt: instructions || source,
      text: source,
      source_text: source,
      tone: get("wsTone").value,
      length: get("wsLength").value,
      request_id: requestId(),
      confirm_paid_generation: false
    };

    busy = true;
    generateButton.disabled = true;
    generateButton.textContent = "CREOVA AI is writing...";

    status.textContent = "CREOVA AI is preparing your writing. Please wait...";

    try {

      let response = await client.functions.invoke(
        "creova-writing-studio",
        { body: request }
      );

      if (response.error) throw response.error;

      let data = response.data;

      if (data?.payment_confirmation_required) {

        const accepted = confirm(
          "Your free Writing Studio trials have been used. " +
          "The next successful generation costs 10 credits. Continue?"
        );

        if (!accepted) {
          status.textContent = "Generation cancelled. No credits were deducted.";
          return;
        }

        request.confirm_paid_generation = true;

        response = await client.functions.invoke(
          "creova-writing-studio",
          { body: request }
        );

        if (response.error) throw response.error;

        data = response.data;
      }

      if (data?.error) {
        throw new Error(data.error);
      }

      const answer = data?.answer || data?.result || data?.output;

      if (!answer) {
        throw new Error("CREOVA AI did not return a writing result.");
      }

      result.value = answer;
      resultPanel.classList.remove("ws-hidden");

      if (data.free_trial_used) {
        status.textContent =
          "Writing completed! Free trial used. Remaining free trials: " +
          (data.free_trials_remaining ?? "Check your account");
      } else if (Number(data.credits_deducted) > 0) {
        status.textContent =
          "Writing completed! " + data.credits_deducted +
          " credits deducted.";
      } else {
        status.textContent = "Your writing is ready!";
      }

      if (data.remaining_credits !== undefined) {
        const balance = Number(data.remaining_credits).toLocaleString();

        const wallet = document.getElementById("walletBalance");
        const walletPage = document.getElementById("walletPageBalance");

        if (wallet) wallet.textContent = balance;
        if (walletPage) walletPage.textContent = balance;
      }

      resultPanel.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    } catch (error) {

      console.error("CREOVA Writing Studio:", error);

      status.textContent =
        error.message || "Something went wrong. Please try again.";

    } finally {

      busy = false;
      generateButton.disabled = false;
      generateButton.textContent = "✦ Generate Writing";

    }
  }

  generateButton.addEventListener("click", generateWriting);

  get("wsCopy").addEventListener("click", async () => {

    if (!result.value.trim()) return;

    try {
      await navigator.clipboard.writeText(result.value);
      status.textContent = "Your writing has been copied successfully!";
    } catch {
      result.select();
      status.textContent = "Press Ctrl + C to copy your writing.";
    }

  });

  get("wsRegenerate").addEventListener("click", () => {

    if (!confirm(
      "Generate another version? This may use a free trial or cost credits."
    )) return;

    generateWriting();

  });

});
