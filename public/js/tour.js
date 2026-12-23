(() => {
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

  const state = {
    map: null,
    modalMap: null,
    markers: [],
    activeStop: 0,
  };

  // Hero gallery
  function initGallery() {
    const slides = $$('.tour-hero__slide');
    const thumbs = $$('.tour-gallery__thumb');

    if (slides.length < 2) return;

    const gallery = $('.tour-hero');
    const slideDuration = 4000;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    let activeIndex = Math.max(
      slides.findIndex(slide => slide.classList.contains('is-active')),
      0,
    );
    let autoplayTimer;
    let isHovered = false;

    const showSlide = (index) => {
      activeIndex = index % slides.length;
      slides.forEach((slide, i) =>
        slide.classList.toggle('is-active', i === activeIndex),
      );
      thumbs.forEach((thumb, i) => {
        thumb.setAttribute('aria-pressed', String(i === activeIndex));
      });
    };

    const stopAutoplay = () => {
      window.clearInterval(autoplayTimer);
      autoplayTimer = undefined;
    };

    const startAutoplay = () => {
      stopAutoplay();
      if (prefersReducedMotion || isHovered || document.hidden) return;

      autoplayTimer = window.setInterval(
        () => showSlide(activeIndex + 1),
        slideDuration,
      );
    };

    thumbs.forEach((thumb) => {
      thumb.addEventListener('click', () => {
        showSlide(Number(thumb.dataset.index));
        startAutoplay();
      });
    });

    gallery.addEventListener('mouseenter', () => {
      isHovered = true;
      stopAutoplay();
    });
    gallery.addEventListener('mouseleave', () => {
      isHovered = false;
      startAutoplay();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopAutoplay();
      else startAutoplay();
    });

    startAutoplay();
  }

  // Map helpers
  function getLocations() {
    return $$('.stop-item').map((item) => {
      const name = $('.stop-copy strong', item);
      const day = $('.stop-copy small', item);

      return {
        name: name ? name.textContent.trim() : '',
        day: day ? day.textContent.trim() : '',
        lat: Number(item.dataset.lat),
        lng: Number(item.dataset.lng),
      };
    }).filter((location) => Number.isFinite(location.lat) && Number.isFinite(location.lng));
  }

  function initMap() {
    const mapElement = $('#tour-map');
    const locations = getLocations();

    if (!mapElement || !locations.length || typeof L === 'undefined') return;

    state.map = createLeafletMap(mapElement, locations);
    state.markers = addMapMarkers(state.map, locations);
    renderStopsList(locations);
    fitMap(state.map, locations);
  }

  function createLeafletMap(element, locations) {
    const map = L.map(element, {
      zoomControl: true,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(map);

    return map;
  }

  function addMapMarkers(map, locations) {
    return locations.map((location, index) => {
      const marker = L.circleMarker([location.lat, location.lng], {
        radius: index === 0 ? 9 : 7,
        color: '#f3f2ed',
        weight: 2,
        fillColor: index === 0 ? '#65aa9a' : '#93444c',
        fillOpacity: 1,
      }).addTo(map);

      marker.bindPopup(`<strong>${escapeHtml(location.name)}</strong><br>${escapeHtml(location.day)}`);
      marker.on('click', () => setActiveStop(index));
      return marker;
    });
  }

  function fitMap(map, locations) {
    const bounds = L.latLngBounds(locations.map((location) => [location.lat, location.lng]));
    map.fitBounds(bounds, { padding: [35, 35], maxZoom: 12 });
  }

  function renderStopsList(locations) {
    $$('.stop-item').forEach((item, index) => {
      item.addEventListener('click', () => setActiveStop(index));
    });

    const list = $('#stops-list');
    if (!list) return;

    list.addEventListener('click', (event) => {
      const item = event.target.closest('.stop-item');
      if (!item) return;
      setActiveStop(Number(item.dataset.index));
    });
  }

  function setActiveStop(index) {
    const locations = getLocations();
    const location = locations[index];

    if (!location) return;

    state.activeStop = index;

    $$('.stop-item').forEach((item, itemIndex) => {
      item.classList.toggle('is-active', itemIndex === index);
    });

    const marker = state.markers[index];
    if (marker && state.map) {
      state.map.setView([location.lat, location.lng], 13, { animate: true });
      marker.openPopup();
    }

    const modalInfo = $('#modal-stop-info');
    if (modalInfo) modalInfo.textContent = `${location.name} · ${location.day}`;
  }

  function initMapTabs() {
    const tabs = $$('.map-tab');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((item) => {
          item.classList.remove('is-active');
          item.setAttribute('aria-selected', 'false');
        });

        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');

        if (tab.dataset.view === 'stops') {
          const stopsList = $('#stops-list');
          if (stopsList) {
            stopsList.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        } else if (state.map) {
          fitMap(state.map, getLocations());
        }
      });
    });
  }

  // Booking redirect
  function initBooking() {
    const bookButton = $('.book-btn');

    if (!bookButton) return;

    bookButton.addEventListener('click', async () => {
      if (bookButton.dataset.alreadyBooked === 'true') {
        showToast('You already booked this tour. Find it in My bookings.', 'success');
        return;
      }

      bookButton.disabled = true;
      try {
        await bookTour(bookButton.dataset.tourId);
      } catch (err) {
        const message = (err.response && err.response.data && err.response.data.message) || err.message;
        showToast(message || 'Unable to start checkout.', 'error');
        bookButton.disabled = false;
      }
    });
  }

  const bookTour = async (tourId) => {
    const response = await axios.get(
      `/api/v1/booking/checkout-session/${encodeURIComponent(tourId)}`,
    );
    const checkoutUrl = response.data.session.url;
    if (!checkoutUrl) throw new Error('Stripe Checkout URL was not returned.');
    window.location.assign(checkoutUrl);
  };
  // Copy current tour link
  function initShare() {
    const copyButton = $('.share-btn.copy-link');
    if (!copyButton) return;

    copyButton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);

        const original = copyButton.innerHTML;

        copyButton.innerHTML =
          '<i class="fa-solid fa-check" aria-hidden="true"></i> Copied';

        window.setTimeout(() => {
          copyButton.innerHTML = original;
        }, 1800);
      } catch (error) {
        console.error('Could not copy the tour link:', error);
      }
    });
  }

  // Mobile map modal
  function initMapModal() {
    const modal = $('#mapModal');
    const mapContainer = $('#map-canvas-modal');
    const closeButton = $('.modal-close');

    if (!modal || !mapContainer) return;

    const openModal = () => {
      const locations = getLocations();

      if (!locations.length || typeof mapboxgl === 'undefined') {
        console.error('Unable to open the tour map: map data or Mapbox GL is unavailable.');
        return;
      }

      modal.hidden = false;
      document.body.classList.add('modal-open');

      if (!state.modalMap) {
        state.modalMap = new mapboxgl.Map({
          accessToken: process.env.MAPBOX_ACCESS_TOKEN,
          container: mapContainer,
          style: 'mapbox://styles/ali-1272004/cmx3lpp4y003t01qw8dlgf6a6',
          scrollZoom: false,
        });

        const bounds = new mapboxgl.LngLatBounds();

        locations.forEach((location) => {
          const coordinates = [location.lng, location.lat];
          const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(
            `<strong>${escapeHtml(location.name)}</strong><br>${escapeHtml(location.day)}`,
          );

          new mapboxgl.Marker({ color: '#2d6e62' })
            .setLngLat(coordinates)
            .setPopup(popup)
            .addTo(state.modalMap);

          bounds.extend(coordinates);
        });

        state.modalMap.fitBounds(bounds, { padding: 35, maxZoom: 12 });
      } else {
        state.modalMap.resize();
      }

      setActiveStop(state.activeStop);
      if (closeButton) closeButton.focus();
    };

    const closeModal = () => {
      modal.hidden = true;
      document.body.classList.remove('modal-open');
    };

    const tourMap = $('#tour-map');
    if (tourMap) {
      tourMap.addEventListener('click', () => {
        if (window.matchMedia('(max-width: 767px)').matches) {
          openModal();
        }
      });
    }

    if (closeButton) closeButton.addEventListener('click', closeModal);

    const modalBackdrop = $('.map-modal-backdrop');
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
  }

  function initResize() {
    let resizeTimer;

    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);

      resizeTimer = window.setTimeout(() => {
        if (state.map) state.map.invalidateSize();
        if (state.modalMap) state.modalMap.resize();
      }, 200);
    });
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;',
    })[character]);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initGallery();
    initMap();
    initMapTabs();
    initBooking();
    initShare();
    initMapModal();
    initResize();
  });
})();