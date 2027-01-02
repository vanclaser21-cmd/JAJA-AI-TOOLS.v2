const promptCardGrid = document.getElementById("promptCardGrid");
const promptCopyStatus = document.getElementById("promptCopyStatus");
const promptCategoryGrid = document.getElementById("promptCategoryGrid");

const promptCategories = [
    { id: "static", title: "Pemersatu Bangsa Static" },
    { id: "pov-tangan-cowok", title: "Pemersatu Bangsa POV- Isi Tangan Cowok" },
    { id: "selfie", title: "Pemersatu Bangsa Selfie" },
    { id: "frank-pasangan", title: "Pemersatu Bangsa Frank Pasangan" }
];

let activePromptCategory = "static";

function renderPromptCards() {
    if (!promptCardGrid || !Array.isArray(promptCards)) return;

    const visibleCards = promptCards.filter(card => (card.category || "static") === activePromptCategory);
    promptCardGrid.innerHTML = visibleCards.map(card => {
        const index = promptCards.indexOf(card);
        return `
        <button class="prompt-choice-card" type="button" data-prompt-index="${index}">
            <span class="prompt-choice-number">${String(index + 1).padStart(2, "0")}</span>
            <span class="prompt-choice-title">${escapePromptTitle(card.title)}</span>
            <span class="prompt-choice-hint">KLIK UNTUK COPY</span>
        </button>
    `;
    }).join("");
}

function renderPromptCategories() {
    if (!promptCategoryGrid) return;

    promptCategoryGrid.innerHTML = promptCategories.map(category => `
        <button class="prompt-category-card${category.id === activePromptCategory ? " is-active" : ""}"
                type="button" data-prompt-category="${category.id}">
            <span class="prompt-category-title">${escapePromptTitle(category.title)}</span>
            <span class="prompt-category-hint">BUKA CARD</span>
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

promptCategoryGrid?.addEventListener("click", event => {
    const categoryButton = event.target.closest("[data-prompt-category]");
    if (!categoryButton) return;

    activePromptCategory = categoryButton.dataset.promptCategory;
    renderPromptCategories();
    renderPromptCards();
});

renderPromptCategories();
renderPromptCards();
