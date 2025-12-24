// State
let backgroundCard = null;
let decklist = [];

// DOM Elements
const backgroundSearch = document.getElementById('background-search');
const searchBackgroundBtn = document.getElementById('search-background-btn');
const backgroundResults = document.getElementById('background-results');
const backgroundCardContainer = document.getElementById('background-card');

const cardSearch = document.getElementById('card-search');
const cardQuantity = document.getElementById('card-quantity');
const searchCardBtn = document.getElementById('search-card-btn');
const cardResults = document.getElementById('card-results');

const decklistItems = document.getElementById('decklist-items');
const totalCardsSpan = document.getElementById('total-cards');
const cardPreview = document.getElementById('card-preview');
const previewImage = document.getElementById('preview-image');

const exportBtn = document.getElementById('export-btn');
const clearBtn = document.getElementById('clear-btn');

// Scryfall API
const SCRYFALL_API = 'https://api.scryfall.com';

async function searchCard(query) {
    try {
        const response = await fetch(`${SCRYFALL_API}/cards/search?q=${encodeURIComponent(query)}`);
        if (!response.ok) {
            throw new Error('Nenhuma carta encontrada');
        }
        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error('Erro ao buscar carta:', error);
        return [];
    }
}

function displaySearchResults(results, container, callback) {
    container.innerHTML = '';

    if (results.length === 0) {
        container.innerHTML = '<div class="search-result-item">Nenhuma carta encontrada</div>';
        container.classList.add('active');
        return;
    }

    results.slice(0, 10).forEach(card => {
        const item = document.createElement('div');
        item.className = 'search-result-item';
        item.textContent = card.name;
        item.onclick = () => {
            callback(card);
            container.classList.remove('active');
        };
        container.appendChild(item);
    });

    container.classList.add('active');
}

// Background card functions
searchBackgroundBtn.addEventListener('click', async () => {
    const query = backgroundSearch.value.trim();
    if (!query) return;

    const results = await searchCard(query);
    displaySearchResults(results, backgroundResults, setBackgroundCard);
});

backgroundSearch.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBackgroundBtn.click();
    }
});

function setBackgroundCard(card) {
    backgroundCard = card;
    const imageUrl = card.image_uris?.large || card.image_uris?.normal || card.image_uris?.small;

    backgroundCardContainer.innerHTML = `<img src="${imageUrl}" alt="${card.name}">`;
    backgroundSearch.value = '';
}

// Decklist functions
searchCardBtn.addEventListener('click', async () => {
    const query = cardSearch.value.trim();
    if (!query) return;

    const results = await searchCard(query);
    displaySearchResults(results, cardResults, addCardToDecklist);
});

cardSearch.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchCardBtn.click();
    }
});

function addCardToDecklist(card) {
    const quantity = parseInt(cardQuantity.value) || 1;

    const existingCard = decklist.find(item => item.card.id === card.id);

    if (existingCard) {
        existingCard.quantity += quantity;
    } else {
        decklist.push({
            card: card,
            quantity: quantity
        });
    }

    renderDecklist();
    cardSearch.value = '';
    cardQuantity.value = 1;
}

function removeCardFromDecklist(cardId) {
    decklist = decklist.filter(item => item.card.id !== cardId);
    renderDecklist();
}

function renderDecklist() {
    decklistItems.innerHTML = '';

    if (decklist.length === 0) {
        decklistItems.innerHTML = '<p style="color: #718096; text-align: center; padding: 20px;">Nenhuma carta adicionada</p>';
        totalCardsSpan.textContent = '0';
        return;
    }

    let totalCards = 0;

    decklist.forEach(item => {
        const div = document.createElement('div');
        div.className = 'decklist-item';

        const cardName = document.createElement('span');
        cardName.className = 'card-name';
        cardName.textContent = `${item.quantity}x ${item.card.name}`;

        const removeBtn = document.createElement('button');
        removeBtn.className = 'remove-btn';
        removeBtn.textContent = 'Remover';
        removeBtn.onclick = () => removeCardFromDecklist(item.card.id);

        div.appendChild(cardName);
        div.appendChild(removeBtn);

        div.addEventListener('mouseenter', () => showCardPreview(item.card));
        div.addEventListener('mouseleave', hideCardPreview);

        decklistItems.appendChild(div);
        totalCards += item.quantity;
    });

    totalCardsSpan.textContent = totalCards;
}

// Card preview
function showCardPreview(card) {
    const imageUrl = card.image_uris?.normal || card.image_uris?.small;
    if (imageUrl) {
        previewImage.src = imageUrl;
        cardPreview.classList.remove('hidden');
    }
}

function hideCardPreview() {
    cardPreview.classList.add('hidden');
}

// Export and clear functions
exportBtn.addEventListener('click', () => {
    if (decklist.length === 0) {
        alert('A decklist está vazia!');
        return;
    }

    let text = 'DECKLIST\n\n';
    decklist.forEach(item => {
        text += `${item.quantity} ${item.card.name}\n`;
    });

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'decklist.txt';
    a.click();
    URL.revokeObjectURL(url);
});

clearBtn.addEventListener('click', () => {
    if (confirm('Tem certeza que deseja limpar a decklist?')) {
        decklist = [];
        renderDecklist();
    }
});

// Import decklist with Ctrl+V
document.addEventListener('paste', async (e) => {
    const text = e.clipboardData.getData('text');
    if (!text || !text.trim()) return;

    const lines = text.split('\n').filter(line => line.trim());
    const cardRegex = /^(\d+)x?\s+(.+)$/i;

    let importedCards = [];

    for (const line of lines) {
        const match = line.match(cardRegex);
        if (match) {
            const quantity = parseInt(match[1]);
            const cardName = match[2].trim();
            importedCards.push({ quantity, cardName });
        }
    }

    if (importedCards.length === 0) return;

    if (confirm(`Importar ${importedCards.length} cartas da lista colada?`)) {
        const importBtn = document.createElement('div');
        importBtn.style.position = 'fixed';
        importBtn.style.top = '50%';
        importBtn.style.left = '50%';
        importBtn.style.transform = 'translate(-50%, -50%)';
        importBtn.style.background = 'rgba(0, 0, 0, 0.8)';
        importBtn.style.color = 'white';
        importBtn.style.padding = '20px';
        importBtn.style.borderRadius = '10px';
        importBtn.style.zIndex = '9999';
        importBtn.textContent = 'Importando cartas...';
        document.body.appendChild(importBtn);

        for (const item of importedCards) {
            const results = await searchCard(item.cardName);
            if (results.length > 0) {
                const card = results[0];
                const existingCard = decklist.find(deckItem => deckItem.card.id === card.id);

                if (existingCard) {
                    existingCard.quantity += item.quantity;
                } else {
                    decklist.push({
                        card: card,
                        quantity: item.quantity
                    });
                }
            }
        }

        renderDecklist();
        document.body.removeChild(importBtn);
        alert('Importação concluída!');
    }
});

// Click outside to close search results
document.addEventListener('click', (e) => {
    if (!e.target.closest('.control-group')) {
        backgroundResults.classList.remove('active');
        cardResults.classList.remove('active');
    }
});

// Initial render
renderDecklist();
