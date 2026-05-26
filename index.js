const resourcesData = [
    {
        title: "Programming Language Pragmatics",
        type: "Study Guide",
        description:
            "An intensive 6-day reading plan and structural breakdown of language design paradigms.",
        icon: "fa-book-open",
    },
    {
        title: "Systems Logic & Wasm",
        type: "Architecture",
        description:
            "Low-level control mechanisms using C++ and Go for non-browser environments.",
        icon: "fa-microchip",
    },
    {
        title: "Quantitative Methods",
        type: "Probability",
        description:
            "Applied probability models and statistical approaches for system reliability.",
        icon: "fa-chart-line",
    },
];

const navItems = [
    { href: "#home", text: "Home", isCurrent: true },
    { href: "#categories-section", text: "Library" },
    { href: "#about", text: "About" },
];

const sectionContent = {
    introduction: {
        title: "Cultivate your mind.",
        description:
            "A curated sanctuary for deep technical learning, systems architecture, and foundational theories.",
        ctaTxt: "Join Now",
    },
    mission: {
        title: "Our Principles",
        description: `True understanding isn't built on isolated facts, but on interconnected networks of concepts.
            We favor "Handmade" engineering philosophies, disciplined self-study, and building systems from the ground up.`,
    },
    contact: {
        title: "Join the Cohort",
    },
};

const myModal = document.getElementById("modal");

myModal.addEventListener("show.bs.modal", (event) => {
    const button = event.relatedTarget;

    const title = button.getAttribute("data-bs-title");
    const description = button.getAttribute("data-bs-desc");

    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").textContent = description;
});

const createCard = (item) => {
    const divCol = document.createElement("div");
    divCol.className = "col-12 col-md-6 col-lg-4";

    divCol.innerHTML = `
        <div class="glass p-4 h-100 d-flex flex-column">
            <div class="mb-4">
                <i class="fa-solid ${item.icon} fs-2 text-muted mb-3"></i>
                <span class="badge bg-transparent border border-secondary text-dark rounded-pill float-end">${item.type}</span>
                <h4 class="serif-heading mb-2">${item.title}</h4>
            </div>
            <p class="text-muted flex-grow-1">${item.description}</p>

            <a href="#"
               class="text-decoration-none fw-bold mt-3"
               style="color: var(--toasted-almond);"
               data-bs-toggle="modal"
               data-bs-target="#modal"
               data-bs-title="${item.title}"
               data-bs-desc="${item.description}">
               Read Outline &rarr;
            </a>
        </div>
    `;
    return divCol;
};

const renderCards = (data) => {
    const cards = data.map(createCard);
    return cards;
};

function buildPage() {
    document.querySelector(".nav-brand").textContent = "Trees of Knowledge";
    const navbarList = document.getElementById("navbar-nav");
    navItems.forEach((item) => {
        const listItem = document.createElement("li");
        listItem.classList.add("nav-item");
        if (item.isCurrent) listItem.classList.add("active");
        listItem.innerHTML = `<a href="${item.href}" class="nav-link text-dark fw-medium">${item.text}</a>`;
        navbarList.appendChild(listItem);
    });

    document.querySelector("#introduction > h1").textContent =
        sectionContent.introduction.title;
    document.querySelector("#introduction > p").textContent =
        sectionContent.introduction.description;
    document.querySelector("#introduction > a").textContent =
        sectionContent.introduction.ctaTxt;

    document
        .getElementById("featured")
        .append(...renderCards(resourcesData.slice(0, 2)));
    document.getElementById("resources").append(...renderCards(resourcesData));

    const categories = [
        "All Topics",
        "Computer Science",
        "Mathematics",
        "Engineering",
        "Design",
    ];
    document.getElementById("categories").innerHTML = categories
        .map(
            (cat, idx) => `
        <button class="${idx === 0 ? "btn-pill" : "btn-pill-outline"}">${cat}</button>
    `,
        )
        .join("");

    document.querySelector("#mission > h2").innerText =
        sectionContent.mission.title;
    document.querySelector("#mission > p").innerText =
        sectionContent.mission.description;

    document.querySelector("#contact > h3").innerText =
        sectionContent.contact.title;
    document.querySelector("#input-name").placeholder = "Your Name";
    document.querySelector("#input-email").placeholder = "Email Address";
    document.querySelector("#btn-submit").innerText = "Subscribe";
}

document.getElementById("contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    // do validation for now
    const txtName = document.querySelector("#input-name");
    const txtEmail = document.querySelector("#input-email");
    const formMsg = document.querySelector("#form-msg");
    let timeout = null;
    if (txtName.value.trim() === "" || txtEmail.value.trim() === "") {
        document.querySelector("#form-msg").innerText =
            "Please fill out all fields.";
        timeout = setTimeout(() => {
            formMsg.innerText = "";
        }, 3000);
        return;
    }
    document.querySelector("#form-msg").innerText = "";
    const btnSubmit = document.getElementById("btn-submit");
    txtEmail.value = "";
    txtName.value = "";
    formMsg.innerText = "Form Sent!";
    setTimeout(() => {
        formMsg.innerText = "";
    }, 3000);
});

buildPage();
