'use strict';

// modal variables
const modal = document.querySelector('[data-modal]');
const modalCloseBtn = document.querySelector('[data-modal-close]');
const modalCloseOverlay = document.querySelector('[data-modal-overlay]');

// modal function
const modalCloseFunc = function () {
  if (modal) modal.classList.add('closed');
}

// modal eventListener
if (modalCloseOverlay) modalCloseOverlay.addEventListener('click', modalCloseFunc);
if (modalCloseBtn) modalCloseBtn.addEventListener('click', modalCloseFunc);





// notification toast variables
const notificationToast = document.querySelector('[data-toast]');
const toastCloseBtn = document.querySelector('[data-toast-close]');

// notification toast eventListener
if (toastCloseBtn && notificationToast) {
  toastCloseBtn.addEventListener('click', function () {
    notificationToast.classList.add('closed');
  });
}





// site preference variables
const currencyStorageKey = 'urbanCartCurrency';
const languageStorageKey = 'urbanCartLanguage';
const rupeesPerDollar = 83;
const currencySelect = document.querySelector('select[name="currency"]');
const languageSelect = document.querySelector('select[name="language"]');
const currencyLinks = document.querySelectorAll('[data-currency-value]');
const languageLinks = document.querySelectorAll('[data-language-value]');
const priceTargets = document.querySelectorAll('.price, del, .banner-text b, [data-price-static]');
let currentCurrency = 'inr';
let currentLanguage = 'en-US';
let translationNodes = [];

const hindiTranslations = {
  "Subscribe Newsletter.": "न्यूज़लेटर की सदस्यता लें।",
  "Subscribe to": "सदस्यता लें",
  "to get latest products and discount updates.": "नए उत्पादों और छूट की जानकारी पाने के लिए।",
  "Email Address": "ईमेल पता",
  "Subscribe": "सदस्यता लें",
  "Someone in new just bought": "किसी ग्राहक ने अभी खरीदा",
  "Rose Gold Earrings": "रोज़ गोल्ड ईयररिंग्स",
  "2 Minutes": "2 मिनट",
  "ago": "पहले",
  "Free Shipping": "मुफ्त शिपिंग",
  "This Week Order Over -": "इस सप्ताह ऑर्डर करें -",
  "English": "अंग्रेज़ी",
  "Hindi": "हिन्दी",
  "Home": "होम",
  "Categories": "श्रेणियां",
  "Electronics": "इलेक्ट्रॉनिक्स",
  "Desktop": "डेस्कटॉप",
  "Laptop": "लैपटॉप",
  "Camera": "कैमरा",
  "Tablet": "टैबलेट",
  "Headphone": "हेडफोन",
  "Men's": "पुरुष",
  "Women's": "महिला",
  "Formal": "फॉर्मल",
  "Casual": "कैज़ुअल",
  "Sports": "स्पोर्ट्स",
  "Jacket": "जैकेट",
  "Sunglasses": "सनग्लासेस",
  "Bags": "बैग",
  "Smart Watch": "स्मार्ट वॉच",
  "Smart TV": "स्मार्ट टीवी",
  "Keyboard": "कीबोर्ड",
  "Mouse": "माउस",
  "Microphone": "माइक्रोफोन",
  "Shirt": "शर्ट",
  "Shorts & Jeans": "शॉर्ट्स और जींस",
  "Safety Shoes": "सेफ्टी शूज़",
  "Wallet": "वॉलेट",
  "Dress & Frock": "ड्रेस और फ्रॉक",
  "Earrings": "ईयररिंग्स",
  "Necklace": "नेकलेस",
  "Makeup Kit": "मेकअप किट",
  "Jewelry": "ज्वेलरी",
  "Couple Rings": "कपल रिंग्स",
  "Bracelets": "ब्रैसलेट",
  "Perfume": "परफ्यूम",
  "Clothes Perfume": "कपड़ों का परफ्यूम",
  "Deodorant": "डियोड्रेंट",
  "Flower Fragrance": "फूलों की खुशबू",
  "Air Freshener": "एयर फ्रेशनर",
  "Blog": "ब्लॉग",
  "Hot Offers": "हॉट ऑफर्स",
  "Menu": "मेन्यू",
  "Language": "भाषा",
  "Currency": "मुद्रा",
  "Trending item": "ट्रेंडिंग आइटम",
  "Women's latest fashion sale": "महिलाओं के नए फैशन की सेल",
  "starting at": "शुरुआत",
  "Trending accessories": "ट्रेंडिंग एक्सेसरीज़",
  "Modern sunglasses": "मॉडर्न सनग्लासेस",
  "Sale Offer": "सेल ऑफर",
  "New fashion summer sale": "नई समर फैशन सेल",
  "Shop now": "अभी खरीदें",
  "Dress & frock": "ड्रेस और फ्रॉक",
  "Winter wear": "विंटर वियर",
  "Glasses & lens": "ग्लासेस और लेंस",
  "Shorts & jeans": "शॉर्ट्स और जींस",
  "T-shirts": "टी-शर्ट",
  "Watch": "वॉच",
  "Hat & caps": "हैट और कैप्स",
  "Footwear": "फुटवियर",
  "Cosmetics": "कॉस्मेटिक्स",
  "Glasses": "ग्लासेस",
  "Show all": "सभी देखें",
  "new": "नया",
  "sale": "सेल",
  "Category": "श्रेणी",
  "Clothes": "कपड़े",
  "shirt": "शर्ट",
  "jacket": "जैकेट",
  "skirt": "स्कर्ट",
  "shorts": "शॉर्ट्स",
  "sports": "स्पोर्ट्स",
  "formal": "फॉर्मल",
  "boots": "बूट्स",
  "party wear": "पार्टी वियर",
  "watches": "वॉचेस",
  "Watches": "वॉचेस",
  "Jackets": "जैकेट",
  "Skirts": "स्कर्ट",
  "Rings": "रिंग्स",
  "Jewellery": "ज्वेलरी",
  "jewellery": "ज्वेलरी",
  "Belt": "बेल्ट",
  "Hair care": "हेयर केयर",
  "Accessories": "एक्सेसरीज़",
  "Headphones": "हेडफोन",
  "Smart watches": "स्मार्ट वॉचेस",
  "Shampoo": "शैम्पू",
  "Sunscreen": "सनस्क्रीन",
  "Body Wash": "बॉडी वॉश",
  "Shopping Bag": "शॉपिंग बैग",
  "Gym Backpack": "जिम बैकपैक",
  "Purse": "पर्स",
  "best sellers": "बेस्ट सेलर्स",
  "baby fabric shoes": "बेबी फैब्रिक शूज़",
  "men's hoodies t-shirt": "पुरुष हुडी टी-शर्ट",
  "girls t-shirt": "गर्ल्स टी-शर्ट",
  "woolen hat for men": "पुरुषों की ऊनी टोपी",
  "New Arrivals": "नए आगमन",
  "Trending": "ट्रेंडिंग",
  "Top Rated": "टॉप रेटेड",
  "Deal of the day": "आज की डील",
  "Hurry Up! Offer ends in:": "जल्दी करें! ऑफर समाप्त होगा:",
  "already sold:": "पहले ही बिके:",
  "available:": "उपलब्ध:",
  "Days": "दिन",
  "Hours": "घंटे",
  "Min": "मिनट",
  "Sec": "सेकंड",
  "New Products": "नए उत्पाद",
  "Fashion Products": "फैशन उत्पाद",
  "Footwear Products": "फुटवियर उत्पाद",
  "Jewelry & Watches": "ज्वेलरी और वॉचेस",
  "Beauty & Fragrance": "ब्यूटी और फ्रेगरेंस",
  "Electronics Picks": "इलेक्ट्रॉनिक्स पसंद",
  "Relaxed Short full Sleeve T-Shirt": "रिलैक्स्ड शॉर्ट फुल स्लीव टी-शर्ट",
  "Relaxed Short Sleeve T-Shirt": "रिलैक्स्ड शॉर्ट स्लीव टी-शर्ट",
  "Girls pnk Embro design Top": "गर्ल्स पिंक एम्ब्रो डिज़ाइन टॉप",
  "Black Floral Wrap Midi Skirt": "ब्लैक फ्लोरल रैप मिडी स्कर्ट",
  "Pure Garment Dyed Cotton Shirt": "प्योर गारमेंट डाइड कॉटन शर्ट",
  "MEN Yarn Fleece Full-Zip Jacket": "पुरुष यार्न फ्लीस फुल-ज़िप जैकेट",
  "Mens Winter Leathers Jackets": "पुरुष विंटर लेदर जैकेट",
  "Better Basics French Terry Sweatshorts": "बेटर बेसिक्स फ्रेंच टेरी स्वेटशॉर्ट्स",
  "Running & Trekking Shoes - White": "रनिंग और ट्रेकिंग शूज़ - व्हाइट",
  "Running and Trekking Shoes - White": "रनिंग और ट्रेकिंग शूज़ - व्हाइट",
  "Trekking & Running Shoes - black": "ट्रेकिंग और रनिंग शूज़ - ब्लैक",
  "Trekking and Running Shoes - Black": "ट्रेकिंग और रनिंग शूज़ - ब्लैक",
  "Womens Party Wear Shoes": "महिला पार्टी वियर शूज़",
  "Sports Claw Women's Shoes": "स्पोर्ट्स क्लॉ महिला शूज़",
  "Air Trekking Shoes - white": "एयर ट्रेकिंग शूज़ - व्हाइट",
  "Boot With Suede Detail": "सुएड डिटेल बूट",
  "Men's Leather Formal Wear shoes": "पुरुष लेदर फॉर्मल शूज़",
  "Men's Leather Formal Wear Shoes": "पुरुष लेदर फॉर्मल शूज़",
  "Casual Men's Brown shoes": "पुरुष कैज़ुअल ब्राउन शूज़",
  "Pocket Watch Leather Pouch": "पॉकेट वॉच लेदर पाउच",
  "Smart watche Vital Plus": "स्मार्ट वॉच वाइटल प्लस",
  "Smart Watch Vital Plus": "स्मार्ट वॉच वाइटल प्लस",
  "Classic Pocket Watch": "क्लासिक पॉकेट वॉच",
  "Silver Deer Heart Necklace": "सिल्वर डियर हार्ट नेकलेस",
  "Titan 100 Ml Womens Perfume": "टाइटन 100 एमएल महिला परफ्यूम",
  "Men's Leather Reversible Belt": "पुरुष लेदर रिवर्सिबल बेल्ट",
  "platinum Zircon Classic Ring": "प्लैटिनम ज़िरकॉन क्लासिक रिंग",
  "Platinum Zircon Classic Ring": "प्लैटिनम ज़िरकॉन क्लासिक रिंग",
  "shampoo conditioner packs": "शैम्पू कंडीशनर पैक",
  "Shampoo Conditioner Packs": "शैम्पू कंडीशनर पैक",
  "Rose Gold Peacock Earrings": "रोज़ गोल्ड पीकॉक ईयररिंग्स",
  "Rose Gold diamonds Earring": "रोज़ गोल्ड डायमंड ईयररिंग",
  "Wireless Headphone Collection": "वायरलेस हेडफोन कलेक्शन",
  "Compact Wireless Mouse": "कॉम्पैक्ट वायरलेस माउस",
  "Smart Fitness Watch": "स्मार्ट फिटनेस वॉच",
  "add to cart": "कार्ट में जोड़ें",
  "added to cart": "कार्ट में जोड़ा गया",
  "Added to cart": "कार्ट में जोड़ा गया",
  "Added to wishlist": "विशलिस्ट में जोड़ा गया",
  "Removed from wishlist": "विशलिस्ट से हटाया गया",
  "Just now": "अभी",
  "testimonial": "प्रशंसापत्र",
  "Summer collection": "समर कलेक्शन",
  "25% Discount": "25% छूट",
  "Starting @": "शुरुआत",
  "Our Services": "हमारी सेवाएं",
  "Worldwide Delivery": "दुनिया भर में डिलीवरी",
  "For Order Over": "इससे ऊपर के ऑर्डर पर",
  "Next Day delivery": "अगले दिन डिलीवरी",
  "UK Orders Only": "केवल यूके ऑर्डर",
  "Best Online Support": "सर्वश्रेष्ठ ऑनलाइन सपोर्ट",
  "Hours: 8AM - 11PM": "समय: सुबह 8 बजे - रात 11 बजे",
  "Return Policy": "रिटर्न पॉलिसी",
  "Easy & Free Return": "आसान और मुफ्त रिटर्न",
  "30% money back": "30% मनी बैक",
  "Brand directory": "ब्रांड डायरेक्टरी",
  "Fashion :": "फैशन :",
  "footwear :": "फुटवियर :",
  "jewellery :": "ज्वेलरी :",
  "cosmetics :": "कॉस्मेटिक्स :",
  "Popular Categories": "लोकप्रिय श्रेणियां",
  "Products": "उत्पाद",
  "Our Company": "हमारी कंपनी",
  "Services": "सेवाएं",
  "Contact": "संपर्क",
  "Follow Us": "हमें फॉलो करें",
  "all rights reserved.": "सर्वाधिकार सुरक्षित।"
};

const attributeTranslations = [
  {
    selector: '.search-field',
    attribute: 'placeholder',
    english: 'Enter your product name...',
    hindi: 'अपना उत्पाद नाम दर्ज करें...'
  },
  {
    selector: '.email-field',
    attribute: 'placeholder',
    english: 'Email Address',
    hindi: 'ईमेल पता'
  }
];

const readPreference = function (key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch (error) {
    return fallback;
  }
}

const savePreference = function (key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    return;
  }
}

const normalizeText = function (text) {
  return text.replace(/\s+/g, ' ').trim();
}

function translatePhrase(text) {
  const key = normalizeText(text);
  return currentLanguage === 'hi-IN' && hindiTranslations[key] ? hindiTranslations[key] : text;
}

const preserveWhitespace = function (original, replacement) {
  const leading = original.match(/^\s*/)[0];
  const trailing = original.match(/\s*$/)[0];
  return `${leading}${replacement}${trailing}`;
}

const parseRupeeValue = function (text) {
  const match = text.match(/₹\s*([0-9,]+)/);
  return match ? Number(match[1].replace(/,/g, '')) : null;
}

const formatCurrency = function (value, currency) {
  if (currency === 'usd') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value / rupeesPerDollar);
  }

  return `₹${new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0
  }).format(value)}`;
}

const initPriceTargets = function () {
  for (const target of priceTargets) {
    const inrValue = parseRupeeValue(target.textContent);

    if (inrValue) target.dataset.inrValue = inrValue;
  }
}

const setCurrency = function (currency) {
  currentCurrency = currency === 'usd' ? 'usd' : 'inr';

  for (const target of priceTargets) {
    const inrValue = Number(target.dataset.inrValue);

    if (!inrValue) continue;

    target.textContent = formatCurrency(inrValue, currentCurrency);
  }

  if (currencySelect) currencySelect.value = currentCurrency;

  for (const link of currencyLinks) {
    link.classList.toggle('active', link.dataset.currencyValue === currentCurrency);
  }

  savePreference(currencyStorageKey, currentCurrency);
  renderShoppingPage();
}

const cacheProductTitleKeys = function () {
  const titles = document.querySelectorAll('.showcase-title');

  for (const title of titles) {
    if (!title.dataset.productTitle) title.dataset.productTitle = normalizeText(title.textContent);
  }
}

const collectTranslationNodes = function () {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      const key = normalizeText(node.nodeValue);

      if (!parent || parent.closest('script, style') || !hindiTranslations[key]) {
        return NodeFilter.FILTER_REJECT;
      }

      return NodeFilter.FILTER_ACCEPT;
    }
  });

  translationNodes = [];

  while (walker.nextNode()) {
    translationNodes.push({
      node: walker.currentNode,
      original: walker.currentNode.nodeValue,
      key: normalizeText(walker.currentNode.nodeValue)
    });
  }
}

const applyAttributeTranslations = function () {
  for (const item of attributeTranslations) {
    const elements = document.querySelectorAll(item.selector);

    for (const element of elements) {
      element.setAttribute(item.attribute, currentLanguage === 'hi-IN' ? item.hindi : item.english);
    }
  }
}

const setLanguage = function (language) {
  currentLanguage = language === 'hi-IN' ? 'hi-IN' : 'en-US';
  document.documentElement.lang = currentLanguage === 'hi-IN' ? 'hi' : 'en';

  for (const item of translationNodes) {
    const nextText = currentLanguage === 'hi-IN' ? hindiTranslations[item.key] : item.original.trim();
    item.node.nodeValue = preserveWhitespace(item.original, nextText);
  }

  applyAttributeTranslations();

  if (languageSelect) languageSelect.value = currentLanguage;

  for (const link of languageLinks) {
    link.classList.toggle('active', link.dataset.languageValue === currentLanguage);
  }

  savePreference(languageStorageKey, currentLanguage);
}

if (currencySelect) {
  currencySelect.addEventListener('change', function () {
    setCurrency(currencySelect.value);
  });
}

if (languageSelect) {
  languageSelect.addEventListener('change', function () {
    setLanguage(languageSelect.value);
  });
}

for (const link of currencyLinks) {
  link.addEventListener('click', function (event) {
    event.preventDefault();
    setCurrency(link.dataset.currencyValue);
  });
}

for (const link of languageLinks) {
  link.addEventListener('click', function (event) {
    event.preventDefault();
    setLanguage(link.dataset.languageValue);
  });
}





// cart and wishlist variables
const cartStorageKey = 'urbanCartCart';
const wishlistStorageKey = 'urbanCartWishlist';
const headerActionBtns = document.querySelectorAll('.action-btn');
const toastBannerImg = notificationToast ? notificationToast.querySelector('.toast-banner img') : null;
const toastMessage = notificationToast ? notificationToast.querySelector('.toast-message') : null;
const toastTitle = notificationToast ? notificationToast.querySelector('.toast-title') : null;
const toastMeta = notificationToast ? notificationToast.querySelector('.toast-meta') : null;
let toastTimer;

const readStoredItems = function (key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch (error) {
    return [];
  }
}

const saveStoredItems = function (key, items) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch (error) {
    return;
  }
}

let cartItems = readStoredItems(cartStorageKey);
let wishlistItems = readStoredItems(wishlistStorageKey);

const createProductId = function (name, image) {
  return `${name.trim().toLowerCase()}|${image}`;
}

const getProductDetails = function (button) {
  const productCard = button.closest('.showcase');

  if (!productCard) return null;

  const title = productCard.querySelector('.showcase-title');
  const price = productCard.querySelector('.price');
  const image = productCard.querySelector('.product-img.default, .showcase-img, .showcase-banner img');
  const name = title ? title.textContent.trim().replace(/\s+/g, ' ') : 'Selected product';
  const productKey = title ? title.dataset.productTitle || name : name;
  const imageSrc = image ? image.getAttribute('src') : './assets/images/products/1.jpg';

  return {
    id: createProductId(productKey, imageSrc),
    name,
    price: price ? price.textContent.trim() : '',
    priceValue: price && price.dataset.inrValue ? Number(price.dataset.inrValue) : null,
    image: imageSrc
  };
}

const getCartCount = function () {
  return cartItems.reduce(function (total, item) {
    return total + item.quantity;
  }, 0);
}

const updateHeaderCounts = function () {
  for (const button of headerActionBtns) {
    const icon = button.querySelector('ion-icon');
    const count = button.querySelector('.count');

    if (!icon || !count) continue;

    const iconName = icon.getAttribute('name') || '';

    if (iconName.includes('heart')) count.textContent = wishlistItems.length;
    if (iconName.includes('bag')) count.textContent = getCartCount();
  }
}

const showActionToast = function (message, product) {
  if (!notificationToast || !toastMessage || !toastTitle || !toastBannerImg || !toastMeta) return;

  clearTimeout(toastTimer);

  toastMessage.textContent = translatePhrase(message);
  toastTitle.textContent = product.name;
  toastBannerImg.setAttribute('src', product.image);
  toastBannerImg.setAttribute('alt', product.name);
  toastMeta.innerHTML = `<time datetime="PT0M">${translatePhrase('Just now')}</time>`;

  notificationToast.classList.remove('closed');

  toastTimer = setTimeout(function () {
    notificationToast.classList.add('closed');
  }, 2500);
}

const addToCart = function (button) {
  const product = getProductDetails(button);

  if (!product) return;

  const existingItem = cartItems.find(function (item) {
    return item.id === product.id;
  });

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cartItems.push({ ...product, quantity: 1 });
  }

  saveStoredItems(cartStorageKey, cartItems);
  updateHeaderCounts();
  showActionToast('Added to cart', product);

  if (button.classList.contains('add-cart-btn')) {
    const originalText = button.textContent;
    button.textContent = translatePhrase('added to cart');
    button.classList.add('added');

    setTimeout(function () {
      button.textContent = originalText;
      button.classList.remove('added');
    }, 1200);
  }
}

const toggleWishlist = function (button) {
  const product = getProductDetails(button);
  const icon = button.querySelector('ion-icon');

  if (!product || !icon) return;

  const existingIndex = wishlistItems.findIndex(function (item) {
    return item.id === product.id;
  });

  if (existingIndex >= 0) {
    wishlistItems.splice(existingIndex, 1);
    button.classList.remove('active');
    icon.setAttribute('name', 'heart-outline');
    showActionToast('Removed from wishlist', product);
  } else {
    wishlistItems.push(product);
    button.classList.add('active');
    icon.setAttribute('name', 'heart');
    showActionToast('Added to wishlist', product);
  }

  saveStoredItems(wishlistStorageKey, wishlistItems);
  syncWishlistButtons();
  updateHeaderCounts();
}

const syncWishlistButtons = function () {
  const productActionBtns = document.querySelectorAll('.product-grid .btn-action');

  for (const button of productActionBtns) {
    const icon = button.querySelector('ion-icon');

    if (!icon || !(icon.getAttribute('name') || '').includes('heart')) continue;

    const product = getProductDetails(button);
    const isWishlisted = product && wishlistItems.some(function (item) {
      return item.id === product.id;
    });

    button.classList.toggle('active', isWishlisted);
    icon.setAttribute('name', isWishlisted ? 'heart' : 'heart-outline');
  }
}

const getItemPriceValue = function (item) {
  if (Number(item.priceValue)) return Number(item.priceValue);

  const priceText = item.price || '';
  const numericMatch = priceText.match(/([0-9]+(?:,[0-9]+)*)/);

  return numericMatch ? Number(numericMatch[1].replace(/,/g, '')) : 0;
}

const renderShoppingPage = function () {
  const page = document.querySelector('[data-shopping-page]');

  if (!page) return;

  const pageType = page.dataset.shoppingPage;
  const list = page.querySelector('[data-shopping-list]');
  const emptyState = page.querySelector('[data-empty-state]');
  const countTarget = page.querySelector('[data-shopping-count]');
  const subtotalTargets = page.querySelectorAll('[data-cart-subtotal]');
  const checkoutBtn = page.querySelector('[data-checkout-btn]');
  const items = pageType === 'wishlist' ? wishlistItems : cartItems;
  const itemCount = pageType === 'cart' ? getCartCount() : wishlistItems.length;

  if (countTarget) {
    countTarget.textContent = `${itemCount} ${itemCount === 1 ? 'item' : 'items'}`;
  }

  if (!list || !emptyState) return;

  list.innerHTML = '';
  emptyState.hidden = items.length > 0;
  list.hidden = items.length === 0;

  for (const item of items) {
    const itemNode = document.createElement('article');
    itemNode.className = 'shopping-item';
    itemNode.dataset.itemId = item.id;

    const priceValue = getItemPriceValue(item);
    const displayPrice = priceValue ? formatCurrency(priceValue, currentCurrency) : item.price;
    const cartControls = pageType === 'cart'
      ? `<div class="quantity-control" aria-label="Quantity for ${item.name}">
          <button type="button" data-cart-decrease aria-label="Decrease quantity"><ion-icon name="remove-outline"></ion-icon></button>
          <span>${item.quantity || 1}</span>
          <button type="button" data-cart-increase aria-label="Increase quantity"><ion-icon name="add-outline"></ion-icon></button>
        </div>`
      : `<button type="button" class="shopping-btn" data-wishlist-add-cart>
          <ion-icon name="bag-add-outline"></ion-icon>
          Add to cart
        </button>`;

    itemNode.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="shopping-item-img" width="110" height="110">
      <div class="shopping-item-content">
        <p class="shopping-item-label">${pageType === 'cart' ? 'Ready to ship' : 'Saved for later'}</p>
        <h2>${item.name}</h2>
        <p class="shopping-item-price">${displayPrice}</p>
      </div>
      <div class="shopping-item-actions">
        ${cartControls}
        <button type="button" class="shopping-remove" ${pageType === 'cart' ? 'data-cart-remove' : 'data-wishlist-remove'}>
          <ion-icon name="trash-outline"></ion-icon>
          Remove
        </button>
      </div>
    `;

    list.appendChild(itemNode);
  }

  if (subtotalTargets.length) {
    const subtotal = cartItems.reduce(function (total, item) {
      return total + (getItemPriceValue(item) * (item.quantity || 1));
    }, 0);

    for (const subtotalTarget of subtotalTargets) {
      subtotalTarget.textContent = formatCurrency(subtotal, currentCurrency);
    }
  }

  if (checkoutBtn) checkoutBtn.disabled = cartItems.length === 0;
}

const persistAndRenderShopping = function () {
  saveStoredItems(cartStorageKey, cartItems);
  saveStoredItems(wishlistStorageKey, wishlistItems);
  updateHeaderCounts();
  renderShoppingPage();
}

document.addEventListener('click', function (event) {
  const action = event.target.closest('[data-cart-increase], [data-cart-decrease], [data-cart-remove], [data-wishlist-remove], [data-wishlist-add-cart]');

  if (!action) return;

  const itemNode = action.closest('[data-item-id]');
  const itemId = itemNode ? itemNode.dataset.itemId : '';

  if (!itemId) return;

  const cartItem = cartItems.find(function (item) {
    return item.id === itemId;
  });
  const wishlistItem = wishlistItems.find(function (item) {
    return item.id === itemId;
  });

  if (action.matches('[data-cart-increase]') && cartItem) {
    cartItem.quantity = (cartItem.quantity || 1) + 1;
  }

  if (action.matches('[data-cart-decrease]') && cartItem) {
    cartItem.quantity = Math.max(1, (cartItem.quantity || 1) - 1);
  }

  if (action.matches('[data-cart-remove]')) {
    cartItems = cartItems.filter(function (item) {
      return item.id !== itemId;
    });
  }

  if (action.matches('[data-wishlist-remove]')) {
    wishlistItems = wishlistItems.filter(function (item) {
      return item.id !== itemId;
    });
    syncWishlistButtons();
  }

  if (action.matches('[data-wishlist-add-cart]') && wishlistItem) {
    const existingItem = cartItems.find(function (item) {
      return item.id === wishlistItem.id;
    });

    if (existingItem) {
      existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
      cartItems.push({ ...wishlistItem, quantity: 1 });
    }

    showActionToast('Added to cart', wishlistItem);
  }

  persistAndRenderShopping();
});

document.addEventListener('click', function (event) {
  const button = event.target.closest('button');

  if (!button) return;

  const icon = button.querySelector('ion-icon');
  const iconName = icon ? icon.getAttribute('name') : '';
  const isProductButton = button.closest('.showcase');

  if (!isProductButton) return;

  if (button.classList.contains('add-cart-btn') || iconName === 'bag-add-outline') {
    event.preventDefault();
    addToCart(button);
    return;
  }

  if (iconName === 'heart-outline' || iconName === 'heart') {
    event.preventDefault();
    toggleWishlist(button);
  }
});

cacheProductTitleKeys();
initPriceTargets();
collectTranslationNodes();
setCurrency(readPreference(currencyStorageKey, currencySelect ? currencySelect.value : 'inr'));
setLanguage(readPreference(languageStorageKey, languageSelect ? languageSelect.value : 'en-US'));
syncWishlistButtons();
updateHeaderCounts();
renderShoppingPage();





// mobile menu variables
const mobileMenuOpenBtn = document.querySelectorAll('[data-mobile-menu-open-btn]');
const mobileMenu = document.querySelectorAll('[data-mobile-menu]');
const mobileMenuCloseBtn = document.querySelectorAll('[data-mobile-menu-close-btn]');
const overlay = document.querySelector('[data-overlay]');

for (let i = 0; i < mobileMenuOpenBtn.length; i++) {
  const targetMenu = mobileMenu[i] || mobileMenu[0];
  const targetCloseBtn = mobileMenuCloseBtn[i] || mobileMenuCloseBtn[0];

  if (!targetMenu || !targetCloseBtn || !overlay) continue;

  // mobile menu function
  const mobileMenuCloseFunc = function () {
    targetMenu.classList.remove('active');
    overlay.classList.remove('active');
  }

  mobileMenuOpenBtn[i].addEventListener('click', function () {
    targetMenu.classList.add('active');
    overlay.classList.add('active');
  });

  targetCloseBtn.addEventListener('click', mobileMenuCloseFunc);
  overlay.addEventListener('click', mobileMenuCloseFunc);

}





// accordion variables
const accordionBtn = document.querySelectorAll('[data-accordion-btn]');
const accordion = document.querySelectorAll('[data-accordion]');

for (let i = 0; i < accordionBtn.length; i++) {

  accordionBtn[i].addEventListener('click', function () {

    const clickedBtn = this.nextElementSibling.classList.contains('active');

    for (let i = 0; i < accordion.length; i++) {

      if (clickedBtn) break;

      if (accordion[i].classList.contains('active')) {

        accordion[i].classList.remove('active');
        accordionBtn[i].classList.remove('active');

      }

    }

    this.nextElementSibling.classList.toggle('active');
    this.classList.toggle('active');

  });

}
