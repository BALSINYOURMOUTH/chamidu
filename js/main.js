import { CONTACT, createWhatsAppUrl } from "./whatsapp.js";

document.documentElement.classList.add("js");

const menuToggle = document.querySelector("#menuToggle");
const primaryNavigation = document.querySelector("#primaryNavigation");

if (menuToggle && primaryNavigation) {
  const setNavigationOpen = (isOpen) => {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "මෙනුව වසන්න" : "මෙනුව විවෘත කරන්න");
    primaryNavigation.classList.toggle("is-open", isOpen);
  };

  menuToggle.addEventListener("click", () => {
    setNavigationOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  primaryNavigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) setNavigationOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setNavigationOpen(false);
      menuToggle.focus();
    }
  });
}

const orderMessages = {
  delivery: "ආයුබෝවන්! කහවත්ත (Kahawatha), ගොඩකවෙල (Godakawela) හෝ පැල්මඩුල්ල (Palmadulla) අවට බෙදාහැරීම ගැන විමසීමට කැමතියි. මගේ ප්‍රදේශය/ලිපිනය: ",
  pickup: "ආයුබෝවන්! ඇණවුමක් පැමිණ ලබාගැනීම ගැන විමසීමට කැමතියි."
};

document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
  const message = orderMessages[link.dataset.orderOption] ?? "ආයුබෝවන්! SP නිෂ්පාදන සමඟ සම්බන්ධ වීමට කැමතියි.";
  link.href = createWhatsAppUrl(message);
});

document.querySelectorAll("[data-phone-link]").forEach((link) => {
  const index = Number(link.dataset.phoneIndex);
  const phone = CONTACT.phones[index];
  if (!phone) return;
  link.href = `tel:+${phone}`;
  if (link.hasAttribute("data-phone-display")) {
    link.textContent = `0${phone.slice(2)}`;
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();

const heroImage = document.querySelector("#heroImage");
function showHeroFallback() {
  heroImage.hidden = true;
  heroImage.parentElement.classList.remove("image-loaded");
  heroImage.parentElement.classList.add("image-missing");
}

function showHeroImage() {
  heroImage.parentElement.classList.add("image-loaded");
}

heroImage.addEventListener("error", showHeroFallback, { once: true });
heroImage.addEventListener("load", showHeroImage, { once: true });
if (heroImage.complete) {
  if (heroImage.naturalWidth > 0) showHeroImage();
  else showHeroFallback();
}

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll("[data-reveal]").forEach((element) => {
    element.classList.add("reveal-pending");
    revealObserver.observe(element);
  });
}
