
// МОБИЛЬНОЕ МЕНЮ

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


// ФИЛЬТРАЦИЯ ГЕРОЕВ

const filters = document.querySelectorAll(".filter");
const heroCards = document.querySelectorAll(".hero-card");
const heroSearch = document.getElementById("heroSearch");
const emptyState = document.getElementById("emptyState");

let currentFilter = "all";

function filterHeroes() {
    const searchText = heroSearch.value.toLowerCase().trim();
    let visibleCount = 0;

    heroCards.forEach(card => {
        const name = card.dataset.name.toLowerCase();
        const attribute = card.dataset.attr;

        const matchesFilter =
            currentFilter === "all" ||
            currentFilter === attribute;

        const matchesSearch = name.includes(searchText);

        if (matchesFilter && matchesSearch) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    emptyState.hidden = visibleCount !== 0;
}

filters.forEach(button => {
    button.addEventListener("click", () => {
        filters.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        filterHeroes();
    });
});

heroSearch.addEventListener("input", filterHeroes);


// МОДАЛЬНОЕ ОКНО ГЕРОЯ

const modal = document.getElementById("heroModal");
const modalClose = document.getElementById("modalClose");

const modalImage = document.getElementById("modalImage");
const modalName = document.getElementById("modalName");
const modalRole = document.getElementById("modalRole");
const modalDescription = document.getElementById("modalDescription");

heroCards.forEach(card => {
    card.addEventListener("click", () => {

        const name = card.dataset.name;
        const role = card.dataset.role;
        const description = card.dataset.description;
        const image = card.dataset.image;

        modalName.textContent = name;
        modalRole.textContent = role;
        modalDescription.textContent = description;

        modalImage.src =
            `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${image}.png`;

        modalImage.alt = name;

        modal.classList.add("show");
    });
});

modalClose.addEventListener("click", () => {
    modal.classList.remove("show");
});

modal.addEventListener("click", event => {
    if (event.target === modal) {
        modal.classList.remove("show");
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        modal.classList.remove("show");
    }
});


// ФОРМА ОБРАТНОЙ СВЯЗИ

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", event => {
    event.preventDefault();

    formStatus.textContent = "";
    formStatus.classList.remove("error");

    if (!contactForm.reportValidity()) {
        return;
    }

    const formData = new FormData(contactForm);

    const message = {
        name: formData.get("name").trim(),
        email: formData.get("email").trim(),
        message: formData.get("message").trim(),
        date: new Date().toISOString()
    };

    if (message.name.length < 2 ||
        message.message.length < 10) {

        formStatus.textContent =
            "Проверь введённые данные.";

        formStatus.classList.add("error");
        return;
    }

    try {
        const savedMessages = JSON.parse(
            localStorage.getItem("ancientHubMessages") || "[]"
        );

        savedMessages.push(message);

        localStorage.setItem(
            "ancientHubMessages",
            JSON.stringify(savedMessages)
        );

        formStatus.textContent =
            "Сообщение успешно сохранено! Спасибо.";

        contactForm.reset();

    } catch (error) {
        formStatus.textContent =
            "Не удалось сохранить сообщение.";

        formStatus.classList.add("error");
    }
});


// ПОДСВЕТКА АКТИВНОГО РАЗДЕЛА

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".header nav a");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navLinks.forEach(link => {

                const isActive =
                    link.getAttribute("href") ===
                    "#" + entry.target.id;

                link.classList.toggle("active", isActive);
            });
        }
    });

}, {
    rootMargin: "-35% 0px -55% 0px"
});

sections.forEach(section => {
    observer.observe(section);
});
