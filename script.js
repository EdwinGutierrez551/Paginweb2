const games = [
    {
        title: "Cyberpunk 2077",
        price: "29,99€",
        img: "https://www.destructoid.com/wp-content/uploads/2024/03/cyberpunk-2077-best-open-world-games.jpg?quality=75",
        url: "https://store.steampowered.com/app/1091500/Cyberpunk_2077/"
    },
    {
        title: "The Witcher 3: Wild Hunt",
        price: "19,99€",
        img: "https://image.api.playstation.com/vulcan/ap/rnd/202211/0711/kh4MUIuMmHlktOHar3lVl6rY.png",
        url: "https://store.steampowered.com/app/292030/The_Witcher_3_Wild_Hunt/"
    },
    {
        title: "Red Dead Redemption 2",
        price: "39,99€",
        img: "https://image.api.playstation.com/cdn/UP1004/CUSA03041_00/Hpl5MtwQgOVF9vJqlfui6SDB5Jl4oBSq.png",
        url: "https://store.steampowered.com/app/1174180/Red_Dead_Redemption_2/"
    },
    {
        title: "Among Us",
        price: "3,99€",
        img: "https://assets.nintendo.com/image/upload/c_fill,w_1200/q_auto:best/f_auto/dpr_2.0/ncom/software/switch/70010000036098/758ab0b61205081da2466386940752c70e0e5ea43bd39e8b9b13eaa455c69b7e",
        url: "https://store.steampowered.com/app/945360/Among_Us/"
    },
    {
        title: "DOOM Eternal",
        price: "24,99€",
        img: "https://www.theouterhaven.net/wp-content/uploads/2020/02/doom-eternal-2020-top-625x352-1.jpg",
        url: "https://store.steampowered.com/app/782330/DOOM_Eternal/"
    },
    {
        title: "Minecraft",
        price: "23,99€",
        img: "https://xboxwire.thesourcemediaassets.com/sites/4/15YR_Free_Cape-1-7cbcb0739e3df57534ec-9063efed017354d1b1c3.jpg",
        url: "https://www.minecraft.net/es-es/choose-your-game"
    },
     {
        title: "Silksong",
        price: "20,00€",
        img: "https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_1240/b_white/f_auto/q_auto/ncom/software/switch/70010000020840/60eebc8f7133f685eddbffbe43c8da617ba0a5d699f2008f9c31c6119d1792af",
        url: "https://store.steampowered.com/app/1030300/Hollow_Knight_Silksong/?l=spanish"
    }
];

const gamesContainer = document.getElementById('gamesContainer');

/**
 * Normaliza texto para búsqueda (quita acentos y pasa a minúsculas)
 */
function normalizeText(str) {
    return str
        .normalize('NFD')                 // separa base + diacríticos
        .replace(/[\u0300-\u036f]/g, '')  // borra diacríticos
        .toLowerCase();
}

/**
 * Muestra la lista de juegos recibida.
 * Limpia el contenedor antes de renderizar.
 */
function displayGames(gamesToDisplay) {
    const container = document.getElementById('gamesContainer');
    container.innerHTML = ''; // <-- muy importante para que la búsqueda reemplace resultados

    if (!gamesToDisplay || gamesToDisplay.length === 0) {
        const noRes = document.createElement('div');
        noRes.className = 'no-results';
        noRes.textContent = 'No se encontraron juegos.';
        container.appendChild(noRes);
        return;
    }

    gamesToDisplay.forEach(game => {
        const card = document.createElement('a');
        card.className = 'game-card';
        card.href = game.url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";
        card.innerHTML = `
            <img src="${game.img}" alt="${game.title}" />
            <div class="game-info">
                <h3 class="game-title">${game.title}</h3>
                <p class="game-price">${game.price}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

// Mostrar todos al cargar
displayGames(games);

/**
 * Función llamada desde el botón (onclick="searchGames()")
 */
function searchGames() {
    const input = document.getElementById('searchInput');
    if (!input) return;

    const query = input.value.trim();
    if (query === '') {
        // si no hay texto, mostrar todos
        displayGames(games);
        return;
    }

    const qNorm = normalizeText(query);

    const filtered = games.filter(g => normalizeText(g.title).includes(qNorm));
    displayGames(filtered);
}

/**
 * Permitir búsqueda con la tecla Enter
 */
const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            searchGames();
        }
    });
}

/* Se mantiene la función de contacto */
function toggleContact() {
    const contactSection = document.getElementById('contact');
    contactSection.classList.toggle('visible');
    if (contactSection.classList.contains('visible')) {
        contactSection.scrollIntoView({ behavior: "smooth" });
    }
}