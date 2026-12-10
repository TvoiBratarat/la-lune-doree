(() => {
  // Approximate restaurant service times per portion. Long braises are prepared
  // before service, so these values estimate finishing/plating, not total recipe time.
  const recipes = [
    { station: 'hot', minutes: 10 }, // onion soup
    { station: 'cold', minutes: 10 }, // salade niçoise
    { station: 'hot', minutes: 12 }, // escargots
    { station: 'hot', minutes: 12 }, // beef bourguignon (pre-braised)
    { station: 'hot', minutes: 16 }, // duck confit (pre-cooked)
    { station: 'hot', minutes: 12 }, // ratatouille
    { station: 'hot', minutes: 18 }, // bouillabaisse
    { station: 'dessert', minutes: 12 }, // tarte tatin
    { station: 'dessert', minutes: 8 }, // crème brûlée
    { station: 'dessert', minutes: 5 }, // berry sorbet
    { station: 'dessert', minutes: 8 }, // lemon tart
    { station: 'cold', minutes: 8 }, // leeks vinaigrette
    { station: 'cold', minutes: 5 }, // cheese plate
    { station: 'hot', minutes: 18 }, // steak au poivre
    { station: 'cold', minutes: 12 }, // beef tartare
    { station: 'hot', minutes: 16 }, // poulet basquaise
    { station: 'hot', minutes: 12 }, // moules marinières
    { station: 'hot', minutes: 12 }, // quiche lorraine
    { station: 'hot', minutes: 15 }, // salmon with sorrel
    { station: 'dessert', minutes: 10 }, // profiteroles
    { station: 'dessert', minutes: 12 }, // crêpes Suzette
    { station: 'dessert', minutes: 5 } // chocolate mousse
  ];

  const words = {
    ja: { prep: '目安（1人前）', minutes: '分', station: '複数の厨房担当が並行して調理した場合の目安' },
    en: { prep: 'per serving (estimate)', minutes: 'min', station: 'estimated with kitchen stations working in parallel' },
    fr: { prep: 'par portion (estimation)', minutes: 'min', station: 'estimation avec les postes de cuisine travaillant en parallèle' }
  };

  const getLanguage = () => words[document.documentElement.lang] || words.ja;
  const byId = id => document.getElementById(id);
  let refreshTimer;
  let isUpdating = false;

  function selectedItems() {
    return [...document.querySelectorAll('#menu-list > .dish')]
      .map(row => {
        const id = Number(row.dataset.id);
        const quantity = Math.max(0, Math.min(99, Number(row.querySelector('.qty input')?.value) || 0));
        const recipe = recipes[id];
        return recipe && quantity ? { id, quantity, recipe, row } : null;
      })
      .filter(Boolean);
  }

  function estimateMinutes(items) {
    if (!items.length) return 0;

    // Each station works on its own queue. Different stations work at the same
    // time; extra portions of one dish share prep and are faster than repeats.
    const workload = { hot: 0, cold: 0, dessert: 0 };
    for (const item of items) {
      const base = item.recipe.minutes;
      const extraPortion = Math.max(2, Math.ceil(base * 0.35));
      workload[item.recipe.station] += base + (item.quantity - 1) * extraPortion;
    }

    const busiestStation = Math.max(...Object.values(workload));
    const withPlating = busiestStation + 3;
    return Math.ceil(withPlating / 5) * 5;
  }

  function refresh() {
    if (isUpdating) return;
    isUpdating = true;
    const lang = getLanguage();
    const items = selectedItems();
    const total = estimateMinutes(items);
    const menuRows = document.querySelectorAll('#menu-list > .dish');

    menuRows.forEach(row => {
      const id = Number(row.dataset.id);
      const recipe = recipes[id];
      const small = row.querySelector('small');
      if (!recipe || !small) return;
      const amount = `${lang.prep}: ${recipe.minutes} ${lang.minutes}`;
      const timePattern = /(?:調理時間:|Preparation:|Préparation:)[^,、]*/;
      if (timePattern.test(small.textContent)) {
        small.textContent = small.textContent.replace(timePattern, amount);
      }
    });

    const orderRows = [...document.querySelectorAll('#order-list > .dish')];
    items.forEach((item, index) => {
      const small = orderRows[index]?.querySelector('small');
      if (small) {
        small.textContent = `${lang.prep}: ${item.recipe.minutes} ${lang.minutes} × ${item.quantity}`;
      }
    });

    const timeTotal = byId('time-total');
    if (timeTotal) timeTotal.textContent = `${total} ${lang.minutes}`;

    const cart = byId('cart');
    if (cart?.lastChild && cart.lastChild.nodeType === Node.TEXT_NODE) {
      cart.lastChild.textContent = ` · ${total} ${lang.minutes}`;
    }

    isUpdating = false;
  }

  function scheduleRefresh() {
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(refresh, 0);
  }

  const menuList = byId('menu-list');
  const orderList = byId('order-list');
  if (menuList) new MutationObserver(scheduleRefresh).observe(menuList, { childList: true, subtree: true });
  if (orderList) new MutationObserver(scheduleRefresh).observe(orderList, { childList: true, subtree: true });
  document.addEventListener('input', event => {
    if (event.target.matches('#menu-list .qty input')) scheduleRefresh();
  });
  document.addEventListener('change', event => {
    if (event.target.matches('#menu-list .qty input')) scheduleRefresh();
  });
  document.querySelectorAll('.lang button').forEach(button => button.addEventListener('click', () => setTimeout(scheduleRefresh, 0)));
  byId('clear')?.addEventListener('click', () => setTimeout(scheduleRefresh, 0));
  scheduleRefresh();
})();
