
document.querySelectorAll('.and-to-cart').forEach(button => button.addEventListener('click', () => {
  const itemName = button.getAttribute('data-name');
  const itemPrice = parseFloat(button.getAttribute('data-price'));
  document.getElementById('cart-items').insertAdjacentHTML('beforeend', `<li>${itemName} - ${itemPrice} TND</li>`);
  document.getElementById('total-price').textContent = `Total: ${(parseFloat(document.getElementById('total-price').textContent.replace('Total: ', '').replace(' TND', '')) || 0) + itemPrice} TND`;
}));

document.getElementById('checkout').addEventListener('click', () => alert(document.getElementById('cart-items').children.length ? "Proceeding to checkout!" : "Your cart is empty!"));

document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  alert("Thank you for contacting us. We will get back to you shortly.");
});
const toggleVisibility = id => { document.querySelectorAll('.hidden').forEach(s => s.classList.add('hidden')); document.getElementById(id).classList.remove('hidden'); };
