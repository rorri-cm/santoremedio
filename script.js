const products=[
{name:'Jabón de corazón de amarre',cat:'Jabonería artesanal',price:5,img:'assets/jabon-corazon-amarre.jpg',desc:'Nuestro jabón estrella en forma de corazón, atado con cordón.'},
{name:'Jabón de rosas',cat:'Jabonería artesanal',price:3,img:'assets/jabon-rosas-xmas.jpg',desc:'Humecta la piel con un delicado aroma a rosas de Castilla.'},
{name:'Jabón de miel',cat:'Jabonería artesanal',price:3,img:'assets/jabones-miel-xmas.jpg',desc:'Hidratante, antibacterial y nutritivo para pieles delicadas.'},
{name:'Jabón de canela',cat:'Jabonería artesanal',price:3,img:'assets/jabon-canela.jpg',desc:'Jabón artesanal aromático con notas cálidas de canela.'},
{name:'Jabón de avena',cat:'Jabonería artesanal',price:3,img:'assets/jabon-avena.jpg',desc:'Calma, hidrata y limpia suavemente.'},
{name:'Shampoo de café',cat:'Cabello',price:3,img:'assets/jabon-cafe-xmas.jpg',desc:'Limpieza energizante y cuidado natural para el cabello.'},
{name:'Gel de maracuyá',cat:'Jabonería artesanal',price:10,img:'assets/jabon-gel-maracuya.jpg',desc:'Gel hidratante corporal de maracuyá.'},
{name:'Crema de rosas',cat:'Hidratantes',price:'5 / 10',img:'assets/crema-rosas.jpg',desc:'Hidratante de día o de noche con aroma a rosas.'},
{name:'Aceite de rosas',cat:'Aceites y serums',price:10,desc:'Hidrata rostro, cuerpo y manos.'},
{name:'Jabón de vino',cat:'Jabonería artesanal',price:3,img:'assets/jabon-vino.jpg',desc:'Antioxidante y de efecto antiedad.'},
{name:'Crema de vino',cat:'Hidratantes',price:'5 / 10',desc:'Rejuvenecedora, natural y sin químicos.'},
{name:'Aceite de café',cat:'Aceites y serums',price:10,img:'assets/aceite-cafe.jpg',desc:'Hidratante y energizante para piel y cabello.'},
{name:'Protector solar mineral',cat:'Cuidado personal',price:20,img:'assets/protector-solar.jpg',desc:'Protección mineral con zinc y cera de abeja.'},
{name:'Botox natural anís',cat:'Aceites y serums',price:25,img:'assets/botox-anis.jpg',desc:'Cuidado nocturno para una piel más joven y brillante.'},
{name:'Aceite de aguacate',cat:'Aceites y serums',price:10,desc:'Vitamina E para tonificar y nutrir la piel.'},
{name:'Serum de vitamina C',cat:'Aceites y serums',price:7,img:'assets/serum-coco-xmas.jpg',desc:'Serum iluminador y revitalizante para el cuidado facial.'},
{name:'Manteca coco-karité',cat:'Mantecas corporales',price:8,img:'assets/mantequilla-coco-xmas.jpg',desc:'Hidratación profunda con grasas naturales.'},
{name:'Crema de maracuyá',cat:'Hidratantes',price:'10 / 25',img:'assets/crema-maracuya.jpg',desc:'Ultrahidratante, con vitamina C.'},
{name:'Exfoliante de menta',cat:'Mantecas corporales',price:15,img:'assets/exfoliante-menta.jpg',desc:'Menta refrescante y granos de café limpiadores.'},
{name:'Manteca de café',cat:'Mantecas corporales',price:8,desc:'Reanimante y humectante con café orgánico.'},
{name:'Vela para masajes',cat:'Relajantes',price:6,img:'assets/vela.jpg',desc:'Vela artesanal para masajes y momentos de relajación.'},
{name:'Desodorante natural',cat:'Cuidado personal',price:3,desc:'Humectante y libre de químicos.'},
{name:'Cera de barba',cat:'Cuidado personal',price:3,desc:'Hidratación y forma para barba y piel.'},
{name:'Aceite de barba',cat:'Cuidado personal',price:4,desc:'Brillo, suavidad e hidratación.'},
{name:'Shampoo 3 hierbas',cat:'Cabello',price:10,img:'assets/shampoo-3-hierbas.jpg',desc:'Fortalece, promueve el crecimiento y revive la hebra.'},
{name:'Acondicionador de plátano',cat:'Cabello',price:10,img:'assets/acondicionador-platano-xmas.jpg',desc:'Brillo, suavidad y desenredo con poder de plátano.'},
{name:'Tónico romero leave in',cat:'Cabello',price:10,img:'assets/tonico-romero.jpg',desc:'Tónico natural anticaída y crecimiento.'},
{name:'Bruma de menta',cat:'Brumas',price:5,img:'assets/bruma-menta-xmas.jpg',desc:'Aroma refrescante para tu hogar.'},
{name:'Bruma de cítricos',cat:'Brumas',price:5,img:'assets/bruma-citricos-xmas.jpg',desc:'Aroma vibrante y luminoso para tu hogar.'},
{name:'Bruma cítrica',cat:'Brumas',price:5,desc:'Aroma energizante para tus espacios.'},
{name:'Agua de rosas',cat:'Brumas',price:5,img:'assets/agua-rosas-xmas.jpg',desc:'Bruma floral refrescante para tu piel y tus rituales.'},
{name:'Balm labios y mejillas natural',cat:'Maquillaje',price:4,desc:'Color natural para labios y mejillas.'},
{name:'Sales de baño',cat:'Relajantes',price:5,desc:'Flores, sales y esencias para relajarte.'},
{name:'Mezclas de té natural',cat:'Relajantes',price:4,desc:'Especias, hierbas y flores para una infusión relajante.'}
,{name:'Kit de rosas',cat:'Kits',price:20,img:'assets/kit-rosas.jpg',desc:'Jabón, crema y agua de rosas para un ritual completo de hidratación.'}
];
const grid=document.querySelector('#productGrid'),filters=document.querySelector('#filters'),searchInput=document.querySelector('#searchInput');let active='Todos',cart=[];
const cats=['Todos','Jabonería artesanal','Hidratantes','Aceites y serums','Mantecas corporales','Cabello','Cuidado personal','Maquillaje','Relajantes','Brumas','Kits'];filters.innerHTML=cats.map(c=>`<button class="filter ${c==='Todos'?'active':''}" data-cat="${c}">${c}</button>`).join('');
function render(){const query=(searchInput?.value||'').toLowerCase().trim();grid.innerHTML=products.filter(p=>(active==='Todos'||p.cat===active)&&(!query||`${p.name} ${p.cat} ${p.desc}`.toLowerCase().includes(query))).map(p=>{const index=products.indexOf(p);const qty=cart.filter(item=>item===p).length;return `<article class="product-card"><div class="product-media">${p.img?`<img src="${p.img}?v=20261216" alt="${p.name}" loading="eager" decoding="sync">`:'<div class="placeholder" aria-label="Imagen próximamente"></div>'}<span class="tag">${p.img?'Disponible':'Próximamente'}</span></div><div class="product-info"><div><h3>${p.name}</h3><p>${p.desc}</p><div class="product-actions"><button class="qty-btn" data-action="minus" data-index="${index}" aria-label="Quitar una unidad">−</button><span class="qty-value" data-qty-index="${index}">${qty}</span><button class="qty-btn" data-action="plus" data-index="${index}" aria-label="Agregar una unidad">+</button><button class="add" data-action="sync" data-index="${index}">${qty?'Actualizar carrito':'Agregar al carrito'}</button></div></div><strong class="price">$${p.price}</strong></div></article>`}).join('')||'<p class="empty no-results">No encontramos productos con esa búsqueda.</p>'}
function refreshCardQuantities(){document.querySelectorAll('[data-qty-index]').forEach(el=>{const index=Number(el.dataset.qtyIndex),qty=cart.filter(item=>item===products[index]).length;el.textContent=qty;const add=el.parentElement.querySelector('.add');if(add)add.textContent=qty?'Actualizar carrito':'Agregar al carrito'})}
filters.onclick=e=>{if(e.target.matches('.filter')){active=e.target.dataset.cat;document.querySelectorAll('.filter').forEach(b=>b.classList.toggle('active',b===e.target));render()}};
grid.onclick=e=>{const button=e.target.closest('[data-action]');if(!button)return;const product=products[Number(button.dataset.index)];if(button.dataset.action==='plus')cart.push(product);if(button.dataset.action==='minus'){const i=cart.lastIndexOf(product);if(i>-1)cart.splice(i,1)}updateCart();refreshCardQuantities()};
function money(price){return typeof price==='number'?price:Number(String(price).split('/')[0])}
function updateCart(){const groups=products.map(p=>({p,qty:cart.filter(item=>item===p).length})).filter(x=>x.qty);document.querySelector('#cartCount').textContent=cart.length;document.querySelector('#cartItems').innerHTML=groups.length?groups.map(({p,qty})=>`<div class="cart-row"><span>${p.name}</span><div class="cart-controls"><button data-cart-action="minus" data-index="${products.indexOf(p)}">−</button><b>${qty}</b><button data-cart-action="plus" data-index="${products.indexOf(p)}">+</button><button class="remove" data-cart-action="remove" data-index="${products.indexOf(p)}">×</button></div></div>`).join(''):'<p class="empty">Aún no has agregado productos.</p>';document.querySelector('#cartTotal').textContent='$'+cart.reduce((s,p)=>s+money(p.price),0)}
document.querySelector('#cartItems').onclick=e=>{const b=e.target.closest('[data-cart-action]');if(!b)return;const p=products[Number(b.dataset.index)];if(b.dataset.cartAction==='plus')cart.push(p);if(b.dataset.cartAction==='minus'){const i=cart.lastIndexOf(p);if(i>-1)cart.splice(i,1)}if(b.dataset.cartAction==='remove')cart=cart.filter(item=>item!==p);updateCart();refreshCardQuantities()};
document.querySelector('#searchInput').oninput=render;document.querySelector('#cartButton').onclick=()=>{document.querySelector('#cartPanel').classList.add('open')};document.querySelector('#closeCart').onclick=()=>document.querySelector('#cartPanel').classList.remove('open');document.querySelector('#buyButton').onclick=()=>{const lines=products.map(p=>({p,qty:cart.filter(item=>item===p).length})).filter(x=>x.qty).map(x=>`${x.qty} × ${x.p.name} — $${money(x.p.price)*x.qty}`);if(!lines.length){alert('Agrega al menos un producto al carrito.');return}const body=`Hola, quiero realizar este pedido:\n\n${lines.join('\n')}\n\nTotal: $${cart.reduce((s,p)=>s+money(p.price),0)}\n\nQuedo pendiente de su respuesta.`;window.location.href=`https://wa.me/50379866078?text=${encodeURIComponent(body)}`};render();updateCart();
