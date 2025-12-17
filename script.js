// ==========================
// SCROLL ANIMATION
// ==========================
const sections = document.querySelectorAll('.section');

const revealOnScroll = () => {
  const triggerBottom = window.innerHeight / 5 * 4;
  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if(sectionTop < triggerBottom) {
      section.style.opacity = '1';
      section.style.transform = 'translateY(0)';
    }
  });
};

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

// ==========================
// FEATURED SLIDER
// ==========================
const slider = document.querySelector('.featured-slider');
let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener('mousedown', (e) => {
  isDown = true;
  slider.classList.add('active');
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
});

slider.addEventListener('mouseleave', () => {
  isDown = false;
  slider.classList.remove('active');
});

slider.addEventListener('mouseup', () => {
  isDown = false;
  slider.classList.remove('active');
});

slider.addEventListener('mousemove', (e) => {
  if(!isDown) return;
  e.preventDefault();
  const x = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 2;
  slider.scrollLeft = scrollLeft - walk;
});

// Auto-play
setInterval(() => {
  slider.scrollLeft += 310;
  if(slider.scrollLeft >= slider.scrollWidth - slider.clientWidth) {
    slider.scrollLeft = 0;
  }
}, 4000);

// ==========================
// CART FUNCTIONALITY
// ==========================
const cartCount = document.getElementById('cart-count');
const totalPriceEl = document.getElementById('total-price');
const cartItemsContainer = document.querySelector('.cart-items');
let cartCountNum = 0;
let totalPrice = 0;

const addToCartButtons = document.querySelectorAll('.add-to-cart');

addToCartButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const product = btn.closest('.product-item');
    const name = product.querySelector('h3').innerText;
    const price = parseFloat(product.querySelector('.price').innerText.replace('$',''));

    cartCountNum +=1;
    cartCount.innerText = cartCountNum;

    totalPrice += price;
    totalPriceEl.innerText = totalPrice.toFixed(2);

    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
      <p>${name} - $${price.toFixed(2)}</p>
      <button class="remove-btn">Remove</button>
    `;
    cartItemsContainer.appendChild(cartItem);

    cartItem.querySelector('.remove-btn').addEventListener('click', () => {
      cartItemsContainer.removeChild(cartItem);
      cartCountNum -=1;
      cartCount.innerText = cartCountNum;
      totalPrice -= price;
      totalPriceEl.innerText = totalPrice.toFixed(2);
    });
  });
});

// ==========================
// PRODUCT FILTERING
// ==========================
const filterButtons = document.querySelectorAll('.product-filter button');
const productItems = document.querySelectorAll('.product-item');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    productItems.forEach(item => {
      if(filter === 'all' || item.dataset.category === filter) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});