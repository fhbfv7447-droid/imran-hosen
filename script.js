const menuBtn=document.getElementById('menuBtn');
const navLinks=document.getElementById('navLinks');
menuBtn.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(open));});
navLinks.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{navLinks.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');}));

const cartBtn=document.getElementById('cartBtn');
const cartDrawer=document.getElementById('cartDrawer');
const closeCart=document.getElementById('closeCart');
const overlay=document.getElementById('overlay');
let cart=[];
try{cart=JSON.parse(localStorage.getItem('imran-hosen-cart')||'[]')}catch(e){cart=[]}

function saveCart(){localStorage.setItem('imran-hosen-cart',JSON.stringify(cart));renderCart()}
function renderCart(){
  document.getElementById('cartCount').textContent=cart.length;
  const items=document.getElementById('cartItems');
  if(!cart.length){items.innerHTML='<p>আপনার কার্ট খালি।</p>'}else{items.innerHTML=cart.map((item,index)=>`<div class="cart-row"><div><strong>${item.name}</strong><br>৳${item.price}</div><button data-remove="${index}" aria-label="পণ্য সরান">সরান</button></div>`).join('')}
  document.getElementById('cartTotal').textContent='৳'+cart.reduce((sum,item)=>sum+item.price,0);
}
function toggleCart(open){cartDrawer.classList.toggle('open',open);overlay.classList.toggle('open',open);cartDrawer.setAttribute('aria-hidden',String(!open))}
cartBtn.addEventListener('click',()=>toggleCart(true));closeCart.addEventListener('click',()=>toggleCart(false));overlay.addEventListener('click',()=>toggleCart(false));
document.querySelectorAll('.add-btn').forEach(button=>button.addEventListener('click',()=>{cart.push({name:button.dataset.name,price:Number(button.dataset.price)});saveCart();toggleCart(true)}));
document.getElementById('cartItems').addEventListener('click',event=>{const button=event.target.closest('[data-remove]');if(!button)return;cart.splice(Number(button.dataset.remove),1);saveCart()});
document.getElementById('checkoutBtn').addEventListener('click',()=>{
  if(!cart.length){alert('কার্টে কোনো পণ্য নেই।');return}
  const total=cart.reduce((sum,item)=>sum+item.price,0);
  const text='নতুন অর্ডার:%0A'+cart.map(item=>'- '+item.name+' (৳'+item.price+')').join('%0A')+'%0Aমোট: ৳'+total;
  window.open('https://wa.me/8801700000000?text='+text,'_blank','noopener');
});
document.getElementById('whatsappLink').href='https://wa.me/8801700000000?text='+encodeURIComponent('আসসালামু আলাইকুম, আমি আপনার সেবা সম্পর্কে জানতে চাই।');
document.getElementById('year').textContent=new Date().getFullYear();
renderCart();
