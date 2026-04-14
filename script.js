
// 1. MAPEAMENTO DO DOM
const studyForm = document.getElementById('study-form');
const studyInput = document.getElementById('study-input');
const feedback = document.getElementById('feedback');
const apiForm = document.getElementById('api-form');
const userIdInput = document.getElementById('user-id');
const apiFeedback = document.getElementById('api-feedback');
const studyList = document.getElementById('study-list');
const emptyState = document.getElementById('empty-state');
const reloadButton = document.getElementById('reload-button');
const statusMessage = document.getElementById('status-message');

// VARIÁVEL GLOBAL
let lastURL = "";

// 2. ADICIONAR ITEM MANUAL
studyForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const value = studyInput.value.trim();

    if (value.length < 3) {
        feedback.textContent = "Digite pelo menos 3 caracteres!";
        return;
    }

    feedback.textContent = "";
    createStudyItem(value);

    studyInput.value = "";
    emptyState.style.display = "none";
});

// 3. CRIAR ITEM

function createStudyItem(title) {
    const li = document.createElement('li');
    li.textContent = title;

    const button = document.createElement('button');
    button.textContent = "Remover";
    button.classList.add('remove-btn');

    li.appendChild(button);
    studyList.appendChild(li);
}

// 4. REMOVER ITEM (DELEGAÇÃO)

studyList.addEventListener('click', function (event) {
    if (event.target.classList.contains('remove-btn')) {
        const li = event.target.parentElement;
        li.remove();

        if (studyList.children.length === 0) {
            emptyState.style.display = "block";
        }
    }
});


// 5. CONSUMO DE API

apiForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const userId = userIdInput.value.trim();

    fetchAPI(userId);
});

async function fetchAPI(userId) {
    try {
        statusMessage.textContent = "Carregando sugestões da API...";

        let url = "https://jsonplaceholder.typicode.com/todos";

        if (userId) {
            url += `?userId=${userId}`;
        }

        // salva última busca
        lastURL = url;

        const response = await fetch(url);
        const data = await response.json();

        statusMessage.textContent = "";

        data.forEach(item => {
            createStudyItem(item.title);
        });

        emptyState.style.display = "none";

    } catch (error) {
        apiFeedback.textContent = "Erro ao buscar dados!";
    }
}


// 6. RECARREGAR BUSCA

reloadButton.addEventListener('click', function () {
    if (!lastURL) {
        statusMessage.textContent = "Nenhuma busca feita ainda!";
        return;
    }

    reloadLastSearch();
});

async function reloadLastSearch() {
    try {
        statusMessage.textContent = "Recarregando...";

        const response = await fetch(lastURL);
        const data = await response.json();

        statusMessage.textContent = "";

        data.forEach(item => {
            createStudyItem(item.title);
        });

        emptyState.style.display = "none";

    } catch (error) {
        statusMessage.textContent = "Erro ao recarregar!";
    }
}