const omegaData = {
  rooms: [
    {
      id: 'standard',
      name: 'Standard Room',
      type: 'standard',
      capacity: 2,
      beds: 'Queen bed',
      price: 169,
      size: 28,
      description:
        'Perfect for solo travellers or couples, our Standard Rooms feature a plush queen bed, rainfall shower and smart workspace.',
      amenities: ['Complimentary Wi-Fi', '55\" Smart TV', 'Rain shower', 'Illy coffee station'],
      image:
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'deluxe',
      name: 'Deluxe Corner Room',
      type: 'deluxe',
      capacity: 3,
      beds: 'King bed + sofa',
      price: 219,
      size: 36,
      description:
        'Expansive skyline views, a king-sized cloud bed and spa-inspired bathroom with soaking tub elevate every stay.',
      amenities: ['Panoramic windows', 'In-room dining service', 'Bluetooth sound system', 'Spa bathroom amenities'],
      image:
        'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'suite',
      name: 'Omega Sky Suite',
      type: 'suite',
      capacity: 4,
      beds: 'King bed + lounge',
      price: 329,
      size: 58,
      description:
        'Designed for celebrations and extended stays, the Sky Suite offers a separate living area, dining nook and personal concierge service.',
      amenities: ['Private living room', 'Dining for four', 'Deep soaking tub', 'Access to Horizon Club'],
      image:
        'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'family',
      name: 'Family Loft Suite',
      type: 'suite',
      capacity: 5,
      beds: 'Two queen beds',
      price: 379,
      size: 72,
      description:
        'Two-storey loft suite with dedicated kids zone, kitchenette and balcony overlooking the botanical courtyard.',
      amenities: ['Kitchenette', 'Kids activity zone', 'Balcony seating', 'Complimentary breakfast'],
      image:
        'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80'
    }
  ],
  restaurant: {
    timeSlots: [
      { time: '17:30', capacity: 20 },
      { time: '18:00', capacity: 12 },
      { time: '18:30', capacity: 8 },
      { time: '19:00', capacity: 16 },
      { time: '19:30', capacity: 6 },
      { time: '20:00', capacity: 12 }
    ],
    menus: [
      {
        title: 'Chef\'s Seasonal Tasting',
        description: 'Seven courses celebrating coastal produce with optional wine pairing.',
        price: 125
      },
      {
        title: 'Botanical Plant-Based Journey',
        description: 'A vibrant five-course menu crafted around local, organic ingredients.',
        price: 89
      },
      {
        title: 'Business Express Lunch',
        description: 'Three courses served within 45 minutes, perfect between meetings.',
        price: 45
      }
    ]
  },
  meetingRooms: [
    {
      id: 'atlas',
      name: 'Atlas Ballroom',
      capacity: 250,
      layouts: ['banquet', 'theatre', 'classroom'],
      amenities: ['20\' LED wall', 'Hybrid meeting tech', 'Dedicated event manager', 'On-site catering'],
      rate: 1800,
      image:
        'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'nova',
      name: 'Nova Innovation Lab',
      capacity: 40,
      layouts: ['boardroom', 'u-shape', 'classroom'],
      amenities: ['Interactive displays', 'Wireless presentation', 'Idea wall', 'Barista service'],
      rate: 620,
      image:
        'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'zenith',
      name: 'Zenith Rooftop Pavilion',
      capacity: 120,
      layouts: ['cocktail', 'theatre'],
      amenities: ['Skyline terrace', 'Ambient lighting', 'Live cooking stations', 'Immersive audio'],
      rate: 1100,
      image:
        'https://images.unsplash.com/photo-1503424886300-4f83fc2ae8d2?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'focus',
      name: 'Focus Huddle Studio',
      capacity: 10,
      layouts: ['boardroom'],
      amenities: ['Interactive whiteboard', 'Video conferencing', 'Acoustic privacy', 'Catering on request'],
      rate: 220,
      image:
        'https://images.unsplash.com/photo-1507209696998-3c532be9b2b1?auto=format&fit=crop&w=1200&q=80'
    }
  ],
  offers: [
    {
      title: 'Advance Purchase – Save 20%',
      description: 'Secure your city escape 30 days in advance and enjoy a 20% saving with flexible date changes.',
      details: ['Daily breakfast included', 'Complimentary late checkout', 'Flexible cancellation 7 days prior'],
      link: '#book-now',
      badge: 'Popular'
    },
    {
      title: 'Suite & Spa Indulgence',
      description: 'Spend the weekend in an Omega suite, paired with a couples spa ritual and sunset cocktails.',
      details: ['One 60-minute spa ritual for two', 'Welcome champagne amenity', 'Access to Horizon Club lounge'],
      link: '#book-now',
      badge: 'Limited'
    },
    {
      title: 'Meet Smart Package',
      description: 'Meetings reimagined with hybrid technology, mindful catering and sustainability reporting.',
      details: ['Carbon footprint report', 'Tech concierge support', 'Wellness breakout experiences'],
      link: '#inquire',
      badge: 'Corporate'
    }
  ]
};

const formatCurrency = value => new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD'
}).format(value);

const setActiveNavigation = () => {
  const current = document.body.dataset.page;
  if (!current) return;
  document
    .querySelectorAll('nav a[data-page]')
    .forEach(link => {
      link.classList.toggle('active', link.dataset.page === current);
    });
};

const handleMobileNav = () => {
  const toggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('nav ul');
  if (!toggle || !navList) return;
  toggle.addEventListener('click', () => {
    navList.classList.toggle('open');
  });
};

const initSearchWidget = () => {
  const form = document.querySelector('#availability-form');
  const summary = document.querySelector('#search-summary');
  if (!form || !summary) return;

  form.addEventListener('submit', event => {
    event.preventDefault();
    const formData = new FormData(form);
    const checkIn = formData.get('check-in');
    const checkOut = formData.get('check-out');
    const guests = Number(formData.get('guests'));
    if (!checkIn || !checkOut || !guests) {
      summary.textContent = 'Please select travel dates and number of guests to see available rooms.';
      return;
    }
    const nights = Math.max(
      1,
      Math.round(
        (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)
      )
    );

    const recommended = omegaData.rooms.find(room => room.capacity >= guests) || omegaData.rooms[0];
    const estimate = formatCurrency(recommended.price * nights);
    summary.innerHTML = `
      <strong>${recommended.name}</strong> is available for ${nights} night${nights > 1 ? 's' : ''} starting from
      <strong>${estimate}</strong>. Continue to the booking engine to confirm your stay.
    `;
  });
};

const renderRooms = () => {
  const list = document.querySelector('[data-room-list]');
  if (!list) return;
  list.innerHTML = omegaData.rooms
    .map(room => `
      <article class="card" data-type="${room.type}" data-capacity="${room.capacity}" data-price="${room.price}">
        <img src="${room.image}" alt="${room.name}" />
        <div class="card-body">
          <span class="badge">Sleeps ${room.capacity}</span>
          <h3>${room.name}</h3>
          <p>${room.description}</p>
          <ul class="tag-list">
            ${room.amenities.map(item => `<li>${item}</li>`).join('')}
          </ul>
          <div class="actions">
            <strong>${formatCurrency(room.price)} / night</strong>
            <a class="btn" href="#reserve-${room.id}">Reserve</a>
          </div>
        </div>
      </article>
    `)
    .join('');
};

const initRoomFilters = () => {
  const container = document.querySelector('[data-room-list]');
  if (!container) return;
  const typeFilter = document.querySelector('#room-type');
  const guestFilter = document.querySelector('#guest-count');
  const priceFilter = document.querySelector('#price-range');
  const results = document.querySelector('#room-results');

  const applyFilters = () => {
    const typeValue = typeFilter?.value || 'all';
    const guestValue = Number(guestFilter?.value || 1);
    const priceValue = Number(priceFilter?.value || 1000);
    const cards = container.querySelectorAll('.card');
    let visible = 0;

    cards.forEach(card => {
      const matchesType = typeValue === 'all' || card.dataset.type === typeValue;
      const matchesGuests = Number(card.dataset.capacity) >= guestValue;
      const matchesPrice = Number(card.dataset.price) <= priceValue;
      const shouldShow = matchesType && matchesGuests && matchesPrice;
      card.style.display = shouldShow ? 'flex' : 'none';
      if (shouldShow) visible += 1;
    });

    if (results) {
      results.textContent = `${visible} room${visible === 1 ? '' : 's'} match your search.`;
    }
  };

  [typeFilter, guestFilter, priceFilter].forEach(el => el?.addEventListener('change', applyFilters));
  applyFilters();
};

const renderMenus = () => {
  const menuList = document.querySelector('[data-menu-list]');
  if (!menuList) return;
  menuList.innerHTML = omegaData.restaurant.menus
    .map(menu => `
      <article class="card">
        <div class="card-body">
          <span class="badge">From ${formatCurrency(menu.price)}</span>
          <h3>${menu.title}</h3>
          <p>${menu.description}</p>
        </div>
      </article>
    `)
    .join('');
};

const handleRestaurantForm = () => {
  const form = document.querySelector('#restaurant-form');
  if (!form) return;
  const timeSelect = form.querySelector('select[name="time"]');
  const partySize = form.querySelector('input[name="party-size"]');
  const notice = document.querySelector('#availability-notice');

  const updateAvailability = () => {
    const slot = omegaData.restaurant.timeSlots.find(item => item.time === timeSelect.value);
    const people = Number(partySize.value || 0);
    if (!slot || !people) {
      notice.textContent = 'Select a time and party size to view availability.';
      return;
    }
    const remaining = Math.max(slot.capacity - people, 0);
    notice.textContent = remaining > 0
      ? `${remaining} seat${remaining === 1 ? '' : 's'} remaining for the ${slot.time} sitting.`
      : 'The selected slot is fully booked. Join the wait-list and our concierge will be in touch.';
  };

  timeSelect?.addEventListener('change', updateAvailability);
  partySize?.addEventListener('input', updateAvailability);
  form.addEventListener('submit', event => {
    event.preventDefault();
    updateAvailability();
    form.reset();
    notice.textContent = 'Reservation request received! Expect a confirmation email within minutes.';
  });

  updateAvailability();
};

const renderMeetingRooms = () => {
  const list = document.querySelector('[data-meeting-list]');
  if (!list) return;
  list.innerHTML = omegaData.meetingRooms
    .map(room => `
      <article class="card" data-capacity="${room.capacity}" data-layouts="${room.layouts.join(',')}">
        <img src="${room.image}" alt="${room.name}" />
        <div class="card-body">
          <span class="badge">Up to ${room.capacity} guests</span>
          <h3>${room.name}</h3>
          <p>${room.amenities.join(' • ')}</p>
          <div class="actions">
            <strong>${formatCurrency(room.rate)} / half day</strong>
            <a class="btn" href="#inquire-${room.id}">Inquire</a>
          </div>
        </div>
      </article>
    `)
    .join('');
};

const initMeetingFilters = () => {
  const container = document.querySelector('[data-meeting-list]');
  if (!container) return;
  const capacity = document.querySelector('#meeting-capacity');
  const layout = document.querySelector('#meeting-layout');
  const results = document.querySelector('#meeting-results');

  const applyFilters = () => {
    const minCapacity = Number(capacity?.value || 0);
    const layoutValue = layout?.value || 'any';
    const cards = container.querySelectorAll('.card');
    let visible = 0;

    cards.forEach(card => {
      const supportsCapacity = Number(card.dataset.capacity) >= minCapacity;
      const layouts = card.dataset.layouts.split(',');
      const supportsLayout = layoutValue === 'any' || layouts.includes(layoutValue);
      const show = supportsCapacity && supportsLayout;
      card.style.display = show ? 'flex' : 'none';
      if (show) visible += 1;
    });

    if (results) {
      results.textContent = `${visible} space${visible === 1 ? '' : 's'} available.`;
    }
  };

  [capacity, layout].forEach(el => el?.addEventListener('change', applyFilters));
  applyFilters();
};

const renderOffers = () => {
  const list = document.querySelector('[data-offer-list]');
  if (!list) return;
  list.innerHTML = omegaData.offers
    .map(offer => `
      <article class="card">
        <div class="card-body">
          <span class="badge">${offer.badge}</span>
          <h3>${offer.title}</h3>
          <p>${offer.description}</p>
          <ul class="tag-list">
            ${offer.details.map(detail => `<li>${detail}</li>`).join('')}
          </ul>
          <div class="actions">
            <a class="btn" href="${offer.link}">Book this offer</a>
          </div>
        </div>
      </article>
    `)
    .join('');
};

const handleContactForm = () => {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  const status = document.querySelector('#contact-status');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const formData = new FormData(form);
    const name = formData.get('name')?.trim();
    const email = formData.get('email')?.trim();
    const message = formData.get('message')?.trim();
    if (!name || !email || !message) {
      status.textContent = 'Kindly complete all required fields before sending your message.';
      status.className = 'alert';
      return;
    }
    form.reset();
    status.textContent = 'Thank you for reaching out. Our guest relations team will reply within one business day.';
    status.className = 'alert';
  });
};

const initTimeline = () => {
  const timeline = document.querySelector('.timeline');
  if (!timeline) return;
  const steps = [
    { title: 'Discover', description: 'Browse curated rooms, dining concepts and meeting spaces tailored to your stay.' },
    { title: 'Reserve', description: 'Check real-time availability, confirm instantly and sync bookings with your calendar.' },
    { title: 'Personalize', description: 'Add enhancements such as spa rituals, transfers or wellness experiences at checkout.' },
    { title: 'Stay Inspired', description: 'Enjoy dedicated concierge service and frictionless check-in via the Omega app.' }
  ];

  timeline.innerHTML = steps
    .map(step => `
      <div class="timeline-item">
        <h3>${step.title}</h3>
        <p>${step.description}</p>
      </div>
    `)
    .join('');
};

const init = () => {
  setActiveNavigation();
  handleMobileNav();
  initSearchWidget();
  renderRooms();
  initRoomFilters();
  renderMenus();
  handleRestaurantForm();
  renderMeetingRooms();
  initMeetingFilters();
  renderOffers();
  handleContactForm();
  initTimeline();
};

document.addEventListener('DOMContentLoaded', init);
