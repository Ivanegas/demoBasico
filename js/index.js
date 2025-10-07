// 🕒 Reloj y Fecha
function updateDateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('es', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
    const dateString = now.toLocaleDateString('es', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    document.getElementById('clock').textContent = timeString;
    document.getElementById('date').textContent = dateString;
}
setInterval(updateDateTime, 1000);
updateDateTime();

// 🌐 Cambio de idioma
const welcomeText = document.querySelector('.welcome-text');
const subtitleText = document.querySelector('.subtitle-text');
const esButton = document.getElementById('lang-es');
const enButton = document.getElementById('lang-en');

const translations = {
    es: {
        welcome: "Buenas tardes",
        subtitle: "Le deseamos una agradable estancia",
        wifi: "Wifi",
        iptv: "IPTV",
        movie: "Películas",
        menu: "Menú",
        music: "Música"
    },
    en: {
        welcome: "Good afternoon",
        subtitle: "We wish you a pleasant stay",
        wifi: "Wifi",
        iptv: "IPTV",
        movie: "Movies",
        menu: "Menu",
        music: "Music"
    }
};

const setLanguage = (lang) => {
    welcomeText.textContent = translations[lang].welcome;
    subtitleText.textContent = translations[lang].subtitle;

    document.getElementById('wifi-text').textContent = translations[lang].wifi;
    document.getElementById('iptv-text').textContent = translations[lang].iptv;
    document.getElementById('movie-text').textContent = translations[lang].movie;
    document.getElementById('menu-text').textContent = translations[lang].menu;
    document.getElementById('music-text').textContent = translations[lang].music;

    localStorage.setItem('lang', lang);

    if (lang === 'es') {
        esButton.classList.add('font-bold', 'border-b-2', 'border-white');
        enButton.classList.remove('font-bold', 'border-b-2', 'border-white');
        enButton.classList.add('opacity-50');
        esButton.classList.remove('opacity-50');
    } else {
        enButton.classList.add('font-bold', 'border-b-2', 'border-white');
        esButton.classList.remove('font-bold', 'border-b-2', 'border-white');
        esButton.classList.add('opacity-50');
        enButton.classList.remove('opacity-50');
    }
};

esButton.addEventListener('click', () => setLanguage('es'));
enButton.addEventListener('click', () => setLanguage('en'));

// 📦 Datos de íconos
const menuItems = [
    { id: 'wifi', icon: 'wifi', text: 'Wifi', link: 'wifi.html' },
    { id: 'iptv', icon: 'iptv', text: 'IPTV', link: "intent:#Intent;action=android.intent.action.MAIN;category=android.intent.category.LEANBACK_LAUNCHER;package=hn.cablecolor.ccveotv;end" },
    { id: 'movie', icon: 'movie', text: 'Películas', link: 'https://www.youtube.com/' },
    { id: 'menu', icon: 'utensils', text: 'Menú', link: 'menu.html' },
    { id: 'music', icon: 'music', text: 'Música', link: 'spotify://' },
];

const getIconPath = (iconName) => {
    const icons = {
        'wifi': '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>',
        'iptv': '<rect x="4" y="8" width="16" height="10" rx="2" ry="2"/><line x1="8" y1="20" x2="16" y2="20" stroke-width="2"/>',
        'movie': '<path d="M3 4h18v14H3z"/><path d="M3 8h18"/><path d="M6 4l2 4"/><path d="M10 4l2 4"/><path d="M14 4l2 4"/><path d="M18 4l2 4"/>',
        'utensils': '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
        'music': '<path d="M4 12a8 8 0 0 1 16 0v4a3 3 0 0 1-3 3h-1a3 3 0 0 1-3-3v-3a2 2 0 0 0-2-2 2 2 0 0 0-2 2v3a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-4z"/>'
    };
    return icons[iconName] || '';
};

const renderStaticMenu = () => {
    const menuContainer = document.getElementById('menuItems');
    menuContainer.innerHTML = '';

    menuItems.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'flex flex-col items-center menu-item';

        const linkWrapper = item.link ? document.createElement('a') : document.createElement('div');
        if (item.link) {
            linkWrapper.href = item.link;
            linkWrapper.setAttribute('aria-label', item.text);
        }
        linkWrapper.className = 'flex flex-col items-center';

        linkWrapper.innerHTML = `
            <div class="menu-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    ${getIconPath(item.icon)}
                </svg>
            </div>
            <span class="menu-text" id="${item.id}-text">${item.text}</span>
        `;
        menuItem.appendChild(linkWrapper);
        menuContainer.appendChild(menuItem);
    });
};

renderStaticMenu();
setLanguage(localStorage.getItem('lang') || 'es');
