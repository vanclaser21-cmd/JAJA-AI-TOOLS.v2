const promptCardGrid = document.getElementById("promptCardGrid");
const promptCopyStatus = document.getElementById("promptCopyStatus");

function renderPromptCards() {
    if (!promptCardGrid || !Array.isArray(promptCards)) return;

    promptCardGrid.innerHTML = promptCards.map((card, index) => `
        <button class="prompt-choice-card" type="button" data-prompt-index="${index}">
            <span class="prompt-choice-number">${String(index + 1).padStart(2, "0")}</span>
            <span class="prompt-choice-title">${escapePromptTitle(card.title)}</span>
            <span class="prompt-choice-hint">KLIK UNTUK COPY</span>
        </button>
    `).join("");
}

function escapePromptTitle(title) {
    return String(title).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

async function copyPrompt(prompt) {
    try {
        await navigator.clipboard.writeText(prompt);
        return true;
    } catch (error) {
        const temporaryField = document.createElement("textarea");
        temporaryField.value = prompt;
        temporaryField.setAttribute("readonly", "");
        temporaryField.style.position = "fixed";
        temporaryField.style.opacity = "0";
        document.body.appendChild(temporaryField);
        temporaryField.select();
        const copied = document.execCommand("copy");
        temporaryField.remove();
        return copied;
    }
}

promptCardGrid?.addEventListener("click", async event => {
    const cardButton = event.target.closest("[data-prompt-index]");
    if (!cardButton) return;

    const card = promptCards[Number(cardButton.dataset.promptIndex)];
    if (!card) return;

    const copied = await copyPrompt(card.prompt);
    promptCopyStatus.textContent = copied
        ? `Prompt “${card.title}” berhasil disalin.`
        : "Prompt belum tersalin. Coba klik lagi dan izinkan akses clipboard.";
    promptCopyStatus.classList.toggle("is-error", !copied);
    cardButton.classList.toggle("is-copied", copied);
    window.setTimeout(() => cardButton.classList.remove("is-copied"), 1100);
});

renderPromptCards();