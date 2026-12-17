const examplesData = {
  contrast: {
    weak: "Using dark purple text on a black background with the same font size for headings and paragraphs makes important content hard to notice.",
    strong: "Using bold white headlines, vibrant purple highlights, and a large call-to-action button instantly draws the user's eye to key actions."
  },
  repetition: {
    weak: "Every card uses a different border radius, random font family, and unrelated icon style, making the page feel chaotic.",
    strong: "All four cards share the exact same rounded glowing border, numbered badge, font family, and purple color palette for visual harmony."
  },
  alignment: {
    weak: "Text, images, and buttons are placed randomly with uneven spacing, creating a messy and confusing layout.",
    strong: "Headlines, icons, paragraphs, and cards line up along a clean grid so the eye flows smoothly across the page."
  },
  proximity: {
    weak: "Icons are placed far away from their labels, and unrelated descriptions are squeezed right next to each other.",
    strong: "Each number badge, title, description, and illustration are grouped closely inside their own card to show they belong together."
  }
};

const weakText = document.getElementById("weak-text");
const strongText = document.getElementById("strong-text");
const tabButtons = document.querySelectorAll(".tab-btn");
const cards = document.querySelectorAll(".card");

function updateExample(principle) {
  const data = examplesData[principle];
  if (!data) return;

  weakText.textContent = data.weak;
  strongText.textContent = data.strong;

  tabButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.principle === principle);
  });

  cards.forEach((card) => {
    card.classList.toggle("active-card", card.dataset.principle === principle);
  });
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => updateExample(btn.dataset.principle));
});

cards.forEach((card) => {
  card.addEventListener("click", () => {
    updateExample(card.dataset.principle);
    document.getElementById("examples").scrollIntoView({ behavior: "smooth" });
  });
});

// Initialize default view
updateExample("contrast");