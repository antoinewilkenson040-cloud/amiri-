
document.addEventListener("DOMContentLoaded", () => {
  const languageSelect = document.getElementById("language");

  const translations = {
    fr: {
      welcome: "BIENVENUE CHEZ AMIRI",
      title: "L'élégance à portée de main.",
      description: "Découvrez une sélection de produits de qualité, pensée pour votre quotidien.",
      shop: "Découvrir la boutique"
    },
    ht: {
      welcome: "BYENVENI LAKAY AMIRI",
      title: "Elegans nan men ou.",
      description: "Dekouvri yon seleksyon pwodwi kalite pou lavi chak jou.",
      shop: "Dekouvri boutik la"
    },
    en: {
      welcome: "WELCOME TO AMIRI",
      title: "Elegance at your fingertips.",
      description: "Discover a selection of quality products for your everyday life.",
      shop: "Explore the store"
    }
  };

  function changeLanguage(language) {
    const content = translations[language];
    if (!content) return;

    document.querySelector(".hero .eyebrow").textContent = content.welcome;
    document.querySelector(".hero h1").textContent = content.title;
    document.querySelector(".hero > p:not(.eyebrow)").textContent = content.description;
    document.querySelector(".hero .primary-button").textContent = content.shop;

    document.documentElement.lang = language;
  }

  if (languageSelect) {
    languageSelect.addEventListener("change", (event) => {
      changeLanguage(event.target.value);
    });
  }

  console.log("AMIRI est prêt !");
});
