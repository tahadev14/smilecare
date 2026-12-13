
"use strict";

// =========================
// SUPABASE CONNECTION
// =========================

const SUPABASE_URL = "https://novcyuwhdlartqljqyfy.supabase.co";

const SUPABASE_KEY = "sb_publishable_DnFxNqf-i5RymVecDgKBBQ_ArkX3Fn3";

if (!window.supabase) {
    console.error("Supabase library did not load. Check internet and script order.");
}

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.innerHTML = isOpen
            ? '<i class="fas fa-xmark"></i>'
            : '<i class="fas fa-bars"></i>';
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
}


// =========================
// APPOINTMENT DATE
// =========================

const dateInput = document.getElementById("date");

function getLocalToday() {
    const today = new Date();

    return new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];
}

if (dateInput) {
    dateInput.min = getLocalToday();
}


// =========================
// APPOINTMENT FORM
// =========================

const appointmentForm = document.getElementById("appointmentForm");
const formMessage = document.getElementById("formMessage");

if (appointmentForm && formMessage) {

    appointmentForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!appointmentForm.checkValidity()) {
            appointmentForm.reportValidity();
            return;
        }

        const booking = {
            full_name: document.getElementById("fullName").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            email: document.getElementById("email").value.trim() || null,
            department: document.getElementById("department").value,
            appointment_date: document.getElementById("date").value,
            preferred_time: document.getElementById("time").value
        };

        const submitButton = appointmentForm.querySelector(
            'button[type="submit"]'
        );

        submitButton.disabled = true;
        submitButton.textContent = "Submitting...";

        formMessage.style.color = "#0878e8";
        formMessage.textContent = "Submitting your request...";

        try {
            const { error } = await supabaseClient
                .from("appointments")
                .insert([booking]);

            if (error) {
                throw error;
            }

            formMessage.style.color = "green";
            formMessage.textContent =
                "Your appointment request has been received. The hospital will contact you to confirm.";

            appointmentForm.reset();

            if (dateInput) {
                dateInput.min = getLocalToday();
            }

        } catch (error) {
            console.error("Appointment submission error:", error);

            formMessage.style.color = "red";
            formMessage.textContent =
                "Your request could not be submitted. Please try again later.";

        } finally {
            submitButton.disabled = false;
            submitButton.innerHTML =
                'Submit Request <i class="fas fa-arrow-right"></i>';
        }
    });
}


// =========================
// FAQ / FUTURE EXTENSIONS
// =========================


// =========================
// SCROLL REVEAL ANIMATIONS
// =========================

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    document.querySelectorAll(".reveal").forEach(element => {
        observer.observe(element);
    });
} else {
    document.querySelectorAll(".reveal").forEach(element => {
        element.classList.add("show");
    });
}


// =========================
// CURRENT YEAR
// =========================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
