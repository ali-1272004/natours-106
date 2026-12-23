
const grid = document.querySelector('#grid');
const countEl = document.querySelector('#count');
const sortEl = document.querySelector('#sort');
const chips = document.querySelector('.chips');

if (grid && countEl && sortEl && chips) {
  const tourCards = [...grid.querySelectorAll('.tour')];

  let activeFilter = 'all';

  // Filter tours by difficulty
  const getFilteredTours = () => {
    return tourCards.filter((card) => {
      const difficulty = card.dataset.difficulty;

      return activeFilter === 'all' || difficulty === activeFilter;
    });
  };

  // Sort tours
  const sortTours = (tours) => {
    const sortBy = sortEl.value;

    return [...tours].sort((a, b) => {
      const priceA = Number(a.dataset.price);
      const priceB = Number(b.dataset.price);

      const ratingA = Number(a.dataset.rating);
      const ratingB = Number(b.dataset.rating);

      switch (sortBy) {
        case 'price-asc':
          return priceA - priceB;

        case 'price-desc':
          return priceB - priceA;

        case 'rating':
          return ratingB - ratingA;

        default:
          return 0;
      }
    });
  };

  // Render filtered and sorted tours
  const renderTours = () => {
    const filteredTours = getFilteredTours();
    const sortedTours = sortTours(filteredTours);

    // Hide all cards first
    tourCards.forEach((card) => {
      card.style.display = 'none';
    });

    // Show cards in the correct order
    sortedTours.forEach((card) => {
      card.style.display = '';
      grid.appendChild(card);
    });

    // Update tours count
    countEl.textContent = sortedTours.length;
  };

  // Difficulty filter
  chips.addEventListener('click', (e) => {
    const clickedChip = e.target.closest('.chip');

    if (!clickedChip) return;

    activeFilter = clickedChip.dataset.filter;

    chips.querySelectorAll('.chip').forEach((chip) => {
      chip.setAttribute('aria-pressed', 'false');
    });

    clickedChip.setAttribute('aria-pressed', 'true');

    renderTours();
  });

  // Sorting
  sortEl.addEventListener('change', renderTours);

  // Initial render
  renderTours();
}
