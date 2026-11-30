/* ==========================================================================
   HANDMADE HAVEN — VANILLA JAVASCRIPT ENGINE
   Features:
   1. 25 Unique Handmade Products Database
   2. Dynamic Category & Product Rendering
   3. Live Search, Category Filter & Multi-Criteria Sorting
   4. Persistent Shopping Cart (localStorage) + Coupon Engine
   5. Persistent Wishlist (localStorage)
   6. Member Authentication (Sign Up, Login, Logout & Order History)
   7. Product Detail Modal & Interactive Demo Checkout
   ========================================================================== */

'use strict';

// --------------------------------------------------------------------------
// 1. PRODUCT DATABASE (25 Unique Handmade Creations)
// --------------------------------------------------------------------------
const PRODUCTS = [
  // Crochet Creations (1–5)
  {
    id: 1,
    name: 'Pastel Crochet Tulip Bouquet',
    category: 'Crochet Creations',
    price: 749,
    originalPrice: 949,
    description: 'Hand-crocheted blush pink, buttercream, and lavender cotton tulips wrapped in Korean floral kraft paper with a satin bow. Everlasting blooms that never wilt.',
    image: 'assets/images/crochet-tulip-bouquet.jpg',
    rating: 4.9,
    reviews: 142,
    badge: 'Bestseller',
    stock: 12,
    isFeatured: true,
    isNewArrival: false
  },
  {
    id: 2,
    name: 'Mini Crochet Teddy Bear',
    category: 'Crochet Creations',
    price: 549,
    originalPrice: 699,
    description: 'Pocket-sized amigurumi teddy bear stitched from ultra-soft organic milk cotton yarn with a tiny hand-knitted sage scarf.',
    image: 'assets/images/crochet-teddy-bear.jpg',
    rating: 4.8,
    reviews: 96,
    badge: 'Bestseller',
    stock: 9,
    isFeatured: true,
    isNewArrival: false
  },
  {
    id: 3,
    name: 'Handmade Crochet Daisy Keychain',
    category: 'Crochet Creations',
    price: 229,
    originalPrice: 299,
    description: 'Cheerful double-sided daisy bloom crocheted with combed cotton and fitted with an antique brass lobster clasp for bags and keys.',
    image: 'assets/images/crochet-daisy-keychain.jpg',
    rating: 4.7,
    reviews: 118,
    badge: 'New Arrival',
    stock: 25,
    isFeatured: false,
    isNewArrival: true
  },
  {
    id: 4,
    name: 'Crochet Flower Coaster Set',
    category: 'Crochet Creations',
    price: 499,
    originalPrice: 649,
    description: 'Set of 4 scalloped floral mug coasters in blush, cream, peach, and sage. Heat-absorbent and washable for cozy tea rituals.',
    image: 'assets/images/crochet-flower-coasters.jpg',
    rating: 4.9,
    reviews: 74,
    badge: 'Studio Pick',
    stock: 15,
    isFeatured: false,
    isNewArrival: false
  },
  {
    id: 5,
    name: 'Cute Crochet Bunny Plushie',
    category: 'Crochet Creations',
    price: 689,
    originalPrice: 850,
    description: 'Floppy-eared pastel bunny amigurumi stuffed with hypoallergenic cloud fiber and embroidered rosy cheeks.',
    image: 'assets/images/crochet-bunny-plushie.jpg',
    rating: 5.0,
    reviews: 83,
    badge: 'New Arrival',
    stock: 7,
    isFeatured: false,
    isNewArrival: true
  },

  // Handmade Jewellery (6–10)
  {
    id: 6,
    name: 'Pearl Daisy Earrings',
    category: 'Handmade Jewellery',
    price: 449,
    originalPrice: 599,
    description: 'Delicate hand-woven seed bead daisies centered with freshwater glass pearls on hypoallergenic 18k gold-plated hooks.',
    image: 'assets/images/pearl-daisy-earrings.jpg',
    rating: 4.9,
    reviews: 164,
    badge: 'Bestseller',
    stock: 18,
    isFeatured: true,
    isNewArrival: false
  },
  {
    id: 7,
    name: 'Pastel Butterfly Necklace',
    category: 'Handmade Jewellery',
    price: 599,
    originalPrice: 749,
    description: 'Translucent hand-painted enamel butterfly pendant suspended on a dainty tarnish-resistant chain.',
    image: 'assets/images/pastel-butterfly-necklace.jpg',
    rating: 4.8,
    reviews: 67,
    badge: 'New Arrival',
    stock: 14,
    isFeatured: false,
    isNewArrival: true
  },
  {
    id: 8,
    name: 'Handmade Clay Earrings',
    category: 'Handmade Jewellery',
    price: 399,
    originalPrice: 499,
    description: 'Feather-light terrazzo polymer clay arches sculpted, sanded, and sealed by hand in soft pastel hues.',
    image: 'assets/images/handmade-clay-earrings.jpg',
    rating: 4.7,
    reviews: 91,
    badge: 'Artisan Pick',
    stock: 20,
    isFeatured: false,
    isNewArrival: false
  },
  {
    id: 9,
    name: 'Floral Charm Bracelet',
    category: 'Handmade Jewellery',
    price: 479,
    originalPrice: 599,
    description: 'Adjustable gold-toned chain adorned with miniature pressed-flower resin charms and pastel crystal beads.',
    image: 'assets/images/floral-charm-bracelet.jpg',
    rating: 4.9,
    reviews: 105,
    badge: 'Bestseller',
    stock: 11,
    isFeatured: true,
    isNewArrival: false
  },
  {
    id: 10,
    name: 'Minimalist Beaded Ring Set',
    category: 'Handmade Jewellery',
    price: 299,
    originalPrice: 399,
    description: 'Stackable trio of Japanese Miyuki glass seed-bead rings in blush rose, lavender mist, and pearl white.',
    image: 'assets/images/minimalist-beaded-rings.jpg',
    rating: 4.6,
    reviews: 52,
    badge: 'New Arrival',
    stock: 22,
    isFeatured: false,
    isNewArrival: true
  },

  // Personalized Gifts (11–15)
  {
    id: 11,
    name: 'Personalized Memory Scrapbook',
    category: 'Personalized Gifts',
    price: 899,
    originalPrice: 1150,
    description: 'Hand-bound linen hardcover album with 40 thick cream cotton pages, dried baby’s breath cover, and custom gold-foil name.',
    image: 'assets/images/personalized-memory-scrapbook.jpg',
    rating: 5.0,
    reviews: 188,
    badge: 'Bestseller',
    stock: 8,
    isFeatured: true,
    isNewArrival: false
  },
  {
    id: 12,
    name: 'Custom Name Gift Box',
    category: 'Personalized Gifts',
    price: 1099,
    originalPrice: 1399,
    description: 'Keepsake magnetic pastel hamper featuring a scented candle, crochet daisy, handmade card, and custom calligraphy lid.',
    image: 'assets/images/custom-name-gift-box.jpg',
    rating: 4.9,
    reviews: 131,
    badge: 'Custom Gift',
    stock: 10,
    isFeatured: false,
    isNewArrival: false
  },
  {
    id: 13,
    name: 'Handmade Greeting Card Set',
    category: 'Personalized Gifts',
    price: 349,
    originalPrice: 449,
    description: 'Set of 5 deckle-edge watercolor floral cards with wax-sealed pastel envelopes for birthdays and heartfelt notes.',
    image: 'assets/images/handmade-greeting-cards.jpg',
    rating: 4.8,
    reviews: 79,
    badge: 'Studio Pick',
    stock: 30,
    isFeatured: false,
    isNewArrival: false
  },
  {
    id: 14,
    name: 'Mini Birthday Surprise Box',
    category: 'Personalized Gifts',
    price: 799,
    originalPrice: 999,
    description: 'Unfolding explosion keepsake box filled with mini Polaroid slots, handwritten message scrolls, and a central trinket.',
    image: 'assets/images/birthday-surprise-box.jpg',
    rating: 4.9,
    reviews: 112,
    badge: 'New Arrival',
    stock: 13,
    isFeatured: false,
    isNewArrival: true
  },
  {
    id: 15,
    name: 'Personalized Photo Frame',
    category: 'Personalized Gifts',
    price: 649,
    originalPrice: 799,
    description: 'Pressed botanicals suspended between double glass panes with a handcrafted brass border and custom date inscription.',
    image: 'assets/images/personalized-photo-frame.jpg',
    rating: 4.8,
    reviews: 64,
    badge: 'Custom Gift',
    stock: 9,
    isFeatured: false,
    isNewArrival: false
  },

  // Home Décor (16–20)
  {
    id: 16,
    name: 'Handmade Scented Candle',
    category: 'Home Décor',
    price: 549,
    originalPrice: 699,
    description: 'Hand-poured 100% soy wax candle infused with French lavender, vanilla bean, and dried rosebuds in a reusable ceramic jar.',
    image: 'assets/images/handmade-scented-candle.jpg',
    rating: 4.9,
    reviews: 153,
    badge: 'Bestseller',
    stock: 16,
    isFeatured: true,
    isNewArrival: false
  },
  {
    id: 17,
    name: 'Floral Resin Tray',
    category: 'Home Décor',
    price: 849,
    originalPrice: 1050,
    description: 'Crystal-clear art resin vanity tray embedded with real pressed hydrangeas, baby’s breath, and delicate gold leaf flakes.',
    image: 'assets/images/floral-resin-tray.jpg',
    rating: 4.9,
    reviews: 88,
    badge: 'Bestseller',
    stock: 6,
    isFeatured: true,
    isNewArrival: false
  },
  {
    id: 18,
    name: 'Mini Decorative Crochet Vase',
    category: 'Home Décor',
    price: 499,
    originalPrice: 620,
    description: 'Textured cotton-cord sleeve fitted over a fluted glass bud vase—ideal for single crochet stems or dried pampas.',
    image: 'assets/images/decorative-crochet-vase.jpg',
    rating: 4.7,
    reviews: 49,
    badge: 'New Arrival',
    stock: 14,
    isFeatured: false,
    isNewArrival: true
  },
  {
    id: 19,
    name: 'Pastel Ceramic Trinket Dish',
    category: 'Home Décor',
    price: 429,
    originalPrice: 549,
    description: 'Hand-pinched stoneware ring dish glazed in speckled blush pink with a 22k gold luster rim.',
    image: 'assets/images/ceramic-trinket-dish.jpg',
    rating: 4.8,
    reviews: 71,
    badge: 'Studio Pick',
    stock: 17,
    isFeatured: false,
    isNewArrival: false
  },
  {
    id: 20,
    name: 'Handmade Wall Hanging',
    category: 'Home Décor',
    price: 949,
    originalPrice: 1199,
    description: 'Boho pastel macramé and woven tapestry crafted on natural neem driftwood to soften bedroom and study walls.',
    image: 'assets/images/handmade-wall-hanging.jpg',
    rating: 4.8,
    reviews: 58,
    badge: 'Artisan Pick',
    stock: 5,
    isFeatured: false,
    isNewArrival: false
  },

  // Art & Stationery / Keychains & Accessories (21–25)
  {
    id: 21,
    name: 'Aesthetic Bookmark Set',
    category: 'Art & Stationery',
    price: 249,
    originalPrice: 329,
    description: 'Set of 4 laminated pressed-flower bookmarks finished with silky pastel tassels for your current bedside read.',
    image: 'assets/images/aesthetic-bookmark-set.jpg',
    rating: 4.9,
    reviews: 129,
    badge: 'Bestseller',
    stock: 28,
    isFeatured: true,
    isNewArrival: false
  },
  {
    id: 22,
    name: 'Floral Art Print',
    category: 'Art & Stationery',
    price: 399,
    originalPrice: 499,
    description: 'A4 museum-grade giclée print of an original gouache wildflower illustration on 300gsm textured cotton rag paper.',
    image: 'assets/images/floral-art-print.jpg',
    rating: 4.8,
    reviews: 61,
    badge: 'New Arrival',
    stock: 19,
    isFeatured: false,
    isNewArrival: true
  },
  {
    id: 23,
    name: 'Handmade Tote Bag',
    category: 'Keychains & Accessories',
    price: 649,
    originalPrice: 799,
    description: 'Heavyweight unbleached cotton canvas tote featuring hand-embroidered meadow wildflowers and an inner pocket.',
    image: 'assets/images/handmade-tote-bag.jpg',
    rating: 4.9,
    reviews: 108,
    badge: 'Bestseller',
    stock: 15,
    isFeatured: false,
    isNewArrival: false
  },
  {
    id: 24,
    name: 'Cute Resin Keychain',
    category: 'Keychains & Accessories',
    price: 259,
    originalPrice: 349,
    description: 'Pastel initial letter keychain cast with dried forget-me-nots, iridescent flakes, and a matching velvet tassel.',
    image: 'assets/images/cute-resin-keychain.jpg',
    rating: 4.7,
    reviews: 94,
    badge: 'New Arrival',
    stock: 24,
    isFeatured: false,
    isNewArrival: true
  },
  {
    id: 25,
    name: 'Pastel Stationery Gift Set',
    category: 'Art & Stationery',
    price: 699,
    originalPrice: 899,
    description: 'Curated desk bundle with a stitched floral notebook, pastel washi tape duo, sticker sheet, and brass paperclips.',
    image: 'assets/images/pastel-stationery-set.jpg',
    rating: 4.9,
    reviews: 87,
    badge: 'Studio Pick',
    stock: 12,
    isFeatured: false,
    isNewArrival: false
  }
];

const CATEGORIES = [
  {
    name: 'Crochet Creations',
    subtitle: 'Blooms & Amigurumi',
    image: 'assets/images/crochet-tulip-bouquet.jpg'
  },
  {
    name: 'Handmade Jewellery',
    subtitle: 'Pearls, Clay & Charms',
    image: 'assets/images/pearl-daisy-earrings.jpg'
  },
  {
    name: 'Personalized Gifts',
    subtitle: 'Keepsake Boxes & Albums',
    image: 'assets/images/custom-name-gift-box.jpg'
  },
  {
    name: 'Home Décor',
    subtitle: 'Candles, Trays & Ceramics',
    image: 'assets/images/handmade-scented-candle.jpg'
  },
  {
    name: 'Art & Stationery',
    subtitle: 'Prints & Bookmarks',
    image: 'assets/images/pastel-stationery-set.jpg'
  },
  {
    name: 'Keychains & Accessories',
    subtitle: 'Embroidered Totes & Charms',
    image: 'assets/images/handmade-tote-bag.jpg'
  }
];

const COUPONS = {
  HAVEN10: { code: 'HAVEN10', percent: 10, minOrder: 0, label: '10% Studio Privilege' },
  WELCOME15: { code: 'WELCOME15', percent: 15, minOrder: 500, label: '15% Welcome Gift (Min ₹500)' },
  CRAFT20: { code: 'CRAFT20', percent: 20, minOrder: 1200, label: '20% Craft Lover Offer (Min ₹1,200)' }
};

// --------------------------------------------------------------------------
// 2. STATE MANAGEMENT & LOCALSTORAGE PERSISTENCE
// --------------------------------------------------------------------------
const STORAGE_KEYS = {
  CART: 'hh_cart_v1',
  WISHLIST: 'hh_wishlist_v1',
  COUPON: 'hh_coupon_v1',
  USERS: 'hh_users_v1',
  CURRENT_USER: 'hh_current_user_v1',
  ORDERS: 'hh_orders_v1'
};

let state = {
  cart: JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || '{}'),
  wishlist: JSON.parse(localStorage.getItem(STORAGE_KEYS.WISHLIST) || '[]'),
  appliedCoupon: localStorage.getItem(STORAGE_KEYS.COUPON) || null,
  users: JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]'),
  currentUser: JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER) || 'null'),
  orders: JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]'),
  selectedCategory: 'All',
  searchQuery: '',
  sortBy: 'featured'
};

function saveState() {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
  localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(state.wishlist));
  if (state.appliedCoupon) {
    localStorage.setItem(STORAGE_KEYS.COUPON, state.appliedCoupon);
  } else {
    localStorage.removeItem(STORAGE_KEYS.COUPON);
  }
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(state.users));
  if (state.currentUser) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(state.currentUser));
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(state.orders));
}

function formatINR(amount) {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}

function getProductById(id) {
  return PRODUCTS.find((item) => item.id === Number(id));
}

// --------------------------------------------------------------------------
// 3. TOAST NOTIFICATIONS
// --------------------------------------------------------------------------
function showToast(message) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>✿</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 2700);
}

// --------------------------------------------------------------------------
// 4. AUTHENTICATION (LOGIN, NEW MEMBER SIGN UP & LOGOUT)
// --------------------------------------------------------------------------
function updateAuthUI() {
  const authBtn = document.getElementById('openAuthModalBtn');
  const authBtnLabel = document.getElementById('authBtnLabel');
  const mobileAuthCard = document.getElementById('mobileAuthCard');

  if (state.currentUser) {
    const firstName = state.currentUser.name.split(' ')[0];
    authBtn.classList.add('logged-in');
    authBtnLabel.textContent = `Hi, ${firstName}`;

    mobileAuthCard.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <strong style="display:block;font-size:0.92rem;">${state.currentUser.name}</strong>
          <span style="font-size:0.76rem;color:var(--text-muted);">${state.currentUser.email}</span>
        </div>
        <button type="button" class="btn btn-sm btn-danger-soft" id="mobileLogoutTrigger">Logout</button>
      </div>
    `;
    const mobLogout = document.getElementById('mobileLogoutTrigger');
    if (mobLogout) {
      mobLogout.addEventListener('click', handleLogout);
    }
  } else {
    authBtn.classList.remove('logged-in');
    authBtnLabel.textContent = 'Login / Join';

    mobileAuthCard.innerHTML = `
      <p style="font-size:0.84rem;margin-bottom:8px;">Sign in or join Handmade Haven to save your wishlist &amp; orders.</p>
      <button type="button" class="btn btn-primary btn-sm btn-full" id="mobileOpenAuthTrigger">Login / New Member Sign Up</button>
    `;
    const mobAuth = document.getElementById('mobileOpenAuthTrigger');
    if (mobAuth) {
      mobAuth.addEventListener('click', () => {
        closeAllDrawers();
        openAuthModal('login');
      });
    }
  }
}

function openAuthModal(defaultTab = 'login') {
  const modal = document.getElementById('authModal');
  const guestView = document.getElementById('authGuestView');
  const memberView = document.getElementById('authMemberView');

  document.getElementById('loginError').textContent = '';
  document.getElementById('signupError').textContent = '';

  if (state.currentUser) {
    guestView.classList.add('hidden');
    memberView.classList.remove('hidden');

    const initials = state.currentUser.name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    document.getElementById('memberAvatarInitials').textContent = initials || 'HH';
    document.getElementById('memberProfileName').textContent = state.currentUser.name;
    document.getElementById('memberProfileEmail').textContent = state.currentUser.email;
    document.getElementById('memberJoinedDate').textContent = `Member since ${state.currentUser.joined || '2026'}`;
    document.getElementById('memberWishlistStat').textContent = state.wishlist.length;

    const userOrders = state.orders.filter((o) => o.userEmail === state.currentUser.email);
    document.getElementById('memberOrdersStat').textContent = userOrders.length;
  } else {
    memberView.classList.add('hidden');
    guestView.classList.remove('hidden');
    switchAuthTab(defaultTab);
  }

  openModal('authModal');
}

function switchAuthTab(tab) {
  const loginTab = document.getElementById('tabLoginBtn');
  const signupTab = document.getElementById('tabSignupBtn');
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  if (tab === 'signup') {
    signupTab.classList.add('active');
    signupTab.setAttribute('aria-selected', 'true');
    loginTab.classList.remove('active');
    loginTab.setAttribute('aria-selected', 'false');
    signupForm.classList.remove('hidden');
    loginForm.classList.add('hidden');
  } else {
    loginTab.classList.add('active');
    loginTab.setAttribute('aria-selected', 'true');
    signupTab.classList.remove('active');
    signupTab.setAttribute('aria-selected', 'false');
    loginForm.classList.remove('hidden');
    signupForm.classList.add('hidden');
  }
}

function handleSignupSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim().toLowerCase();
  const phone = document.getElementById('signupPhone').value.trim();
  const password = document.getElementById('signupPassword').value;
  const errEl = document.getElementById('signupError');

  if (name.length < 2) {
    errEl.textContent = 'Please enter your full name.';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errEl.textContent = 'Please enter a valid email address.';
    return;
  }
  if (password.length < 6) {
    errEl.textContent = 'Password must be at least 6 characters long.';
    return;
  }

  const existingUser = state.users.find((u) => u.email === email);
  if (existingUser) {
    errEl.textContent = 'An account with this email already exists. Please login instead.';
    return;
  }

  const newUser = {
    name,
    email,
    phone,
    password,
    joined: new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })
  };

  state.users.push(newUser);
  state.currentUser = {
    name: newUser.name,
    email: newUser.email,
    phone: newUser.phone,
    joined: newUser.joined
  };
  saveState();
  updateAuthUI();
  closeModal('authModal');
  e.target.reset();
  showToast(`Welcome to Handmade Haven, ${name.split(' ')[0]}! ♡`);
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const password = document.getElementById('loginPassword').value;
  const errEl = document.getElementById('loginError');

  if (!email || !password) {
    errEl.textContent = 'Please enter both email and password.';
    return;
  }

  const matchedUser = state.users.find((u) => u.email === email && u.password === password);
  if (!matchedUser) {
    errEl.textContent = 'Invalid email or password. New member? Click "New Member Sign Up" above.';
    return;
  }

  state.currentUser = {
    name: matchedUser.name,
    email: matchedUser.email,
    phone: matchedUser.phone || '',
    joined: matchedUser.joined || '2026'
  };
  saveState();
  updateAuthUI();
  closeModal('authModal');
  e.target.reset();
  showToast(`Welcome back, ${matchedUser.name.split(' ')[0]}! ✿`);
}

function handleLogout() {
  const prevName = state.currentUser ? state.currentUser.name.split(' ')[0] : 'Member';
  state.currentUser = null;
  saveState();
  updateAuthUI();
  closeModal('authModal');
  closeAllDrawers();
  showToast(`Logged out safely. See you soon, ${prevName}!`);
}

// --------------------------------------------------------------------------
// 5. DYNAMIC RENDERING: CATEGORIES & PRODUCT CARDS
// --------------------------------------------------------------------------
function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  const filterBar = document.getElementById('categoryFilterBar');
  const mobileChips = document.getElementById('mobileCatChips');

  grid.innerHTML = CATEGORIES.map(
    (cat) => `
      <article class="category-card" data-select-cat="${cat.name}" tabindex="0" role="button" aria-label="Filter by ${cat.name}">
        <div class="category-thumb">
          <img src="${cat.image}" alt="${cat.name}" loading="lazy" onerror="this.src='assets/images/fallback-craft.svg'" />
        </div>
        <h3>${cat.name}</h3>
        <span>${cat.subtitle}</span>
      </article>
    `
  ).join('');

  const allCategories = ['All', ...CATEGORIES.map((c) => c.name)];
  filterBar.innerHTML = allCategories
    .map(
      (catName) => `
      <button type="button" class="filter-pill ${state.selectedCategory === catName ? 'active' : ''}" data-filter-cat="${catName}">
        ${catName === 'All' ? 'All Creations (25)' : catName}
      </button>
    `
    )
    .join('');

  mobileChips.innerHTML = allCategories
    .map(
      (catName) => `
      <button type="button" class="filter-pill" data-mobile-cat="${catName}">
        ${catName}
      </button>
    `
    )
    .join('');
}

function createProductCardHTML(product) {
  const isWishlisted = state.wishlist.includes(product.id);
  const discountPct =
    product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  let badgeClass = '';
  if (product.badge === 'Bestseller') badgeClass = 'badge-bestseller';
  else if (product.badge === 'New Arrival') badgeClass = 'badge-new';
  else badgeClass = 'badge-custom';

  const stockLabel =
    product.stock <= 7 ? `Only ${product.stock} left` : `In Stock (${product.stock})`;

  return `
    <article class="product-card">
      <div class="product-img-box" data-open-product="${product.id}">
        <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='assets/images/fallback-craft.svg'" />
        ${product.badge ? `<span class="product-badge ${badgeClass}">${product.badge}</span>` : ''}
        <button
          type="button"
          class="wishlist-toggle-btn ${isWishlisted ? 'active' : ''}"
          data-toggle-wishlist="${product.id}"
          aria-label="${isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}"
          title="Save to Wishlist"
        >
          ${isWishlisted ? '♥' : '♡'}
        </button>
        <span class="stock-pill ${product.stock <= 7 ? 'low-stock' : ''}">${stockLabel}</span>
      </div>

      <div class="product-body">
        <span class="product-cat-label">${product.category}</span>
        <h3 class="product-title" data-open-product="${product.id}">${product.name}</h3>
        <div class="product-rating-row">
          <span class="star-gold">★</span>
          <strong>${product.rating.toFixed(1)}</strong>
          <span>(${product.reviews} reviews)</span>
        </div>

        <div class="product-price-row">
          <span class="price-current">${formatINR(product.price)}</span>
          ${
            discountPct > 0
              ? `<span class="price-original">${formatINR(product.originalPrice)}</span>
                 <span class="discount-tag">${discountPct}% OFF</span>`
              : ''
          }
        </div>

        <button type="button" class="add-cart-btn" data-add-cart="${product.id}">
          Add to Bag +
        </button>
      </div>
    </article>
  `;
}

function renderFeaturedProducts() {
  const featuredContainer = document.getElementById('featuredProductsGrid');
  const featuredItems = PRODUCTS.filter((p) => p.isFeatured).slice(0, 8);
  featuredContainer.innerHTML = featuredItems.map(createProductCardHTML).join('');
}

function getFilteredAndSortedProducts() {
  const query = state.searchQuery.trim().toLowerCase();

  let list = PRODUCTS.filter((product) => {
    const matchesCategory =
      state.selectedCategory === 'All' || product.category === state.selectedCategory;
    const matchesSearch =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  switch (state.sortBy) {
    case 'price-asc':
      list.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      list.sort((a, b) => b.price - a.price);
      break;
    case 'popularity':
      list.sort((a, b) => b.reviews - a.reviews);
      break;
    case 'newest':
      list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival) || b.id - a.id);
      break;
    default:
      list.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || a.id - b.id);
  }

  return list;
}

function renderAllProducts() {
  const grid = document.getElementById('allProductsGrid');
  const emptyState = document.getElementById('emptySearchState');
  const countText = document.getElementById('productCountText');
  const clearBtn = document.getElementById('clearFiltersBtn');

  // Update active filter pill styling
  document.querySelectorAll('[data-filter-cat]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filterCat === state.selectedCategory);
  });

  const filtered = getFilteredAndSortedProducts();
  const hasActiveFilter =
    state.selectedCategory !== 'All' || state.searchQuery.trim() !== '' || state.sortBy !== 'featured';

  clearBtn.classList.toggle('hidden', !hasActiveFilter);
  countText.textContent = `Showing ${filtered.length} of ${PRODUCTS.length} handmade treasures`;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.remove('hidden');
  } else {
    emptyState.classList.add('hidden');
    grid.innerHTML = filtered.map(createProductCardHTML).join('');
  }
}

// --------------------------------------------------------------------------
// 6. PRODUCT DETAILS MODAL
// --------------------------------------------------------------------------
function openProductModal(productId) {
  const product = getProductById(productId);
  if (!product) return;

  const isWishlisted = state.wishlist.includes(product.id);
  const discountPct =
    product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  const content = document.getElementById('productModalContent');
  content.innerHTML = `
    <div class="modal-product-img">
      <img src="${product.image}" alt="${product.name}" onerror="this.src='assets/images/fallback-craft.svg'" />
    </div>
    <div class="modal-product-info">
      <span class="eyebrow-pill">${product.category}</span>
      <h2 id="modalProductName">${product.name}</h2>
      <div class="product-rating-row">
        <span class="star-gold">★★★★★</span>
        <strong>${product.rating.toFixed(1)}</strong>
        <span>(${product.reviews} verified reviews)</span>
      </div>

      <div class="product-price-row" style="margin-top:14px;">
        <span class="price-current" style="font-size:1.45rem;">${formatINR(product.price)}</span>
        ${
          discountPct > 0
            ? `<span class="price-original">${formatINR(product.originalPrice)}</span>
               <span class="discount-tag">${discountPct}% OFF</span>`
            : ''
        }
      </div>

      <p class="modal-desc">${product.description}</p>
      <p style="font-size:0.84rem;color:#3E6B48;font-weight:600;">
        ✓ Available in Studio (${product.stock} pieces ready to ship)
      </p>

      <div class="modal-actions-row">
        <div class="qty-stepper" aria-label="Select quantity">
          <button type="button" id="modalQtyMinus">−</button>
          <span id="modalQtyValue">1</span>
          <button type="button" id="modalQtyPlus">+</button>
        </div>

        <button type="button" class="btn btn-primary" id="modalAddToCartBtn">
          Add to Bag • ${formatINR(product.price)}
        </button>

        <button type="button" class="btn btn-secondary" id="modalWishlistBtn">
          ${isWishlisted ? '♥ Saved' : '♡ Wishlist'}
        </button>
      </div>
    </div>
  `;

  let modalQty = 1;
  const qtySpan = document.getElementById('modalQtyValue');
  const addBtn = document.getElementById('modalAddToCartBtn');

  document.getElementById('modalQtyMinus').addEventListener('click', () => {
    if (modalQty > 1) {
      modalQty--;
      qtySpan.textContent = modalQty;
      addBtn.textContent = `Add to Bag • ${formatINR(product.price * modalQty)}`;
    }
  });

  document.getElementById('modalQtyPlus').addEventListener('click', () => {
    if (modalQty < product.stock) {
      modalQty++;
      qtySpan.textContent = modalQty;
      addBtn.textContent = `Add to Bag • ${formatINR(product.price * modalQty)}`;
    } else {
      showToast(`Only ${product.stock} pieces available in stock.`);
    }
  });

  addBtn.addEventListener('click', () => {
    addToCart(product.id, modalQty);
    closeModal('productModal');
  });

  document.getElementById('modalWishlistBtn').addEventListener('click', (e) => {
    toggleWishlist(product.id);
    const saved = state.wishlist.includes(product.id);
    e.currentTarget.textContent = saved ? '♥ Saved' : '♡ Wishlist';
  });

  openModal('productModal');
}

// --------------------------------------------------------------------------
// 7. SHOPPING CART & COUPON ENGINE
// --------------------------------------------------------------------------
function addToCart(productId, qtyToAdd = 1) {
  const product = getProductById(productId);
  if (!product) return;

  const currentQty = state.cart[productId] || 0;
  if (currentQty + qtyToAdd > product.stock) {
    showToast(`Maximum stock (${product.stock}) reached for ${product.name}.`);
    return;
  }

  state.cart[productId] = currentQty + qtyToAdd;
  saveState();
  renderCartUI();

  const badge = document.getElementById('cartCount');
  badge.classList.remove('bump');
  void badge.offsetWidth;
  badge.classList.add('bump');

  showToast(`Added "${product.name}" to your bag ♡`);
}

function changeCartQuantity(productId, delta) {
  const product = getProductById(productId);
  if (!product) return;

  const nextQty = (state.cart[productId] || 0) + delta;
  if (nextQty <= 0) {
    removeFromCart(productId);
    return;
  }
  if (nextQty > product.stock) {
    showToast(`Only ${product.stock} pieces available in studio.`);
    return;
  }

  state.cart[productId] = nextQty;
  saveState();
  renderCartUI();
}

function removeFromCart(productId) {
  const product = getProductById(productId);
  delete state.cart[productId];
  saveState();
  renderCartUI();
  if (product) {
    showToast(`Removed "${product.name}" from bag.`);
  }
}

function clearCart() {
  state.cart = {};
  state.appliedCoupon = null;
  saveState();
  renderCartUI();
  showToast('Shopping bag cleared.');
}

function calculateCartTotals() {
  const entries = Object.entries(state.cart);
  const itemCount = entries.reduce((sum, [, qty]) => sum + qty, 0);

  const subtotal = entries.reduce((sum, [id, qty]) => {
    const product = getProductById(id);
    return product ? sum + product.price * qty : sum;
  }, 0);

  let discount = 0;
  let validCouponObj = null;

  if (state.appliedCoupon && COUPONS[state.appliedCoupon]) {
    const c = COUPONS[state.appliedCoupon];
    if (subtotal >= c.minOrder && subtotal > 0) {
      validCouponObj = c;
      discount = Math.round((subtotal * c.percent) / 100);
    }
  }

  const afterDiscount = Math.max(0, subtotal - discount);
  const delivery = afterDiscount === 0 ? 0 : afterDiscount >= 999 ? 0 : 60;
  const finalTotal = afterDiscount + delivery;

  return {
    itemCount,
    subtotal,
    discount,
    delivery,
    finalTotal,
    validCouponObj
  };
}

function applyCouponCode() {
  const input = document.getElementById('couponInput');
  const msgEl = document.getElementById('couponMessage');
  const code = input.value.trim().toUpperCase();

  if (!code) {
    msgEl.style.color = '#B4384E';
    msgEl.textContent = 'Please enter a coupon code (e.g., HAVEN10).';
    return;
  }

  const coupon = COUPONS[code];
  if (!coupon) {
    msgEl.style.color = '#B4384E';
    msgEl.textContent = 'Invalid code. Try HAVEN10, WELCOME15, or CRAFT20.';
    return;
  }

  const { subtotal } = calculateCartTotals();
  if (subtotal < coupon.minOrder) {
    msgEl.style.color = '#B4384E';
    msgEl.textContent = `${code} requires a minimum order of ${formatINR(coupon.minOrder)}.`;
    return;
  }

  state.appliedCoupon = code;
  input.value = '';
  saveState();
  renderCartUI();
  showToast(`Coupon ${code} applied (${coupon.percent}% off)!`);
}

function removeCouponCode() {
  state.appliedCoupon = null;
  saveState();
  renderCartUI();
  showToast('Coupon removed.');
}

function renderCartUI() {
  const totals = calculateCartTotals();
  document.getElementById('cartCount').textContent = totals.itemCount;
  document.getElementById('cartDrawerSub').textContent = `${totals.itemCount} item${totals.itemCount === 1 ? '' : 's'} selected`;

  const container = document.getElementById('cartItemsContainer');
  const footer = document.getElementById('cartDrawerFooter');
  const clearBtn = document.getElementById('clearCartBtn');

  const cartEntries = Object.entries(state.cart);

  if (cartEntries.length === 0) {
    footer.classList.add('hidden');
    clearBtn.classList.add('hidden');
    container.innerHTML = `
      <div class="drawer-empty">
        <div class="drawer-empty-art">🧺</div>
        <h4>Your handmade bag is empty</h4>
        <p style="font-size:0.88rem;color:var(--text-muted);margin:8px 0 20px;">
          Explore our crochet blooms, dainty jewellery, and personalized keepsakes.
        </p>
        <button type="button" class="btn btn-primary btn-sm" id="emptyCartShopBtn">Explore Crafts</button>
      </div>
    `;
    const shopBtn = document.getElementById('emptyCartShopBtn');
    if (shopBtn) {
      shopBtn.addEventListener('click', () => {
        closeAllDrawers();
        document.getElementById('shop-all').scrollIntoView({ behavior: 'smooth' });
      });
    }
    return;
  }

  footer.classList.remove('hidden');
  clearBtn.classList.remove('hidden');

  container.innerHTML = cartEntries
    .map(([id, qty]) => {
      const product = getProductById(id);
      if (!product) return '';
      return `
        <div class="cart-item-row">
          <img src="${product.image}" alt="${product.name}" class="cart-item-thumb" onerror="this.src='assets/images/fallback-craft.svg'" />
          <div class="cart-item-info">
            <h4 class="cart-item-title">${product.name}</h4>
            <p class="cart-item-unit">${formatINR(product.price)} each • Line: <strong>${formatINR(product.price * qty)}</strong></p>
            <div class="cart-item-controls">
              <div class="qty-stepper">
                <button type="button" data-qty-minus="${product.id}" aria-label="Decrease quantity">−</button>
                <span>${qty}</span>
                <button type="button" data-qty-plus="${product.id}" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="remove-item-btn" data-remove-cart="${product.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  // Coupon tag display
  const activeTag = document.getElementById('activeCouponTag');
  const activeText = document.getElementById('activeCouponText');
  const couponMsg = document.getElementById('couponMessage');

  if (totals.validCouponObj) {
    activeTag.classList.remove('hidden');
    activeText.textContent = `🎟️ ${totals.validCouponObj.code} (${totals.validCouponObj.percent}% OFF)`;
    couponMsg.textContent = '';
  } else {
    activeTag.classList.add('hidden');
    if (state.appliedCoupon && COUPONS[state.appliedCoupon]) {
      couponMsg.style.color = '#B4384E';
      couponMsg.textContent = `Add ${formatINR(COUPONS[state.appliedCoupon].minOrder - totals.subtotal)} more to activate ${state.appliedCoupon}.`;
    } else {
      couponMsg.textContent = '';
    }
  }

  // Totals breakdown
  document.getElementById('cartSubtotal').textContent = formatINR(totals.subtotal);
  const discountRow = document.getElementById('cartDiscountRow');
  if (totals.discount > 0) {
    discountRow.classList.remove('hidden');
    document.getElementById('cartDiscount').textContent = `-${formatINR(totals.discount)}`;
  } else {
    discountRow.classList.add('hidden');
  }
  document.getElementById('cartDelivery').textContent =
    totals.delivery === 0 ? 'FREE' : formatINR(totals.delivery);
  document.getElementById('cartFinalTotal').textContent = formatINR(totals.finalTotal);
}

// --------------------------------------------------------------------------
// 8. WISHLIST FUNCTIONALITY
// --------------------------------------------------------------------------
function toggleWishlist(productId) {
  const id = Number(productId);
  const product = getProductById(id);
  if (!product) return;

  const idx = state.wishlist.indexOf(id);
  if (idx > -1) {
    state.wishlist.splice(idx, 1);
    showToast(`Removed "${product.name}" from wishlist.`);
  } else {
    state.wishlist.push(id);
    showToast(`Saved "${product.name}" to your wishlist ♥`);
  }

  saveState();
  renderWishlistUI();
  renderFeaturedProducts();
  renderAllProducts();
}

function renderWishlistUI() {
  const count = state.wishlist.length;
  document.getElementById('wishlistCount').textContent = count;
  document.getElementById('wishlistDrawerSub').textContent = `${count} saved treasure${count === 1 ? '' : 's'}`;

  const body = document.getElementById('wishlistBody');
  if (count === 0) {
    body.innerHTML = `
      <div class="drawer-empty">
        <div class="drawer-empty-art">♡</div>
        <h4>Your wishlist is waiting</h4>
        <p style="font-size:0.88rem;color:var(--text-muted);margin-top:8px;">
          Tap the heart icon on any handmade creation to save it for later.
        </p>
      </div>
    `;
    return;
  }

  body.innerHTML = state.wishlist
    .map((id) => {
      const p = getProductById(id);
      if (!p) return '';
      return `
        <div class="cart-item-row">
          <img src="${p.image}" alt="${p.name}" class="cart-item-thumb" onerror="this.src='assets/images/fallback-craft.svg'" />
          <div class="cart-item-info">
            <h4 class="cart-item-title">${p.name}</h4>
            <p class="cart-item-unit">${p.category} • <strong>${formatINR(p.price)}</strong></p>
            <div class="cart-item-controls">
              <button type="button" class="btn btn-primary btn-sm" data-move-wish-cart="${p.id}">Move to Bag</button>
              <button type="button" class="remove-item-btn" data-toggle-wishlist="${p.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');
}

// --------------------------------------------------------------------------
// 9. CHECKOUT & ORDER CONFIRMATION
// --------------------------------------------------------------------------
function openCheckoutModal() {
  const totals = calculateCartTotals();
  if (totals.itemCount === 0) {
    showToast('Your shopping bag is empty.');
    return;
  }

  closeAllDrawers();
  document.getElementById('checkoutFormView').classList.remove('hidden');
  document.getElementById('orderSuccessView').classList.add('hidden');
  document.getElementById('checkoutError').textContent = '';

  // Pre-fill logged-in member details if available
  if (state.currentUser) {
    const nameInput = document.getElementById('custName');
    const emailInput = document.getElementById('custEmail');
    const phoneInput = document.getElementById('custPhone');
    if (!nameInput.value) nameInput.value = state.currentUser.name || '';
    if (!emailInput.value) emailInput.value = state.currentUser.email || '';
    if (!phoneInput.value) phoneInput.value = state.currentUser.phone || '';
  }

  const summaryItemsEl = document.getElementById('checkoutSummaryItems');
  summaryItemsEl.innerHTML = Object.entries(state.cart)
    .map(([id, qty]) => {
      const p = getProductById(id);
      if (!p) return '';
      return `
        <div class="chk-item-line">
          <span>${p.name} × ${qty}</span>
          <strong>${formatINR(p.price * qty)}</strong>
        </div>
      `;
    })
    .join('');

  document.getElementById('chkSubtotal').textContent = formatINR(totals.subtotal);
  const chkDiscRow = document.getElementById('chkDiscountRow');
  if (totals.discount > 0) {
    chkDiscRow.classList.remove('hidden');
    document.getElementById('chkDiscount').textContent = `-${formatINR(totals.discount)}`;
  } else {
    chkDiscRow.classList.add('hidden');
  }
  document.getElementById('chkDelivery').textContent =
    totals.delivery === 0 ? 'FREE' : formatINR(totals.delivery);
  document.getElementById('chkFinalTotal').textContent = formatINR(totals.finalTotal);

  openModal('checkoutModal');
}

function handleCheckoutSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const email = document.getElementById('custEmail').value.trim();
  const address = document.getElementById('custAddress').value.trim();
  const city = document.getElementById('custCity').value.trim();
  const stateVal = document.getElementById('custState').value.trim();
  const pin = document.getElementById('custPin').value.trim();
  const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || 'Cash on Delivery';
  const errEl = document.getElementById('checkoutError');

  if (!name || !phone || !email || !address || !city || !stateVal || !pin) {
    errEl.textContent = 'Please complete all required delivery fields.';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errEl.textContent = 'Please enter a valid email address.';
    return;
  }
  if (!/^\d{6}$/.test(pin)) {
    errEl.textContent = 'Please enter a valid 6-digit Indian PIN code.';
    return;
  }

  const totals = calculateCartTotals();
  const orderId = 'HH-' + Math.floor(100000 + Math.random() * 900000);

  const orderRecord = {
    orderId,
    userEmail: state.currentUser ? state.currentUser.email : email.toLowerCase(),
    customerName: name,
    total: totals.finalTotal,
    items: totals.itemCount,
    date: new Date().toLocaleDateString('en-IN')
  };

  state.orders.push(orderRecord);
  state.cart = {};
  state.appliedCoupon = null;
  saveState();
  renderCartUI();

  document.getElementById('checkoutFormView').classList.add('hidden');
  document.getElementById('orderSuccessView').classList.remove('hidden');

  document.getElementById('orderReceiptCard').innerHTML = `
    <div><strong>Order ID:</strong> ${orderId}</div>
    <div><strong>Recipient:</strong> ${name} (${phone})</div>
    <div><strong>Delivery Address:</strong> ${address}, ${city}, ${stateVal} – ${pin}</div>
    <div><strong>Payment Mode:</strong> ${paymentMethod} (Demo)</div>
    <div><strong>Total Paid:</strong> ${formatINR(totals.finalTotal)} (${totals.itemCount} handmade items)</div>
  `;

  e.target.reset();
  showToast(`Order ${orderId} confirmed! ♡`);
}

// --------------------------------------------------------------------------
// 10. DRAWERS, MODALS & EVENT WIRING
// --------------------------------------------------------------------------
function openDrawer(drawerId, backdropId) {
  closeAllDrawers();
  document.getElementById(drawerId).classList.add('open');
  document.getElementById(backdropId).classList.add('open');
}

function closeAllDrawers() {
  document.querySelectorAll('.side-drawer, .mobile-nav-drawer').forEach((d) => d.classList.remove('open'));
  document.querySelectorAll('.drawer-backdrop').forEach((b) => b.classList.remove('open'));
  document.getElementById('hamburgerBtn').setAttribute('aria-expanded', 'false');
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

function selectCategoryAndScroll(catName) {
  state.selectedCategory = catName;
  renderAllProducts();
  document.getElementById('shop-all').scrollIntoView({ behavior: 'smooth' });
}

function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.reveal-up').forEach((el) => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  // Initial Renders
  renderCategories();
  renderFeaturedProducts();
  renderAllProducts();
  renderCartUI();
  renderWishlistUI();
  updateAuthUI();
  initScrollReveal();

  // Header scroll shadow
  window.addEventListener('scroll', () => {
    document.getElementById('siteHeader').classList.toggle('scrolled', window.scrollY > 18);
  });

  // Quick Search Dropbar
  const searchDropbar = document.getElementById('searchDropbar');
  const quickSearchInput = document.getElementById('quickSearchInput');
  document.getElementById('navSearchBtn').addEventListener('click', () => {
    searchDropbar.classList.toggle('open');
    if (searchDropbar.classList.contains('open')) {
      quickSearchInput.focus();
    }
  });
  document.getElementById('closeQuickSearchBtn').addEventListener('click', () => {
    searchDropbar.classList.remove('open');
  });
  quickSearchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    document.getElementById('catalogSearchInput').value = e.target.value;
    renderAllProducts();
  });

  // Catalog Search, Sort & Reset
  document.getElementById('catalogSearchInput').addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    quickSearchInput.value = e.target.value;
    renderAllProducts();
  });

  document.getElementById('sortSelect').addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderAllProducts();
  });

  function resetAllFilters() {
    state.selectedCategory = 'All';
    state.searchQuery = '';
    state.sortBy = 'featured';
    document.getElementById('catalogSearchInput').value = '';
    quickSearchInput.value = '';
    document.getElementById('sortSelect').value = 'featured';
    renderAllProducts();
  }

  document.getElementById('clearFiltersBtn').addEventListener('click', resetAllFilters);
  document.getElementById('emptyResetBtn').addEventListener('click', resetAllFilters);

  // Mobile Menu Drawer
  document.getElementById('hamburgerBtn').addEventListener('click', () => {
    openDrawer('mobileNavDrawer', 'mobileNavBackdrop');
    document.getElementById('hamburgerBtn').setAttribute('aria-expanded', 'true');
  });
  document.getElementById('closeMobileNavBtn').addEventListener('click', closeAllDrawers);
  document.getElementById('mobileNavBackdrop').addEventListener('click', closeAllDrawers);
  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', closeAllDrawers);
  });

  // Cart & Wishlist Drawers
  document.getElementById('openCartBtn').addEventListener('click', () => {
    openDrawer('cartDrawer', 'cartBackdrop');
  });
  document.getElementById('closeCartBtn').addEventListener('click', closeAllDrawers);
  document.getElementById('cartBackdrop').addEventListener('click', closeAllDrawers);
  document.getElementById('continueShoppingBtn').addEventListener('click', closeAllDrawers);
  document.getElementById('clearCartBtn').addEventListener('click', clearCart);

  document.getElementById('openWishlistBtn').addEventListener('click', () => {
    openDrawer('wishlistDrawer', 'wishlistBackdrop');
  });
  document.getElementById('closeWishlistBtn').addEventListener('click', closeAllDrawers);
  document.getElementById('wishlistBackdrop').addEventListener('click', closeAllDrawers);

  // Coupons
  document.getElementById('applyCouponBtn').addEventListener('click', applyCouponCode);
  document.getElementById('couponForm').addEventListener('submit', (e) => {
    e.preventDefault();
    applyCouponCode();
  });
  document.getElementById('removeCouponBtn').addEventListener('click', removeCouponCode);

  // Checkout Modal
  document.getElementById('proceedCheckoutBtn').addEventListener('click', openCheckoutModal);
  document.getElementById('checkoutForm').addEventListener('submit', handleCheckoutSubmit);
  document.getElementById('afterOrderContinueBtn').addEventListener('click', () => {
    closeModal('checkoutModal');
  });

  // Auth Modal Listeners
  document.getElementById('openAuthModalBtn').addEventListener('click', () => openAuthModal('login'));
  document.getElementById('tabLoginBtn').addEventListener('click', () => switchAuthTab('login'));
  document.getElementById('tabSignupBtn').addEventListener('click', () => switchAuthTab('signup'));
  document.getElementById('signupForm').addEventListener('submit', handleSignupSubmit);
  document.getElementById('loginForm').addEventListener('submit', handleLoginSubmit);
  document.getElementById('logoutBtn').addEventListener('click', handleLogout);
  document.getElementById('memberContinueBtn').addEventListener('click', () => closeModal('authModal'));

  // Newsletter Validation
  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletterEmail');
    const feedback = document.getElementById('newsletterFeedback');
    const val = emailInput.value.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      feedback.style.color = '#B4384E';
      feedback.textContent = 'Please enter a valid email address.';
      return;
    }

    feedback.style.color = '#2F7A47';
    feedback.textContent = 'Welcome to our studio letters! Use code WELCOME15 at checkout ♡';
    emailInput.value = '';
    showToast('Subscribed to Handmade Haven Studio Letters!');
  });

  // Global Delegated Clicks (Product Cards, Categories, Cart Controls)
  document.body.addEventListener('click', (e) => {
    const addCartBtn = e.target.closest('[data-add-cart]');
    if (addCartBtn) {
      addToCart(Number(addCartBtn.dataset.addCart), 1);
      return;
    }

    const wishBtn = e.target.closest('[data-toggle-wishlist]');
    if (wishBtn) {
      toggleWishlist(Number(wishBtn.dataset.toggleWishlist));
      return;
    }

    const moveWishBtn = e.target.closest('[data-move-wish-cart]');
    if (moveWishBtn) {
      const id = Number(moveWishBtn.dataset.moveWishCart);
      addToCart(id, 1);
      toggleWishlist(id);
      return;
    }

    const openProdTrigger = e.target.closest('[data-open-product]');
    if (openProdTrigger) {
      openProductModal(Number(openProdTrigger.dataset.openProduct));
      return;
    }

    const catCard = e.target.closest('[data-select-cat]');
    if (catCard) {
      selectCategoryAndScroll(catCard.dataset.selectCat);
      return;
    }

    const filterPill = e.target.closest('[data-filter-cat]');
    if (filterPill) {
      state.selectedCategory = filterPill.dataset.filterCat;
      renderAllProducts();
      return;
    }

    const mobileCat = e.target.closest('[data-mobile-cat]');
    if (mobileCat) {
      closeAllDrawers();
      selectCategoryAndScroll(mobileCat.dataset.mobileCat);
      return;
    }

    const footerCat = e.target.closest('[data-footer-cat]');
    if (footerCat) {
      e.preventDefault();
      selectCategoryAndScroll(footerCat.dataset.footerCat);
      return;
    }

    const qtyMinus = e.target.closest('[data-qty-minus]');
    if (qtyMinus) {
      changeCartQuantity(Number(qtyMinus.dataset.qtyMinus), -1);
      return;
    }

    const qtyPlus = e.target.closest('[data-qty-plus]');
    if (qtyPlus) {
      changeCartQuantity(Number(qtyPlus.dataset.qtyPlus), 1);
      return;
    }

    const removeCart = e.target.closest('[data-remove-cart]');
    if (removeCart) {
      removeFromCart(Number(removeCart.dataset.removeCart));
      return;
    }

    const closeModalBtn = e.target.closest('[data-close-modal]');
    if (closeModalBtn) {
      closeModal(closeModalBtn.dataset.closeModal);
      return;
    }

    if (e.target.classList.contains('modal-overlay')) {
      closeModal(e.target.id);
    }
  });

  // Escape key closes modals & drawers
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDrawers();
      document.querySelectorAll('.modal-overlay.open').forEach((m) => closeModal(m.id));
    }
  });
});
