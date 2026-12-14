(function () {
  "use strict";

  /* ── 1. Вставляем шапку и навигацию ───────────────── */
  function injectTopbar() {
    const topbar = document.getElementById("topbar");
    if (!topbar) return;

    const currentKey = document.body.dataset.section || "";
    const sections = Object.entries(MENU);

    topbar.innerHTML = `
      <div class="brand">
        <a href="index.html">Tutto Bene</a>
        <span>· Книга меню</span>
      </div>
      <nav class="nav">
        ${sections.map(([key, sec]) => {
          const active = key === currentKey ? 'class="active"' : "";
          const label = (sec.icon || "") + " " + sec.title;
          return `<a href="${key}.html" ${active}>${label}</a>`;
        }).join("")}
      </nav>
    `;
  }

  /* ── 2. Сборка карточки блюда (эмодзи-версия) ─────── */
  function renderDish(dish, colors) {
    const metaBadges = [];
    if (dish.time)   metaBadges.push(`<span class="badge time">⏱ ${dish.time}</span>`);
    if (dish.upsell) metaBadges.push(`<span class="badge upsell">🍷 ${dish.upsell}</span>`);
    if (dish.note)   metaBadges.push(`<span class="badge note">💡 ${dish.note}</span>`);

    const metaHTML = metaBadges.length
      ? `<div class="dish-meta">${metaBadges.join("")}</div>` : "";

    const compHTML = (dish.comp && dish.comp.length) ? `
      <div class="dish-comp">
        <span class="dish-comp-title">Состав</span>
        <div class="chips">${dish.comp.map(i => `<span>${i}</span>`).join("")}</div>
      </div>` : "";

    const descHTML = dish.desc ? `<p class="dish-desc">${dish.desc}</p>` : "";
    const emoji = dish.emoji || "🍽";

    return `
      <article class="dish" style="--c1:${colors[0]}; --c2:${colors[1]};">
        <div class="dish-photo"><span class="emoji">${emoji}</span></div>
        <div class="dish-body">
          <h3 class="dish-title">${dish.name}</h3>
          ${descHTML}
          ${metaHTML}
          ${compHTML}
        </div>
      </article>
    `;
  }

  /* ── 3. Страница раздела с блюдами ─────────────────── */
  function renderDishesPage(section) {
    const content = document.getElementById("content");
    const { title, icon, subtitle, colors, dishes } = section;

    content.innerHTML = `
      <h1 class="page-head" style="--c1:${colors[0]}; --c2:${colors[1]};">
        <span class="ico">${icon}</span>
        ${title}
      </h1>
      <p class="page-sub">${subtitle}</p>
      <div class="dishes">
        ${dishes.map(d => renderDish(d, colors)).join("")}
      </div>
    `;
  }

  /* ── 4. Страница напитков ─────────────────────────── */
  function renderDrinksPage(section) {
    const content = document.getElementById("content");
    const { title, icon, subtitle, colors, groups } = section;

    const groupsHTML = groups.map(g => `
      <div class="drink-group">
        <h3 class="drink-group-title">${g.title}</h3>
        <div class="drinks-grid">
          ${g.items.map(it => `
            <div class="drink-card">
              <strong>${it.name}</strong>
              <small>${it.desc}</small>
            </div>`).join("")}
        </div>
      </div>
    `).join("");

    content.innerHTML = `
      <h1 class="page-head" style="--c1:${colors[0]}; --c2:${colors[1]};">
        <span class="ico">${icon}</span>
        ${title}
      </h1>
      <p class="page-sub">${subtitle}</p>
      ${groupsHTML}
    `;
  }

  /* ── 5. Точка входа ───────────────────────────────── */
  function init() {
    injectTopbar();

    const key = document.body.dataset.section;
    if (!key) return;

    const section = MENU[key];
    if (!section) {
      document.getElementById("content").innerHTML =
        `<p>Раздел «${key}» не найден.</p>`;
      return;
    }

    if (section.type === "drinks") {
      renderDrinksPage(section);
    } else {
      renderDishesPage(section);
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();