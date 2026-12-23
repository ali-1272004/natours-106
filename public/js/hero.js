
const hero = document.querySelector('.hero');

if (hero) {
  // =========================================
  // DOM ELEMENTS
  // =========================================

  const bgA = hero.querySelector('#bgA');
  const bgB = hero.querySelector('#bgB');

  const info = hero.querySelector('#info');

  const place = hero.querySelector('#place');
  const title = hero.querySelector('#title');
  const summary = hero.querySelector('#summary');

  const days = hero.querySelector('#fDays');
  const difficulty = hero.querySelector('#fDiff');
  const rating = hero.querySelector('#fRate');
  const price = hero.querySelector('#fPrice');

  const cta = hero.querySelector('#cta');

  const track = hero.querySelector('#track');
  const rail = hero.querySelector('.rail');

  const cards = [...track.querySelectorAll('.card')];
  const slideButtons = [
    ...hero.querySelectorAll('.slide-picker button')
  ];

  const prevBtn = hero.querySelector('#prev');
  const nextBtn = hero.querySelector('#next');

  const currentCount = hero.querySelector('#cur');
  const totalCount = hero.querySelector('#tot');

  const progress = hero.querySelector('#prog');

  // =========================================
  // CONFIGURATION
  // =========================================

  const SLIDE_DURATION = 6000;
  const UPDATE_INTERVAL = 50;

  const totalSlides = cards.length;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  // =========================================
  // STATE
  // =========================================

  let currentIndex = 0;

  let activeBackground = bgA;

  let backgroundRequest = 0;

  let timerInterval = null;

  let remainingTime = SLIDE_DURATION;

  let timerStartedAt = null;

  const pauseReasons = new Set();

  // =========================================
  // INITIALIZATION
  // =========================================

  if (totalSlides === 0) {
    throw new Error('No tour cards found in the hero carousel.');
  }

  if (slideButtons.length !== totalSlides) {
    throw new Error('Tour cards and slider buttons must match.');
  }

  prevBtn.disabled = totalSlides < 2;
  nextBtn.disabled = totalSlides < 2;

  totalCount.textContent = String(totalSlides).padStart(2, '0');

  // =========================================
  // BACKGROUND IMAGE TRANSITION
  // =========================================

  const changeBackground = (image, initial = false) => {
    if (!image) return;

    // Prevent an older image request from replacing
    // a newer selection.
    const requestId = ++backgroundRequest;

    const showBackground = () => {
      if (requestId !== backgroundRequest) return;

      if (initial) {
        activeBackground.style.backgroundImage =
          `url("${image}")`;

        activeBackground.classList.add('on');

        return;
      }

      const nextBackground =
        activeBackground === bgA ? bgB : bgA;

      nextBackground.style.backgroundImage =
        `url("${image}")`;

      // Force the browser to register the new image
      // before applying the transition.
      void nextBackground.offsetWidth;

      nextBackground.classList.add('on');

      activeBackground.classList.remove('on');

      activeBackground = nextBackground;
    };

    // Preload the image before displaying it.
    const imageLoader = new Image();

    imageLoader.onload = showBackground;

    imageLoader.onerror = () => {
      console.error(`Failed to load tour image: ${image}`);
    };

    imageLoader.src = image;
  };

  // =========================================
  // UPDATE TOUR INFORMATION
  // =========================================

  const updateTour = (index, initial = false) => {
    const card = cards[index];

    if (!card) return;

    const {
      slug,
      name,
      place: location,
      summary: description,
      days: duration,
      diff,
      rating: score,
      price: cost,
      img
    } = card.dataset;

    // Update featured tour details
    place.textContent = location;
    title.textContent = name;
    summary.textContent = description;

    days.textContent = duration;
    difficulty.textContent = diff;
    rating.textContent = score;
    price.textContent = cost;

    // Update tour details link
    cta.href = `/tour/${encodeURIComponent(slug)}`;

    // Change background image
    changeBackground(img, initial);

    // Update active card
    cards.forEach((item, cardIndex) => {
      const isActive = cardIndex === index;

      item.classList.toggle('active', isActive);

      item.setAttribute(
        'aria-pressed',
        String(isActive)
      );
    });

    slideButtons.forEach((button, buttonIndex) => {
      button.setAttribute(
        'aria-current',
        String(buttonIndex === index)
      );
    });

    // Update current slide number
    currentCount.textContent =
      String(index + 1).padStart(2, '0');

    // Update current index
    currentIndex = index;

    // Move the rail to the selected card
    moveTrack(index);

    // Animate featured information
    if (!initial && !prefersReducedMotion) {
      info.classList.remove('changing');

      // Restart CSS animation
      void info.offsetWidth;

      info.classList.add('changing');
    }

    // Restart autoplay countdown
    resetTimer();
  };

  // =========================================
  // MOVE CAROUSEL TRACK
  // =========================================

  const moveTrack = (index) => {
    const card = cards[index];

    if (!card || !rail) return;

    const cardCenter =
      card.offsetLeft + card.offsetWidth / 2;

    const railCenter = rail.clientWidth / 2;

    const maxTranslate = Math.max(
      0,
      track.scrollWidth - rail.clientWidth
    );

    const translate = Math.max(
      0,
      Math.min(cardCenter - railCenter, maxTranslate)
    );

    track.style.transform =
      `translateX(-${translate}px)`;
  };

  // =========================================
  // NAVIGATION
  // =========================================

  const nextTour = () => {
    if (totalSlides < 2) return;

    const nextIndex = (currentIndex + 1) % totalSlides;

    updateTour(nextIndex);
  };

  const previousTour = () => {
    if (totalSlides < 2) return;

    const previousIndex =
      (currentIndex - 1 + totalSlides) % totalSlides;

    updateTour(previousIndex);
  };

  // =========================================
  // TIMER PROGRESS
  // =========================================

  const updateProgress = () => {
    const elapsed = SLIDE_DURATION - remainingTime;

    const percentage = Math.min(
      100,
      Math.max(0, (elapsed / SLIDE_DURATION) * 100)
    );

    progress.style.width = `${percentage}%`;
  };

  // =========================================
  // START AUTOPLAY
  // =========================================

  const startTimer = () => {
    if (prefersReducedMotion) return;

    if (timerInterval || pauseReasons.size > 0) return;

    timerStartedAt = Date.now();

    timerInterval = setInterval(() => {
      const elapsed = Date.now() - timerStartedAt;

      remainingTime = Math.max(
        0,
        remainingTime - elapsed
      );

      timerStartedAt = Date.now();

      updateProgress();

      if (remainingTime <= 0) {
        nextTour();
      }
    }, UPDATE_INTERVAL);
  };

  // =========================================
  // PAUSE AUTOPLAY
  // =========================================

  const pauseTimer = (reason) => {
    pauseReasons.add(reason);

    if (timerInterval) {
      clearInterval(timerInterval);

      timerInterval = null;

      const elapsed = Date.now() - timerStartedAt;

      remainingTime = Math.max(
        0,
        remainingTime - elapsed
      );

      timerStartedAt = null;

      updateProgress();
    }
  };

  // =========================================
  // RESUME AUTOPLAY
  // =========================================

  const resumeTimer = (reason) => {
    pauseReasons.delete(reason);

    if (pauseReasons.size === 0) {
      startTimer();
    }
  };

  // =========================================
  // RESET TIMER
  // =========================================

  const resetTimer = () => {
    if (timerInterval) {
      clearInterval(timerInterval);

      timerInterval = null;
    }

    remainingTime = SLIDE_DURATION;

    timerStartedAt = null;

    updateProgress();

    startTimer();
  };

  // =========================================
  // TOUR CARD EVENTS
  // =========================================

  cards.forEach((card, index) => {
    card.addEventListener('click', () => {
      updateTour(index);
    });
  });

  slideButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
      updateTour(index);
    });
  });

  // =========================================
  // ARROW BUTTON EVENTS
  // =========================================

  nextBtn.addEventListener('click', nextTour);

  prevBtn.addEventListener('click', previousTour);

  // =========================================
  // PAUSE ON HOVER
  // =========================================

  rail.addEventListener('mouseenter', () => {
    pauseTimer('hover');
  });

  rail.addEventListener('mouseleave', () => {
    resumeTimer('hover');
  });

  // =========================================
  // PAUSE WHEN USING KEYBOARD
  // =========================================

  hero.addEventListener('focusin', () => {
    pauseTimer('focus');
  });

  hero.addEventListener('focusout', (event) => {
    if (!hero.contains(event.relatedTarget)) {
      resumeTimer('focus');
    }
  });

  // =========================================
  // KEYBOARD NAVIGATION
  // =========================================

  hero.addEventListener('keydown', (event) => {
    // Don't interfere with text inputs.
    if (
      event.target.matches(
        'input, textarea, select'
      )
    ) {
      return;
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      nextTour();
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      previousTour();
    }
  });

  // =========================================
  // PAUSE WHEN TAB IS HIDDEN
  // =========================================

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      pauseTimer('visibility');
    } else {
      resumeTimer('visibility');
    }
  });

  // =========================================
  // RESPONSIVE TRACK POSITION
  // =========================================

  window.addEventListener('resize', () => {
    moveTrack(currentIndex);
  });

  // =========================================
  // START CAROUSEL
  // =========================================

  updateTour(0, true);
}
