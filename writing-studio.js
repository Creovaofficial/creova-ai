/* ==========================================
   CREOVA AI — WRITING STUDIO
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  const config = window.CREOVA_CONFIG;

  if (!config || !window.supabase) {
    console.error("Writing Studio connection unavailable.");
    return;
  }

  const client = window.supabase.createClient(
    config.SUPABASE_URL,
    config.SUPABASE_PUBLISHABLE_KEY
  );

  const task = document.getElementById("writingTask");
  const instruction = document.getElementById("writingInstruction");
  const tone = document.getElementById("writingTone");
  const length = document.getElementById("writingLength");

  const generateButton = document.getElementById("generateWritingBtn");
  const status = document.getElementById("writingStatus");
  const resultArea = document.getElementById("writingResultArea");
  const result = document.getElementById("writingResult");
  const copyButton = document.getElementById("copyWritingBtn");

  if (!generateButton || !instruction || !result) return;

  let busy = false;
  let lastRequest = null;

  function showStatus(message) {
    status.textContent = message;
  }

  async function generateWriting(regenerate = false) {

    if (busy) return;

    const text = instruction.value.trim();

    if (!text) {
      showStatus("Please enter your writing instructions or text.");
      return;
    }

    const operations = {
      generate: "generate",
      proofread: "proofread",
      rewrite: "rewrite",
      improve: "improve",
      summarize: "summarize"
    };

    const selectedOperation = operations[task.value] || "generate";

    const request = regenerate && lastRequest
      ? {
          ...lastRequest,
          request_id: crypto.randomUUID(),
          confirm_paid_generation: false
        }
      : {
          operation: selectedOperation,
          task: "general writing",
          instructions: text,
          prompt: text,
          text: text,
          source_text: text,
          tone: tone.value,
          length: length.value,
          request_id: crypto.randomUUID(),
          confirm_paid_generation: false
        };

    busy = true;
    generateButton.disabled = true;
    generateButton.textContent = "CREOVA AI is writing...";

    showStatus("Please wait. CREOVA AI is preparing your writing...");

    try {

      let { data, error } = await client.functions.invoke(
        "creova-writing-studio",
        { body: request }
      );

      if (error) throw error;

      if (data?.payment_confirmation_required) {

        const accepted = confirm(
          "Your three free Writing Studio trials have been used. " +
          "The next successful generation costs 10 credits. Continue?"
        );

        if (!accepted) {
          showStatus("No credits were deducted.");
          return;
        }

        request.confirm_paid_generation = true;

        const response = await client.functions.invoke(
          "creova-writing-studio",
          { body: request }
        );

        data = response.data;
        error = response.error;

        if (error) throw error;
      }

      if (data?.error) throw new Error(data.error);

      const answer = data?.answer || data?.result || data?.output;

      if (!answer) {
        throw new Error("No writing result was returned.");
      }

      result.value = answer;
      result.readOnly = false;
      resultArea.style.display = "block";

      lastRequest = {
        ...request,
        confirm_paid_generation: false
      };

      if (data.free_trial_used) {
        showStatus(
          "Writing completed successfully! A free trial was used. " +
          "Free trials remaining: " +
          (data.free_trials_remaining ?? "Check your account")
        );
      } else if (Number(data.credits_deducted) > 0) {
        showStatus(
          "Writing completed successfully! " +
          data.credits_deducted + " credits deducted."
        );
      } else {
        showStatus("Your writing is ready!");
      }

      if (data.remaining_credits !== undefined) {
        const balance = Number(data.remaining_credits).toLocaleString();

        const top = document.getElementById("walletBalance");
        const wallet = document.getElementById("walletPageBalance");

        if (top) top.textContent = balance;
        if (wallet) wallet.textContent = balance;
      }

    } catch (error) {

      console.error("Writing Studio error:", error);

      showStatus(
        error.message || "Something went wrong. Please try again."
      );

    } finally {

      busy = false;
      generateButton.disabled = false;
      generateButton.textContent = "Generate Writing";

    }
  }

  generateButton.addEventListener("click", () => {
    generateWriting(false);
  });

  copyButton.addEventListener("click", async () => {

    if (!result.value.trim()) {
      showStatus("There is no result to copy.");
      return;
    }

    try {
      await navigator.clipboard.writeText(result.value);
      showStatus("Your writing has been copied!");
    } catch {
      result.select();
      showStatus("Select the text and copy it using Ctrl + C.");
    }

  });

  const regenerateButton = document.createElement("button");

  regenerateButton.type = "button";
  regenerateButton.textContent = "Regenerate";
  regenerateButton.style.marginLeft = "10px";

  resultArea.appendChild(regenerateButton);

  regenerateButton.addEventListener("click", () => {
    generateWriting(true);
  });

});
