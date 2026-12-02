const products=[
{id:1,name:'Calça Jeans Premium',category:'moda',store:'Loja Estilo Livre',price:129.90,emoji:'👖'},
{id:2,name:'Fone Bluetooth Pro',category:'eletronicos',store:'Tech Arena',price:189.90,emoji:'🎧'},
{id:3,name:'Smartphone Nova 128GB',category:'eletronicos',store:'Tech Arena',price:1299.90,emoji:'📱'},
{id:4,name:'Tênis Urbano',category:'moda',store:'Loja Estilo Livre',price:249.90,emoji:'👟'},
{id:5,name:'Jogo de Panelas',category:'casa',store:'Casa & Hora',price:319.90,emoji:'🍳'},
{id:6,name:'Luminária Moderna',category:'casa',store:'Casa & Hora',price:89.90,emoji:'💡'},
{id:7,name:'Smartwatch Fit',category:'eletronicos',store:'Tech Arena',price:429.90,emoji:'⌚'},
{id:8,name:'Jaqueta Jeans',category:'moda',store:'Loja Estilo Livre',price:179.90,emoji:'🧥'}
];
let cart=[];
let currentMonth=11,currentYear=2026,selectedDate=9;
const money=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});

function showPage(id){
 document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
 const page=document.getElementById(id); if(page)page.classList.add('active');
 document.querySelectorAll('[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===id));
 window.scrollTo({top:0,behavior:'smooth'});
}
document.addEventListener('click',e=>{const t=e.target.closest('[data-page]');if(t){showPage(t.dataset.page)}});

function renderProducts(filter='todos',search=''){
 const grid=document.getElementById('productGrid');
 grid.innerHTML=products.filter(p=>(filter==='todos'||p.category===filter)&&p.name.toLowerCase().includes(search.toLower())).map(p=>`<article class="product-card"><div class="product-image">${p.emoji}</div><div class="product-body"><small>${p.store}</small><h3>${p.name}</h3><strong>${money(p.price)}</strong><div class="product-actions"><span>Em estoque</span><button data-buy="${p.id}">Comprar</button></div></div></article>`).join('');
}
renderProducts();
document.querySelectorAll('.category-tabs button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.category-tabs button').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderProducts(b.dataset.category,document.getElementById('productSearch').value)}));
document.getElementById('productSearch').addEventListener('input',e=>{const active=document.querySelector('.category-tabs button.active').dataset.category;renderProducts(active,e.target.value)});
document.addEventListener('click',e=>{const buy=e.target.closest('[data-buy]');if(buy){const p=products.find(x=>x.id===Number(buy.dataset.buy));const item=cart.find(x=>x.id===p.id);item?item.qty++:cart.push({...p,qty:1});updateCart();showPaymentModal(p)}});

function showPaymentModal(p){
 openModal(`<span class="eyebrow">CONFIRMAR PEDIDO</span><h2>${p.name}</h2><p>${p.store}</p><p><strong>${money(p.price)}</strong></p><label>Endereço de entrega<input value="Rua das Flores, 250 — Pedro Leopoldo/MG"></label><label>Prazo de entrega<select><option>Agendada — 09/12, 14h às 16h</option><option>Normal — até 3 dias úteis</option><option>Prioritária — até 24 horas</option></select></label><button class="primary-btn full" id="confirmPurchase">Confirmar pedido</button>`);
}
function openModal(html){document.getElementById('modalContent').innerHTML=html;document.getElementById('modal').classList.remove('hidden')}
function closeModal(){document.getElementById('modal').classList.add('hidden')}
document.getElementById('closeModal').addEventListener('click',closeModal);
document.getElementById('modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
document.addEventListener('click',e=>{if(e.target.id==='confirmPurchase'){closeModal();showPage('pagamento')}});

function updateCart(){document.getElementById('cartCount').textContent=cart.reduce((n,p)=>n+p.qty,0);const el=document.getElementById('cartItems');if(!cart.length){el.innerHTML='<div class="empty-cart">Seu carrinho está vazio.</div>'}else{el.innerHTML=cart.map(p=>`<article class="cart-item"><div class="cart-thumb">${p.emoji}</div><div><small>${p.store}</small><strong>${p.name}</strong><b>${money(p.price)}</b></div><div class="quantity"><button data-dec="${p.id}">−</button><span>${p.qty}</span><button data-inc="${p.id}">+</button></div></article>`).join('')}const subtotal=cart.reduce((n,p)=>n+p.price*p.qty,0);document.getElementById('cartSubtotal').textContent=money(subtotal);document.getElementById('cartShipping').textContent=cart.length?money(5):money(0);document.getElementById('cartTotal').textContent=money(subtotal+(cart.length?5:0));document.getElementById('goPayment').disabled=!cart.length;renderPaymentSummary(subtotal+(cart.length?5:0));}
document.addEventListener('click',e=>{const inc=e.target.closest('[data-inc]'),dec=e.target.closest('[data-dec]');if(inc||dec){const id=Number((inc||dec).dataset.inc||(dec||inc).dataset.dec);const item=cart.find(p=>p.id===id);if(inc)item.qty++;else item.qty--;cart=cart.filter(p=>p.qty>0);updateCart()}});
function renderPaymentSummary(total){const el=document.getElementById('paymentSummary');el.innerHTML=`<div><span>Produtos</span><strong>${cart.length} item(ns)</strong></div><div><span>Entrega</span><strong>R$ 5,00</strong></div><div><span>Total</span><strong>${money(total)}</strong></div>`}
document.getElementById('goPayment').addEventListener('click',()=>showPage('pagamento'));updateCart();

const trackingForm=document.getElementById('trackingForm');trackingForm.addEventListener('submit',e=>{e.preventDefault();showToast('Rastreio localizado');showPage('rastreamento')});

document.querySelectorAll('.payment-tabs button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.payment-tabs button').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.getElementById('pixPanel').classList.toggle('hidden',b.dataset.payment!=='pix');document.getElementById('cardPanel').classList.toggle('hidden',b.dataset.payment==='pix')}));
document.getElementById('payPix').addEventListener('click',()=>finishPayment('PIX'));
document.getElementById('payCard').addEventListener('click',()=>finishPayment('cartão'));
function finishPayment(method){openModal(`<span class="eyebrow">PEDIDO CONFIRMADO</span><h2>Pagamento aprovado</h2><p>Seu pagamento via ${method} foi confirmado em demonstração.</p><p><strong>CP-2026-${String(Date.now()).slice(-4)}</strong></p><button class="primary-btn full" id="trackAfterBuy">Acompanhar pedido</button>`)}
document.addEventListener('click',e=>{if(e.target.id==='trackAfterBuy'){closeModal();showPage('rastreamento')}});

function renderCalendar(){const grid=document.getElementById('calendarGrid'),monthNames=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];document.getElementById('monthName').textContent=`${monthNames[currentMonth]} ${currentYear}`;const first=new Date(currentYear,currentMonth,1).getDay(),days=new Date(currentYear,currentMonth+1,0).getDate();let html='';for(let i=0;i<first;i++)html+='<span></span>';for(let d=1;d<=days;d++)html+=`<button class="${d===selectedDate&&currentMonth===11&&currentYear===2026?'selected':''}" data-day="${d}">${d}</button>`;grid.innerHTML=html}
renderCalendar();document.getElementById('calendarGrid').addEventListener('click',e=>{const b=e.target.closest('[data-day]');if(b){selectedDate=Number(b.dataset.day);renderCalendar();document.getElementById('summaryDate').textContent=`${String(selectedDate).padStart(2,'0')}/${String(currentMonth+1).padStart(2,'0')}/${currentYear}`}});
document.getElementById('prevMonth').addEventListener('click',()=>{if(currentMonth>0){currentMonth--;renderCalendar()}});document.getElementById('nextMonth').addEventListener('click',()=>{if(currentMonth<11){currentMonth++;renderCalendar()}});
document.querySelectorAll('.time-options button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.time-options button').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.getElementById('summaryTime').textContent=b.dataset.time}));
document.querySelectorAll('input[name="delivery"]').forEach(r=>r.addEventListener('change',()=>{document.getElementById('summaryMode').textContent=r.value;document.getElementById('summaryFee').textContent=r.dataset.fee==='0'?'Grátis':money(Number(r.dataset.fee))})));
document.getElementById('confirmSchedule').addEventListener('click',()=>{const r=document.querySelector('input[name="delivery"]:checked');openModal(`<span class="eyebrow">RESUMO DO AGENDAMENTO</span><h2>Confirmar entrega</h2><div class="summary-lines"><div><span>Data</span><strong>${document.getElementById('summaryDate').textContent}</strong></div><div><span>Horário</span><strong>${document.getElementById('summaryTime').textContent}</strong></div><div><span>Modalidade</span><strong>${r.value}</strong></div><div><span>Taxa adicional</span><strong>${r.dataset.fee==='0'?'Grátis':money(Number(r.dataset.fee))}</strong></div></div><button class="primary-btn full" id="finalSchedule">Confirmar agendamento</button>`)});
document.addEventListener('click',e=>{if(e.target.id==='finalSchedule'){closeModal();showToast('Entrega agendada com sucesso')}});

let mapStage=0;const positions=[{l:'38%',t:'48%',d:'4,2 km'},{l:'43%',t:'44%',d:'3,8 km'},{l:'48%',t:'41%',d:'3,1 km'},{l:'53%',t:'38%',d:'2,4 km'}];setInterval(()=>{mapStage=(mapStage+1)%positions.length;const p=positions[mapStage],car=document.getElementById('deliveryCar'),hero=document.getElementById('heroCar');if(car){car.style.left=p.l;car.style.top=p.t;car.style.transform=`rotate(${mapStage*18+20}deg)`;document.getElementById('distance').textContent=p.d;document.getElementById('mapDistance').textContent=p.d;document.getElementById('heroDistance').textContent=`A ${p.d}`;document.getElementById('routeText').textContent=`A ${p.d} do destino`}if(hero)hero.style.transform=`translate(${mapStage*12}px,${mapStage*-8}px)`},2400);

let zoom=1;document.getElementById('zoomIn').addEventListener('click',()=>{zoom+=.1;document.querySelector('.map-grid').style.transform=`rotate(-8deg) scale(${zoom})`});document.getElementById('zoomOut').addEventListener('click',()=>{zoom=Math.max(.8,zoom-.1);document.querySelector('.map-grid').style.transform=`rotate(-8deg) scale(${zoom})`});
document.getElementById('confirmReceive').addEventListener('click',()=>openModal(`<span class="eyebrow">CONFIRMAÇÃO SEGURA</span><h2>Confirmar recebimento</h2><p>Confirme que recebeu o pedido CP-2026-0912.</p><button class="primary-btn full" id="receivedYes">Confirmar recebimento</button>`));
document.addEventListener('click',e=>{if(e.target.id==='receivedYes'){closeModal();showToast('Recebimento confirmado!')} });

function showToast(text){const t=document.getElementById('toast');t.textContent=text;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)}
document.getElementById('openRefund').addEventListener('click',()=>openModal(`<span class="eyebrow">REEMBOLSO</span><h2>Solicitar reembolso</h2><label>Pedido<select><option>CP-2026-0912 — Calça jeans premium</option><option>CP-2026-7741 — Fone Bluetooth Pro</option></select></label><label>Motivo<select><option>Produto com defeito</option><option>Pedido não recebido</option><option>Produto diferente do pedido</option><option>Arrependimento da compra</option></select></label><textarea rows="4" placeholder="Conte o que aconteceu"></textarea><button class="primary-btn full" id="sendSupport">Enviar solicitação</button>`));
document.getElementById('openComplaint').addEventListener('click',()=>openModal(`<span class="eyebrow">RECLAMAÇÃO</span><h2>Registrar reclamação</h2><label>Pedido<input value="CP-2026-0912"></label><textarea rows="5" placeholder="Descreva o problema"></textarea><button class="primary-btn full" id="sendSupport">Enviar reclamação</button>`));
document.querySelector('.open-chat').addEventListener('click',()=>openModal(`<span class="eyebrow">SUPORTE COMPRE+</span><h2>Atendimento</h2><div style="background:#f3f6fa;border-radius:10px;padding:12px"><strong>Assistente Compre+</strong><p>Olá! Como podemos ajudar com seu pedido?</p></div><input placeholder="Digite sua mensagem"><button class="primary-btn full" id="sendSupport">Enviar mensagem</button>`));
document.addEventListener('click',e=>{if(e.target.id==='sendSupport'){closeModal();showToast('Solicitação enviada com sucesso')}});
