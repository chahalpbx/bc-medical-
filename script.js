function scrollToProducts() {
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

const cartButtons = document.querySelectorAll('.add-cart');
cartButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    alert('Item added to cart!');
  });
});

document.querySelector('.contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Message sent successfully!');
});
