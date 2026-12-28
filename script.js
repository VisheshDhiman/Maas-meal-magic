/* Maa's Meal Mate – vanilla JavaScript */
(() => {
  "use strict";

  const grid = document.getElementById("mealGrid");
  const surpriseBtn = document.getElementById("surprise");
  const categoryFilter = document.getElementById("category");
  const speedFilter = document.getElementById("speed");
  const modal = document.getElementById("modal");
  const modalBody = document.getElementById("modalBody");
  const closeBtn = document.querySelector(".mclose");
  const toast = document.getElementById("toast");

  const tabs = [...document.querySelectorAll(".tab")];

  let lastMeal = null;
  let toastTimer;

  const escapeHTML = value =>
    String(value).replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));

  const getName = meal =>
    meal.querySelector("h3")?.textContent.trim() || "Homemade Indian dish";

  const getCategory = meal => {
    const t = meal.querySelector(".tag")?.textContent.trim().toLowerCase() || "";

    if (t.includes("special non-veg")) return "specialnonveg";
    if (t.includes("special veg")) return "specialveg";
    if (t.includes("non-veg")) return "nonveg";
    if (t.includes("veg")) return "veg";

    return "all";
  };

  const getMinutes = meal =>
    Number(meal.querySelector(".meta")?.textContent.match(/(\d+)\s*min/i)?.[1] || 30);

  const getSpeed = meal =>
    getMinutes(meal) < 20 ? "quick" : "long";

  const youtubeUrl = name =>
    `https://www.youtube.com/results?search_query=${encodeURIComponent(name + " Indian recipe")}`;

  function recipeFor(name, category, minutes) {
    const n = name.toLowerCase();

    let ingredients = [
      "2 tbsp oil or ghee",
      "1 medium onion, finely chopped",
      "2 medium tomatoes, chopped",
      "1 tsp ginger-garlic paste",
      "½ tsp turmeric powder",
      "1 tsp coriander powder",
      "½ tsp red chilli powder",
      "½ tsp cumin seeds",
      "Salt to taste",
      "2 tbsp fresh coriander"
    ];

    let steps = [
      `Wash, measure and prepare the ingredients for ${name}.`,
      "Heat oil or ghee in a kadai. Add cumin seeds.",
      "Add onion and cook until soft and golden.",
      "Add ginger-garlic paste, tomatoes and powdered spices.",
      "Cook until the masala thickens.",
      "Add the main ingredient and mix gently.",
      "Cover and cook until fully cooked and tender.",
      "Garnish with fresh coriander and serve hot."
    ];

    if (n.includes("poha")) {
      ingredients = [
        "2 cups thick poha",
        "1 small onion, chopped",
        "½ cup green peas",
        "2 tbsp peanuts",
        "1 green chilli",
        "½ tsp mustard seeds",
        "8–10 curry leaves",
        "¼ tsp turmeric",
        "1 tbsp oil",
        "Salt to taste",
        "½ lemon",
        "Fresh coriander"
      ];

      steps = [
        "Rinse poha briefly in a sieve and let it soften for 5 minutes.",
        "Heat oil. Add mustard seeds, peanuts, curry leaves and green chilli.",
        "Add onion and peas. Cook until soft.",
        "Add turmeric and salt.",
        "Fold in the softened poha gently.",
        "Cover and steam for 2–3 minutes.",
        "Add lemon juice and coriander. Serve warm."
      ];

    } else if (n.includes("paneer")) {
      ingredients = [
        "200 g paneer, cubed or crumbled",
        "2 tbsp oil or butter",
        "1 medium onion, chopped",
        "2 medium tomatoes, puréed",
        "1 tsp ginger-garlic paste",
        "½ tsp cumin seeds",
        "½ tsp turmeric powder",
        "1 tsp coriander powder",
        "½ tsp garam masala",
        "2 tbsp cream (optional)",
        "Salt to taste",
        "Fresh coriander"
      ];

    } else if (/dal|khichdi|lobia|rajma|chole/.test(n)) {
      ingredients = [
        "1 cup lentils, beans or chickpeas",
        "3 cups water",
        "1 medium onion, chopped",
        "2 medium tomatoes, chopped",
        "1 tsp ginger-garlic paste",
        "½ tsp turmeric powder",
        "1 tsp cumin seeds",
        "1 tsp coriander powder",
        "½ tsp garam masala",
        "1–2 tbsp ghee or oil",
        "Salt to taste",
        "Fresh coriander"
      ];

      steps = [
        "Rinse the lentils or soaked beans well.",
        "Pressure-cook with water and turmeric until soft.",
        "Heat ghee or oil in a pan.",
        "Add cumin, onion and ginger-garlic paste.",
        "Add tomatoes, coriander powder and salt.",
        "Add cooked lentils or beans.",
        "Simmer for 8–10 minutes.",
        "Finish with garam masala and coriander."
      ];

    } else if (/chicken|fish|prawn/.test(n)) {
      ingredients = [
        "500 g chicken, fish or cleaned prawns",
        "½ cup plain yogurt (optional)",
        "1 medium onion, chopped",
        "2 medium tomatoes",
        "1 tbsp ginger-garlic paste",
        "½ tsp turmeric powder",
        "1 tsp coriander powder",
        "½ tsp red chilli powder",
        "½ tsp garam masala",
        "2 tbsp oil",
        "Salt to taste",
        "Fresh coriander"
      ];

      steps = [
        "Clean and pat dry the chicken, fish or prawns.",
        "Mix with turmeric, salt and yogurt if using.",
        "Heat oil and cook onion until golden.",
        "Add ginger-garlic paste and tomatoes.",
        "Add powdered spices and cook until thick.",
        "Add the main ingredient and mix gently.",
        "Cover and cook until safely cooked through.",
        "Garnish with coriander and serve hot."
      ];

    } else if (/aloo|potato|gobi|baingan|bhindi|lauki|turai|kaddu|methi|saag|vegetable|mushroom/.test(n)) {
      ingredients = [
        "2 cups chopped vegetables",
        "1 medium onion, chopped",
        "1 medium tomato, chopped",
        "1 green chilli",
        "½ tsp cumin seeds",
        "¼ tsp turmeric powder",
        "1 tsp coriander powder",
        "½ tsp red chilli powder",
        "1–2 tbsp oil",
        "Salt to taste",
        "Fresh coriander"
      ];

    } else if (/biryani|tahri|chawal/.test(n)) {
      ingredients = [
        "1½ cups basmati rice",
        "2 cups mixed vegetables or main ingredient",
        "1 medium onion, sliced",
        "1 tomato, chopped",
        "1 tbsp ginger-garlic paste",
        "1 tsp biryani masala",
        "½ tsp turmeric powder",
        "2 tbsp oil or ghee",
        "2½ cups water",
        "Salt to taste",
        "Mint and coriander leaves"
      ];

      steps = [
        "Wash and soak rice for 20 minutes.",
        "Heat oil or ghee in a heavy pot.",
        "Add whole spices and onion. Cook until golden.",
        "Add vegetables, tomato and powdered spices.",
        "Add drained rice and mix gently.",
        "Add water and salt.",
        "Cover and cook on low heat until rice is tender.",
        "Rest for 5–10 minutes and garnish."
      ];

    } else if (/sandwich|toast/.test(n)) {
      ingredients = [
        "4 slices bread",
        "½ cup chopped vegetables or filling",
        "2 tbsp butter",
        "2 tbsp green chutney",
        "¼ cup grated cheese (optional)",
        "Salt and black pepper",
        "½ tsp chaat masala"
      ];

      steps = [
        "Mix the filling with salt, pepper and chaat masala.",
        "Spread chutney on the bread.",
        "Add filling and cheese if using.",
        "Butter the outside of the bread.",
        "Toast until golden and crisp.",
        "Cut and serve warm."
      ];

    } else if (n.includes("pasta")) {
      ingredients = [
        "200 g pasta",
        "2 medium tomatoes",
        "2 garlic cloves, minced",
        "1 tbsp olive oil or butter",
        "½ tsp chilli flakes",
        "½ tsp mixed herbs",
        "Salt to taste",
        "¼ cup grated cheese (optional)",
        "Fresh basil or coriander"
      ];
    }

    const prep = Math.max(5, Math.round(minutes * 0.25));

    return {
      ingredients,
      steps,
      prep,
      cook: Math.max(5, minutes - prep),
      total: minutes
    };
  }

  function recipeMarkup(meal) {
    const r = recipeFor(
      getName(meal),
      getCategory(meal),
      getMinutes(meal)
    );

    return `
      <div class="recipe-content">

        <p class="recipe-time">
          ⏱️ Prep: about ${r.prep} min
          · Cook: about ${r.cook} min
          · Total: about ${r.total} min
        </p>

        <h4>Ingredients</h4>

        <ul>
          ${r.ingredients.map(x => `<li>${escapeHTML(x)}</li>`).join("")}
        </ul>

        <h4>Step-by-step method</h4>

        <ol>
          ${r.steps.map(x => `<li>${escapeHTML(x)}</li>`).join("")}
        </ol>

      </div>
    `;
  }

  function prepareCards() {
    grid.querySelectorAll(".meal").forEach(meal => {
      const name = getName(meal);
      const actions = meal.querySelector(".meal-actions");

      if (actions && !actions.querySelector(".youtube-link")) {
        const link = document.createElement("a");

        link.className = "action secondary youtube-link";
        link.href = youtubeUrl(name);
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "▶ YouTube Recipe";

        actions.appendChild(link);
      }

      if (actions && !meal.querySelector(".recipe")) {
        const recipe = document.createElement("div");

        recipe.className = "recipe";
        recipe.setAttribute("role", "dialog");
        recipe.setAttribute("aria-label", `${name} recipe`);
        recipe.innerHTML = `
          <div class="recipe-head">
            <strong class="recipe-title">${escapeHTML(name)}</strong>
            <button type="button" class="recipe-close" aria-label="Close recipe">✕</button>
          </div>
          ${recipeMarkup(meal)}
        `;

        meal.appendChild(recipe);
      }
    });
  }

  function applyFilters() {
    const category = categoryFilter.value;
    const speed = speedFilter.value;

    let count = 0;

    grid.querySelectorAll(".meal").forEach(meal => {
      const show =
        (category === "all" || getCategory(meal) === category) &&
        (speed === "all" || getSpeed(meal) === speed);

      meal.hidden = !show;

      if (show) count++;
    });

    let empty = grid.querySelector(".empty-state");

    if (!count && !empty) {
      empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent =
        "No dishes match these filters. Try another combination.";

      grid.appendChild(empty);

    } else if (count && empty) {
      empty.remove();
    }
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(
      () => toast.classList.remove("show"),
      2500
    );
  }

  function showMeal(meal) {
    const name = getName(meal);

    const description =
      meal.querySelector(".meal-body p")?.textContent.trim() || "";

    const meta =
      meal.querySelector(".meta")?.textContent.trim() || "";

    const tag =
      meal.querySelector(".tag")?.textContent.trim() || "";

    const src =
      meal.querySelector(".meal-top img")?.src || "";

    modalBody.innerHTML = `
      <img
        class="surprise-image"
        src="${escapeHTML(src)}"
        alt="${escapeHTML(name)}"
      >

      <h2>${escapeHTML(name)}</h2>

      <p class="m-desc">
        ${escapeHTML(description)}
      </p>

      <p class="meta">
        ${escapeHTML(meta)}
      </p>

      <span class="tag">
        ${escapeHTML(tag)}
      </span>

      ${recipeMarkup(meal)}

      <div class="modal-foot">

        <a
          class="action secondary youtube-link"
          href="${escapeHTML(youtubeUrl(name))}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ▶ Watch YouTube Recipes
        </a>

        <button
          class="action primary"
          id="tryAnother"
          type="button"
        >
          🎲 Try Another Food
        </button>

      </div>
    `;

    modal.classList.add("open");

    document
      .getElementById("tryAnother")
      .addEventListener("click", surpriseMe);
  }

  function surpriseMe() {
    const meals = [
      ...grid.querySelectorAll(".meal:not([hidden])")
    ];

    if (!meals.length) {
      return showToast("No food found! Try another filter.");
    }

    let choices = meals.filter(meal => meal !== lastMeal);

    if (!choices.length) choices = meals;

    lastMeal =
      choices[Math.floor(Math.random() * choices.length)];

    showMeal(lastMeal);
  }

  function closeRecipe(meal, returnFocus = false) {
    const recipe = meal.querySelector(".recipe");
    const button = meal.querySelector(".recipe-toggle");

    recipe?.classList.remove("open");

    if (button) {
      button.setAttribute("aria-expanded", "false");
      button.textContent = "Recipe + Ingredients";
      if (returnFocus) button.focus();
    }
  }

  function closeAllRecipes() {
    grid.querySelectorAll(".recipe.open").forEach(r => {
      const meal = r.closest(".meal");
      if (meal) closeRecipe(meal);
    });
  }

  grid.addEventListener("click", event => {
    const closeButton = event.target.closest(".recipe-close");

    if (closeButton) {
      const meal = closeButton.closest(".meal");
      if (meal) closeRecipe(meal, true);
      return;
    }

    const button = event.target.closest(".recipe-toggle");

    if (!button) return;

    const meal = button.closest(".meal");
    const recipe = meal?.querySelector(".recipe");

    if (!recipe) return;

    if (recipe.classList.contains("open")) {
      closeRecipe(meal);
      return;
    }

    closeAllRecipes();

    recipe.classList.add("open");
    recipe.scrollTop = 0;

    button.setAttribute("aria-expanded", "true");
    button.textContent = "Hide Recipe";

    recipe.querySelector(".recipe-close")?.focus({ preventScroll: true });
  });

  surpriseBtn?.addEventListener("click", surpriseMe);

  categoryFilter?.addEventListener("change", applyFilters);

  speedFilter?.addEventListener("change", applyFilters);

  closeBtn?.addEventListener("click", () => {
    modal.classList.remove("open");
  });

  modal?.addEventListener("click", event => {
    if (event.target === modal) {
      modal.classList.remove("open");
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      modal.classList.remove("open");
      closeAllRecipes();
    }
  });

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {

      tabs.forEach(item => {
        item.classList.toggle("active", item === tab);
      });

      const sub = document.querySelector(
        "#ideas .section-head .sub"
      );

      const messages = {
        breakfast: "Choose a time of day and discover easy home-style ideas.",
        lunch: "Find comforting homemade dishes for a satisfying afternoon meal.",
        dinner: "Explore delicious home-style ideas for a relaxed evening."
      };

      if (sub) {
        sub.textContent =
          messages[tab.dataset.time] || messages.breakfast;
      }
    });
  });

  prepareCards();
  applyFilters();

})();