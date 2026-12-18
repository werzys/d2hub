
const heroData = [
    {name:"Anti-Mage",attribute:"agi",roles:"Керри, Убийца",description:"Мобильный герой, специализирующийся на уничтожении противников с большим запасом маны.",image:"antimage"},
    {name:"Axe",attribute:"str",roles:"Инициатор, Танк",description:"Провоцирует противников и выдерживает большое количество урона.",image:"axe"},
    {name:"Bane",attribute:"uni",roles:"Поддержка, Контроль",description:"Использует способности для обездвиживания противников.",image:"bane"},
    {name:"Bloodseeker",attribute:"agi",roles:"Керри, Убийца",description:"Выслеживает ослабленных противников и получает преимущество благодаря мобильности.",image:"bloodseeker"},
    {name:"Crystal Maiden",attribute:"int",roles:"Поддержка, Контроль",description:"Помогает команде способностями контроля и восстановления маны.",image:"crystal_maiden"},
    {name:"Drow Ranger",attribute:"agi",roles:"Керри, Дальний бой",description:"Наносит высокий физический урон на расстоянии.",image:"drow_ranger"},
    {name:"Earthshaker",attribute:"str",roles:"Инициатор, Поддержка",description:"Контролирует противников мощными способностями.",image:"earthshaker"},
    {name:"Juggernaut",attribute:"agi",roles:"Керри, Убийца",description:"Сочетает физический урон, мобильность и защитные способности.",image:"juggernaut"},
    {name:"Mirana",attribute:"agi",roles:"Поддержка, Убийца",description:"Использует дальние атаки, прыжок и точные стрелы.",image:"mirana"},
    {name:"Shadow Fiend",attribute:"agi",roles:"Керри, Маг",description:"Наносит физический и магический урон.",image:"nevermore"},
    {name:"Morphling",attribute:"agi",roles:"Керри",description:"Меняет характеристики между силой и ловкостью.",image:"morphling"},
    {name:"Phantom Assassin",attribute:"agi",roles:"Керри, Убийца",description:"Специализируется на нанесении критического физического урона.",image:"phantom_assassin"},
    {name:"Pudge",attribute:"str",roles:"Танк, Инициатор",description:"Известен способностью Meat Hook, позволяющей притягивать противников.",image:"pudge"},
    {name:"Razor",attribute:"agi",roles:"Керри",description:"Использует электрические способности и ослабляет противников.",image:"razor"},
    {name:"Sand King",attribute:"uni",roles:"Инициатор, Танк",description:"Контролирует область вокруг себя.",image:"sand_king"},
    {name:"Storm Spirit",attribute:"int",roles:"Убийца, Маг",description:"Обладает высокой мобильностью.",image:"storm_spirit"},
    {name:"Sven",attribute:"str",roles:"Керри, Инициатор",description:"Наносит мощный физический урон и оглушает противников.",image:"sven"},
    {name:"Tiny",attribute:"str",roles:"Инициатор, Танк",description:"Обладает мощными способностями для уничтожения противников.",image:"tiny"},
    {name:"Vengeful Spirit",attribute:"uni",roles:"Поддержка, Инициатор",description:"Помогает команде и меняет расположение героев.",image:"vengefulspirit"},
    {name:"Windranger",attribute:"uni",roles:"Поддержка, Убийца",description:"Использует скорость передвижения, контроль и мощные атаки.",image:"windrunner"},
    {name:"Zeus",attribute:"int",roles:"Маг, Поддержка",description:"Наносит магический урон и обнаруживает противников глобальной способностью.",image:"zuus"},
    {name:"Lina",attribute:"int",roles:"Маг, Поддержка",description:"Сочетает мощные магические способности и высокий урон.",image:"lina"},
    {name:"Lion",attribute:"int",roles:"Поддержка, Контроль",description:"Обладает несколькими способностями контроля.",image:"lion"},
    {name:"Witch Doctor",attribute:"int",roles:"Поддержка, Маг",description:"Помогает союзникам и наносит значительный урон.",image:"witch_doctor"},
    {name:"Tidehunter",attribute:"str",roles:"Танк, Инициатор",description:"Выдерживает много урона и оглушает противников вокруг себя.",image:"tidehunter"},
    {name:"Lich",attribute:"int",roles:"Поддержка, Маг",description:"Использует ледяные способности для замедления и нанесения урона.",image:"lich"},
    {name:"Enigma",attribute:"uni",roles:"Инициатор, Контроль",description:"Может изменить ход командного сражения благодаря Black Hole.",image:"enigma"},
    {name:"Invoker",attribute:"int",roles:"Маг, Убийца",description:"Обладает большим набором заклинаний.",image:"invoker"},
    {name:"Tinker",attribute:"int",roles:"Маг, Убийца",description:"Использует технологические способности и многократно применяет заклинания.",image:"tinker"},
    {name:"Sniper",attribute:"agi",roles:"Керри, Дальний бой",description:"Атакует противников с большого расстояния.",image:"sniper"},
    {name:"Slark",attribute:"agi",roles:"Керри, Убийца",description:"Быстро перемещается по карте и становится сильнее в затяжных боях.",image:"slark"},
    {name:"Faceless Void",attribute:"agi",roles:"Керри, Инициатор",description:"Контролирует большую область с помощью Chronosphere.",image:"faceless_void"}
];

const itemData = [
    {name:"Tango",price:90,image:"tango",category:"consumable"},
    {name:"Healing Salve",price:100,image:"flask",category:"consumable"},
    {name:"Clarity",price:50,image:"clarity",category:"consumable"},
    {name:"Observer Ward",price:0,image:"ward_observer",category:"consumable"},
    {name:"Sentry Ward",price:50,image:"ward_sentry",category:"consumable"},
    {name:"Dust of Appearance",price:80,image:"dust",category:"consumable"},
    {name:"Town Portal Scroll",price:100,image:"tpscroll",category:"consumable"},
    {name:"Magic Stick",price:200,image:"branches",category:"defense"},
    {name:"Magic Wand",price:450,image:"magic_wand",category:"defense"},
    {name:"Boots of Speed",price:500,image:"boots",category:"mobility"},
    {name:"Power Treads",price:1400,image:"power_treads",category:"mobility"},
    {name:"Phase Boots",price:1500,image:"phase_boots",category:"mobility"},
    {name:"Arcane Boots",price:1400,image:"arcane_boots",category:"mobility"},
    {name:"Blink Dagger",price:2250,image:"blink",category:"mobility"},
    {name:"Force Staff",price:2200,image:"force_staff",category:"mobility"},
    {name:"Glimmer Cape",price:1950,image:"glimmer_cape",category:"defense"},
    {name:"Black King Bar",price:4050,image:"black_king_bar",category:"defense"},
    {name:"Linken's Sphere",price:4800,image:"sphere",category:"defense"},
    {name:"Aeon Disk",price:3000,image:"aeon_disk",category:"defense"},
    {name:"Pipe of Insight",price:3725,image:"pipe",category:"defense"},
    {name:"Crimson Guard",price:3725,image:"crimson_guard",category:"defense"},
    {name:"Blade Mail",price:2300,image:"blade_mail",category:"defense"},
    {name:"Heart of Tarrasque",price:5200,image:"heart",category:"defense"},
    {name:"Assault Cuirass",price:5125,image:"assault",category:"defense"},
    {name:"Desolator",price:3500,image:"desolator",category:"attack"},
    {name:"Daedalus",price:5100,image:"greater_crit",category:"attack"},
    {name:"Monkey King Bar",price:4700,image:"monkey_king_bar",category:"attack"},
    {name:"Butterfly",price:5450,image:"butterfly",category:"attack"},
    {name:"Divine Rapier",price:5600,image:"rapier",category:"attack"},
    {name:"Sange and Yasha",price:4200,image:"sange_and_yasha",category:"attack"},
    {name:"Manta Style",price:4600,image:"manta",category:"attack"},
    {name:"Satanic",price:5050,image:"satanic",category:"attack"},
    {name:"Abyssal Blade",price:6250,image:"abyssal_blade",category:"attack"},
    {name:"Bloodthorn",price:6625,image:"bloodthorn",category:"attack"},
    {name:"Orchid Malevolence",price:3275,image:"orchid",category:"magic"},
    {name:"Scythe of Vyse",price:5200,image:"sheepstick",category:"magic"},
    {name:"Eul's Scepter",price:2625,image:"cyclone",category:"magic"},
    {name:"Aether Lens",price:2275,image:"aether_lens",category:"magic"},
    {name:"Kaya",price:2100,image:"kaya",category:"magic"},
    {name:"Shiva's Guard",price:5175,image:"shivas_guard",category:"magic"},
    {name:"Refresher Orb",price:5000,image:"refresher",category:"late"},
    {name:"Radiance",price:4700,image:"radiance",category:"late"},
    {name:"Eye of Skadi",price:5300,image:"skadi",category:"late"},
    {name:"Aghanim's Scepter",price:4200,image:"ultimate_scepter",category:"late"},
    {name:"Aghanim's Shard",price:1400,image:"aghanims_shard",category:"late"},
    {name:"Boots of Travel",price:2500,image:"travel_boots",category:"late"},
    {name:"Silver Edge",price:5450,image:"silver_edge",category:"late"},
    {name:"Nullifier",price:4375,image:"nullifier",category:"late"},
    {name:"Wind Waker",price:6825,image:"wind_waker",category:"late"}
];

const heroGrid = document.getElementById("heroGrid");
const itemsGrid = document.getElementById("itemsGrid");
const heroSearch = document.getElementById("heroSearch");
const emptyState = document.getElementById("emptyState");
const itemSearch = document.getElementById("itemSearch");
const itemEmpty = document.getElementById("itemEmpty");
const pickerSearch = document.getElementById("pickerSearch");
const pickerGrid = document.getElementById("pickerGrid");

const modal = document.getElementById("heroModal");
const modalImage = document.getElementById("modalImage");
const modalName = document.getElementById("modalName");
const modalRole = document.getElementById("modalRole");
const modalDescription = document.getElementById("modalDescription");

const heroImageUrl = name =>
    `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${name}.png`;

const itemImageUrl = name =>
    `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/${name}.png`;

let currentFilter = "all";
let currentItemCategory = "all";
let inventory = Array(6).fill(null);

function renderHeroes() {
    const search = heroSearch.value.trim().toLowerCase();

    const filtered = heroData.filter(hero => {
        const matchesFilter = currentFilter === "all" || hero.attribute === currentFilter;
        const matchesSearch = hero.name.toLowerCase().includes(search) ||
            hero.roles.toLowerCase().includes(search);
        return matchesFilter && matchesSearch;
    });

    heroGrid.innerHTML = "";
    emptyState.style.display = filtered.length ? "none" : "block";

    filtered.forEach(hero => {
        const card = document.createElement("article");
        card.className = "hero-card";

        const image = document.createElement("img");
        image.src = heroImageUrl(hero.image);
        image.alt = hero.name;
        image.loading = "lazy";
        image.onerror = () => image.style.display = "none";

        const info = document.createElement("div");
        info.className = "hero-card-info";

        const name = document.createElement("h3");
        name.textContent = hero.name;

        const roles = document.createElement("p");
        roles.textContent = hero.roles;

        info.append(name, roles);
        card.append(image, info);
        card.addEventListener("click", () => openHeroModal(hero));
        heroGrid.append(card);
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

function renderItems() {
    const search = itemSearch.value.trim().toLowerCase();

    const filtered = itemData.filter(item => {
        const categoryMatch = currentItemCategory === "all" ||
            item.category === currentItemCategory;
        return categoryMatch && item.name.toLowerCase().includes(search);
    });

    itemsGrid.innerHTML = "";
    itemEmpty.style.display = filtered.length ? "none" : "block";

    filtered.forEach(item => {
        const card = document.createElement("article");
        card.className = "item-card";

        const image = document.createElement("img");
        image.src = itemImageUrl(item.image);
        image.alt = item.name;
        image.onerror = () => image.style.display = "none";

        const info = document.createElement("div");
        info.className = "item-info";

        const name = document.createElement("h3");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = `${item.price} золота`;

        const addButton = document.createElement("button");
        addButton.className = "add-item";
        addButton.textContent = "В инвентарь";
        addButton.addEventListener("click", () => addToInventory(item));

        info.append(name, price, addButton);
        card.append(image, info);
        itemsGrid.append(card);
    });
}

function renderPicker() {
    const search = pickerSearch.value.trim().toLowerCase();
    const filtered = itemData.filter(item =>
        item.name.toLowerCase().includes(search)
    );

    pickerGrid.innerHTML = "";

    filtered.forEach(item => {
        const button = document.createElement("button");
        button.className = "picker-item";

        const image = document.createElement("img");
        image.src = itemImageUrl(item.image);
        image.alt = item.name;
        image.onerror = () => image.style.display = "none";

        const text = document.createElement("span");
        text.textContent = item.name;

        const price = document.createElement("small");
        price.textContent = `${item.price} золота`;

        text.append(price);
        button.append(image, text);
        button.addEventListener("click", () => addToInventory(item));
        pickerGrid.append(button);
    });
}

function addToInventory(item) {
    const emptyIndex = inventory.findIndex(slot => slot === null);

    if (emptyIndex === -1) {
        alert("Все шесть слотов инвентаря заняты.");
        return;
    }

    inventory[emptyIndex] = item;
    renderInventory();
}

function removeFromInventory(index) {
    inventory[index] = null;
    renderInventory();
}

function renderInventory() {
    const container = document.getElementById("inventory");
    container.innerHTML = "";

    inventory.forEach((item, index) => {
        const slot = document.createElement("div");
        slot.className = "inventory-slot";

        if (item) {
            const image = document.createElement("img");
            image.src = itemImageUrl(item.image);
            image.alt = item.name;

            const remove = document.createElement("button");
            remove.textContent = "×";
            remove.setAttribute("aria-label", "Убрать предмет");
            remove.addEventListener("click", () => removeFromInventory(index));

            slot.title = `${item.name}: ${item.price} золота`;
            slot.append(image, remove);
        } else {
            const empty = document.createElement("span");
            empty.className = "slot-empty";
            empty.textContent = "+";
            slot.append(empty);
        }

        container.append(slot);
    });

    updateNetworth();
}

function updateNetworth() {
    const itemTotal = inventory.reduce((sum, item) =>
        sum + (item ? item.price : 0), 0);

    const gold = Math.max(0, Number(document.getElementById("extraGold").value) || 0);
    const total = itemTotal + gold;

    document.getElementById("itemTotal").textContent = itemTotal.toLocaleString("ru-RU");
    document.getElementById("goldTotal").textContent = gold.toLocaleString("ru-RU");
    document.getElementById("networthTotal").textContent = total.toLocaleString("ru-RU");
}

document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        currentFilter = button.dataset.filter;
        renderHeroes();
    });
});

document.querySelectorAll(".item-filter").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".item-filter").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        currentItemCategory = button.dataset.category;
        renderItems();
    });
});

heroSearch.addEventListener("input", renderHeroes);
itemSearch.addEventListener("input", renderItems);
pickerSearch.addEventListener("input", renderPicker);

document.getElementById("extraGold").addEventListener("input", updateNetworth);

document.getElementById("resetInventory").addEventListener("click", () => {
    inventory = Array(6).fill(null);
    renderInventory();
});

document.getElementById("modalClose").addEventListener("click", closeHeroModal);

modal.addEventListener("click", event => {
    if (event.target === modal) closeHeroModal();
});

const sides = [
    {
        name: "RADIANT",
        eyebrow: "THE LIGHT",
        description: "Силы Света. База Radiant расположена в юго-западной части карты. Их территория окружена зелёными лесами.",
        location: "ЮГО-ЗАПАД",
        className: "radiant"
    },
    {
        name: "DIRE",
        eyebrow: "THE DARKNESS",
        description: "Силы Тьмы. База Dire находится в северо-восточной части карты. Их территория отличается мрачным ландшафтом.",
        location: "СЕВЕРО-ВОСТОК",
        className: "dire"
    }
];

let currentSide = 0;

function showSide(index) {
    currentSide = (index + sides.length) % sides.length;
    const side = sides[currentSide];

    const card = document.getElementById("sideCard");
    card.className = `side-card ${side.className}`;

    document.getElementById("sideName").textContent = side.name;
    document.getElementById("sideEyebrow").textContent = side.eyebrow;
    document.getElementById("sideDescription").textContent = side.description;
    document.getElementById("sideLocation").textContent = side.location;

    document.querySelectorAll(".dot").forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSide);
    });
}

document.getElementById("sidePrev").addEventListener("click", () => showSide(currentSide - 1));
document.getElementById("sideNext").addEventListener("click", () => showSide(currentSide + 1));

document.querySelectorAll(".dot").forEach(dot => {
    dot.addEventListener("click", () => showSide(Number(dot.dataset.side)));
});

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

function closeMenu() {
    navigation.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("click", event => {
    if (!navigation.contains(event.target) && !menuToggle.contains(event.target)) {
        closeMenu();
    }
});

document.getElementById("contactForm").addEventListener("submit", event => {
    event.preventDefault();

    const message = {
        name: document.getElementById("contactName").value.trim(),
        email: document.getElementById("contactEmail").value.trim(),
        text: document.getElementById("contactMessage").value.trim(),
        date: new Date().toISOString()
    };

    const saved = JSON.parse(localStorage.getItem("ancientHubMessages") || "[]");
    saved.push(message);
    localStorage.setItem("ancientHubMessages", JSON.stringify(saved));

    document.getElementById("formStatus").textContent =
        "Сообщение сохранено в браузере.";

    event.target.reset();
});

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".navigation a[href^='#']");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 120) {
            current = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMenu();
        closeHeroModal();
    }
});

renderHeroes();
renderItems();
renderPicker();
renderInventory();
showSide(0);
