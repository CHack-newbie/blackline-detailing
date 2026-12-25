
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(event) {
        const sekcja = document.getElementById(
            this.getAttribute("href").slice(1)
        );

        if (!sekcja) return;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        event.preventDefault();

        const start = window.scrollY;
        const cel = sekcja.getBoundingClientRect().top + start;
        const dystans = cel - start;
        const czas = 800;
        const poczatek = performance.now();

        function animacja(teraz) {
            const postep = Math.min((teraz - poczatek) / czas, 1);
            const efekt = (1 - Math.cos(postep * Math.PI)) / 2;

            window.scrollTo(0, start + dystans * efekt);

            if (postep < 1) {
                requestAnimationFrame(animacja);
            }
        }

        requestAnimationFrame(animacja);
    });
});
const lightbox = document.getElementById("lightbox");
const duzeZdjecie = document.getElementById("duze-zdjecie");

document.querySelectorAll(".zdjecia img").forEach(img => {
    img.addEventListener("click", () => {
        duzeZdjecie.src = img.src;
        duzeZdjecie.alt = img.alt;
        lightbox.showModal();
    });
});

document.getElementById("zamknij").addEventListener("click", () => {
    lightbox.close();
});
document.getElementById("formularz").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("status").textContent =
        "Formularz działa! To wersja demonstracyjna.";

    this.reset();
});