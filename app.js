
const heroData = [
    {name:"Anti-Mage", attribute:"agi", roles:"Керри, Убийца", description:"Anti-Mage — мобильный герой, специализирующийся на уничтожении противников с большим запасом маны.", image:"antimage"},
    {name:"Axe", attribute:"str", roles:"Инициатор, Танк", description:"Axe — герой передовой линии, способный провоцировать врагов и выдерживать большое количество урона.", image:"axe"},
    {name:"Bane", attribute:"uni", roles:"Поддержка, Контроль", description:"Bane использует способности, чтобы обездвиживать противников и мешать им участвовать в сражении.", image:"bane"},
    {name:"Bloodseeker", attribute:"agi", roles:"Керри, Убийца", description:"Bloodseeker выслеживает ослабленных противников и получает преимущество благодаря высокой мобильности.", image:"bloodseeker"},
    {name:"Crystal Maiden", attribute:"int", roles:"Поддержка, Контроль", description:"Crystal Maiden помогает команде способностями контроля и восстановления маны.", image:"crystal_maiden"},
    {name:"Drow Ranger", attribute:"agi", roles:"Керри, Дальний бой", description:"Drow Ranger наносит высокий физический урон на расстоянии и особенно опасна в поздней игре.", image:"drow_ranger"},
    {name:"Earthshaker", attribute:"str", roles:"Инициатор, Поддержка", description:"Earthshaker контролирует противников мощными способностями с большим радиусом действия.", image:"earthshaker"},
    {name:"Juggernaut", attribute:"agi", roles:"Керри, Убийца", description:"Juggernaut сочетает физический урон, мобильность и способности, помогающие переживать опасные ситуации.", image:"juggernaut"},
    {name:"Mirana", attribute:"agi", roles:"Поддержка, Убийца", description:"Mirana использует дальние атаки, прыжок и точные стрелы для контроля противников.", image:"mirana"},
    {name:"Shadow Fiend", attribute:"agi", roles:"Керри, Маг", description:"Shadow Fiend способен наносить огромный урон благодаря душам и мощным магическим способностям.", image:"nevermore"},
    {name:"Morphling", attribute:"agi", roles:"Керри, Универсальный", description:"Morphling меняет характеристики между силой и ловкостью, адаптируясь к ситуации.", image:"morphling"},
    {name:"Phantom Assassin", attribute:"agi", roles:"Керри, Убийца", description:"Phantom Assassin специализируется на нанесении критического физического урона.", image:"phantom_assassin"},
    {name:"Pudge", attribute:"str", roles:"Танк, Инициатор", description:"Pudge известен способностью Meat Hook, позволяющей притягивать противников.", image:"pudge"},
    {name:"Razor", attribute:"agi", roles:"Керри, Преследователь", description:"Razor использует электрические способности и может ослаблять физический урон противника.", image:"razor"},
    {name:"Sand King", attribute:"uni", roles:"Инициатор, Танк", description:"Sand King контролирует область вокруг себя и способен начинать командные сражения.", image:"sand_king"},
    {name:"Storm Spirit", attribute:"int", roles:"Убийца, Маг", description:"Storm Spirit обладает высокой мобильностью и может быстро перемещаться по карте.", image:"storm_spirit"},
    {name:"Sven", attribute:"str", roles:"Керри, Инициатор", description:"Sven наносит мощный физический урон и способен оглушать нескольких противников.", image:"sven"},
    {name:"Tiny", attribute:"str", roles:"Инициатор, Танк", description:"Tiny — герой с мощными способностями, позволяющими быстро уничтожать отдельных противников.", image:"tiny"},
    {name:"Vengeful Spirit", attribute:"uni", roles:"Поддержка, Инициатор", description:"Vengeful Spirit помогает команде и может менять расположение героев с помощью Nether Swap.", image:"vengefulspirit"},
    {name:"Windranger", attribute:"uni", roles:"Поддержка, Убийца", description:"Windranger использует высокую скорость передвижения, контроль и мощные атаки.", image:"windrunner"},
    {name:"Zeus", attribute:"int", roles:"Маг, Поддержка", description:"Zeus наносит магический урон и способен обнаруживать противников с помощью глобальной способности.", image:"zuus"},
    {name:"Lina", attribute:"int", roles:"Маг, Поддержка", description:"Lina сочетает мощные магические способности и высокий урон по одиночным целям.", image:"lina"},
    {name:"Lion", attribute:"int", roles:"Поддержка, Контроль", description:"Lion обладает несколькими способностями контроля и мощной атакующей магией.", image:"lion"},
    {name:"Witch Doctor", attribute:"int", roles:"Поддержка, Маг", description:"Witch Doctor помогает союзникам и наносит значительный урон своими способностями.", image:"witch_doctor"},
    {name:"Tidehunter", attribute:"str", roles:"Танк, Инициатор", description:"Tidehunter выдерживает большое количество урона и способен оглушить противников вокруг себя.", image:"tidehunter"},
    {name:"Lich", attribute:"int", roles:"Поддержка, Маг", description:"Lich использует ледяные способности для замедления и нанесения урона противникам.", image:"lich"},
    {name:"Enigma", attribute:"uni", roles:"Инициатор, Контроль", description:"Enigma способен изменить ход командного сражения благодаря мощной способности Black Hole.", image:"enigma"},
    {name:"Invoker", attribute:"int", roles:"Маг, Убийца", description:"Invoker обладает большим набором заклинаний и требует хорошего знания комбинаций способностей.", image:"invoker"},
    {name:"Tinker", attribute:"int", roles:"Маг, Убийца", description:"Tinker использует технологические способности и может многократно применять заклинания.", image:"tinker"},
    {name:"Sniper", attribute:"agi", roles:"Керри, Дальний бой", description:"Sniper атакует противников с большого расстояния и наносит стабильный физический урон.", image:"sniper"},
    {name:"Slark", attribute:"agi", roles:"Керри, Убийца", description:"Slark быстро перемещается по карте, выбирает одиночные цели и становится сильнее в затяжных боях.", image:"slark"},
    {name:"Faceless Void", attribute:"agi", roles:"Керри, Инициатор", description:"Faceless Void способен контролировать большую область с помощью Chronosphere.", image:"faceless_void"}
];

const itemData = [
    {name:"Aghanim's Scepter", price:"4200", image:"ultimate_scepter"},
    {name:"Black King Bar", price:"4050", image:"black_king_bar"},
    {name:"Blink Dagger", price:"2250", image:"blink"},
    {name:"Boots of Travel", price:"2500", image:"travel_boots"},
    {name:"Butterfly", price:"5450", image:"butterfly"},
    {name:"Daedalus", price:"5100", image:"greater_crit"},
    {name:"Divine Rapier", price:"5600", image:"rapier"},
    {name:"Heart of Tarrasque", price:"5200", image:"heart"},
    {name:"Manta Style", price:"4600", image:"manta"},
    {name:"Monkey King Bar", price:"4700", image:"monkey_king_bar"},
    {name:"Radiance", price:"4700", image:"radiance"},
    {name:"Scythe of Vyse", price:"5200", image:"sheepstick"}
];

const heroGrid = document.getElementById("heroGrid");
const itemsGrid = document.getElementById("itemsGrid");
const heroSearch = document.getElementById("heroSearch");
const emptyState = document.getElementById("emptyState");

const modal = document.getElementById("heroModal");
const modalImage = document.getElementById("modalImage");
const modalName = document.getElementById("modalName");
const modalRole = document.getElementById("modalRole");
const modalDescription = document.getElementById("modalDescription");

let currentFilter = "all";

const heroImageUrl = name =>
    `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${name}.png`;

const itemImageUrl = name =>
    `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/${name}.png`;

function renderHeroes() {
    const search = heroSearch.value.trim().toLowerCase();

    const filteredHeroes = heroData.filter(hero => {
        const matchesFilter =
            currentFilter === "all" || hero.attribute === currentFilter;

        const matchesSearch =
            hero.name.toLowerCase().includes(search) ||
            hero.roles.toLowerCase().includes(search);

        return matchesFilter && matchesSearch;
    });

    heroGrid.innerHTML = "";

    emptyState.style.display =
        filteredHeroes.length === 0 ? "block" : "none";

    filteredHeroes.forEach(hero => {
        const card = document.createElement("article");
        card.className = "hero-card";

        const image = document.createElement("img");
        image.src = heroImageUrl(hero.image);
        image.alt = hero.name;
        image.loading = "lazy";
        image.onerror = () => {
            image.style.display = "none";
        };

        const info = document.createElement("div");
        info.className = "hero-card-info";

        const name = document.createElement("h3");
        name.textContent = hero.name;

        const roles = document.createElement("p");
        roles.textContent = hero.roles;

        info.append(name, roles);
        card.append(image, info);

        card.addEventListener("click", () => openHeroModal(hero));

        heroGrid.appendChild(card);
    });
}

function renderItems() {
    itemsGrid.innerHTML = "";

    itemData.forEach(item => {
        const card = document.createElement("article");
        card.className = "item-card";

        const image = document.createElement("img");
        image.src = itemImageUrl(item.image);
        image.alt = item.name;
        image.loading = "lazy";
        image.onerror = () => {
            image.style.display = "none";
        };

        const info = document.createElement("div");
        info.className = "item-info";

        const name = document.createElement("h3");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = `Цена: ${item.price} золота`;

        info.append(name, price);
        card.append(image, info);

        itemsGrid.appendChild(card);
    });
}

function openHeroModal(hero) {
    modalImage.src = heroImageUrl(hero.image);
    modalImage.alt = hero.name;
    modalName.textContent = hero.name;
    modalRole.textContent = hero.roles;
    modalDescription.textContent = hero.description;

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeHeroModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
}

document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".filter").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");
        currentFilter = button.dataset.filter;
        renderHeroes();
    });
});

heroSearch.addEventListener("input", renderHeroes);

document.getElementById("modalClose").addEventListener("click", closeHeroModal);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeHeroModal();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeHeroModal();
    }
});

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("open");
});

navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("open");
    });
});

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const message = {
        name: document.getElementById("contactName").value.trim(),
        email: document.getElementById("contactEmail").value.trim(),
        text: document.getElementById("contactMessage").value.trim(),
        date: new Date().toISOString()
    };

    if (!message.name || !message.email || !message.text) {
        formStatus.textContent = "Заполни все поля.";
        return;
    }

    const savedMessages = JSON.parse(
        localStorage.getItem("ancientHubMessages") || "[]"
    );

    savedMessages.push(message);

    localStorage.setItem(
        "ancientHubMessages",
        JSON.stringify(savedMessages)
    );

    formStatus.textContent = "Сообщение сохранено!";
    contactForm.reset();
});

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".navigation a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentSection}`
        );
    });
});

renderHeroes();
renderItems();
