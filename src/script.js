// Dropdown menu toggle (mobile & accessible state)
const menuToggle = document.getElementById("menuToggle");
const navDropdown = document.getElementById("navDropdown");

if (menuToggle && navDropdown) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navDropdown.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (event) => {
        if (!event.target.closest(".navbar")) {
            navDropdown.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}

// Generic modal helper
function bindModal(openBtnId, modalId, closeBtnId) {
    const modal = document.getElementById(modalId);
    const closeBtn = document.getElementById(closeBtnId);
    const openBtn = openBtnId ? document.getElementById(openBtnId) : null;

    if (!modal) return;

    const close = () => {
        modal.hidden = true;
    };

    if (openBtn) {
        openBtn.addEventListener("click", () => {
            modal.hidden = false;
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", close);
    }

    modal.addEventListener("click", (event) => {
        if (event.target === modal) close();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !modal.hidden) close();
    });
}

bindModal("openModalBtn", "infoModal", "closeModalBtn");
bindModal(null, "successModal", "closeSuccessBtn");

// Form validation on contact.html
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const nameInput = document.getElementById("name");
        const emailInput = document.getElementById("email");
        const topicInput = document.getElementById("topic");
        const messageInput = document.getElementById("message");

        const setError = (id, msg) => {
            document.getElementById(id).textContent = msg;
        };

        let valid = true;
        setError("nameError", "");
        setError("emailError", "");
        setError("topicError", "");
        setError("messageError", "");

        if (nameInput.value.trim().length < 2) {
            setError("nameError", "Enter at least 2 characters.");
            valid = false;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailInput.value.trim())) {
            setError("emailError", "Enter a valid email address.");
            valid = false;
        }

        if (!topicInput.value) {
            setError("topicError", "Please choose a topic.");
            valid = false;
        }

        if (messageInput.value.trim().length < 10) {
            setError("messageError", "Message must be at least 10 characters.");
            valid = false;
        }

        if (!valid) return;

        const successModal = document.getElementById("successModal");
        const summary = document.getElementById("successSummary");
        summary.textContent = `Thanks, ${nameInput.value.trim()} — your "${topicInput.value}" message passed validation.`;
        successModal.hidden = false;
        contactForm.reset();
    });
}