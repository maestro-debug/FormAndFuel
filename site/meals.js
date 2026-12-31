 'use strict';
(() => {
  const get = id => document.getElementById(id);
  const controls = get('meal-controls'), form = get('meal-filters');
  const diet = get('diet'), category = get('meal-category'), time = get('meal-time');
  const search = get('recipe-search'), servings = get('servings'), status = get('meal-count');
  const cards = [...document.querySelectorAll('#recipes article')].map(card => ({
    card, tags: card.dataset.diet.split(' '), base: card.dataset.baseIngredients.split('; '),
    haystack: `${card.querySelector('h2').textContent} ${card.dataset.baseIngredients}`.toLowerCase()
  }));
  const tokensFor = input => input.trim().toLowerCase().split(/\s+/).filter(Boolean);
  function filter() {
    const tokens = tokensFor(search.value); let count = 0;
    for (const {card, tags, haystack} of cards) {
      card.hidden = (diet.value !== 'all' && !tags.includes(diet.value)) ||
        (category.value !== 'all' && card.dataset.category !== category.value) ||
        (time.value !== 'all' && Number(card.dataset.minutes) > Number(time.value)) ||
        !tokens.every(token => haystack.includes(token));
      if (!card.hidden) count++;
    }
    status.textContent = count ? `${count} of ${cards.length} recipes` : 'No recipes match. Try clearing a filter.';
  }
  const number = new Intl.NumberFormat('en', {maximumFractionDigits: 2});
  const singular = {apples:'apple', bananas:'banana', carrots:'carrot', eggs:'egg', peppers:'pepper', wraps:'wrap', fillets:'fillet', cans:'can'};
  const irregular = {mango:'mangoes'};
  function scaleIngredient(item, portions) {
    const m = /^(\d+(?:\.\d+)?)\s+(?:(g|mL|tbsp|tsp)\s+)?(.+)$/.exec(item);
    if (!m || portions === 3) return item;
    const [, qty, unit, label] = m, amount = Number(qty) * portions / 3;
    if (unit) return `${number.format(amount)} ${unit} ${label}`;
    if (/^cans? /.test(label)) return `${number.format(amount)} ${label.replace(/^cans? /, amount > 1 ? 'cans ' : 'can ')}`;
    const words = label.split(' '), last = words.pop(), one = singular[last] || last;
    const noun = amount > 1 ? irregular[one] || `${one}s` : one;
    return `${number.format(amount)} ${[...words, noun].join(' ')}`;
  }
  function scale() {
    const n = Number(servings.value);
    for (const {card, base} of cards) {
      const label = document.createElement('strong'); label.textContent = 'Ingredients: ';
      card.querySelector('[data-ingredients]').replaceChildren(label, base.map(item => scaleIngredient(item, n)).join('; ') + '.');
      card.querySelector('[data-portions]').textContent = `${n} ${n === 1 ? 'portion' : 'portions'}`;
    }
  }
  function revealLinkedRecipe() {
    const id = location.hash.slice(1);
    const entry = cards.find(({card}) => card.id === id);
    if (!entry) return;
    if (entry.card.hidden) { const n = servings.value; form.reset(); servings.value = n; filter(); }
    entry.card.querySelector('details').open = true;
    requestAnimationFrame(() => entry.card.scrollIntoView({block:'start'}));
  }
  form.addEventListener('submit', event => event.preventDefault());
  search.addEventListener('input', filter);
  [diet, category, time].forEach(input => input.addEventListener('change', filter));
  servings.addEventListener('change', scale);
  get('meal-reset').addEventListener('click', () => { const n = servings.value; form.reset(); servings.value = n; filter(); });
  window.addEventListener('hashchange', revealLinkedRecipe);
  controls.hidden = false; filter(); scale(); revealLinkedRecipe();
})();
