const paths = {
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
  box:'<path d="m3 7 9-4 9 4v10l-9 4-9-4V7Z"/><path d="m3 7 9 4 9-4M12 11v10M7.5 5l9 4"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/><circle cx="9" cy="7" r="4"/>',
  chart:'<path d="M3 3v18h18M7 14l4-4 4 3 6-8"/><path d="M17 5h4v4"/>',
  leaf:'<path d="M20 3C9 2 3 7 4 14c1 6 9 7 13 2 3-4 2-9 3-13Z"/><path d="M3 22c2-7 5-11 11-14"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2-3 4M12 17h.01"/>',
  chevron:'<path d="m9 5 7 7-7 7"/>',
  arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18M8 15h2M14 15h2"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  trend:'<path d="m3 17 6-6 4 4 8-10M15 5h6v6"/>',
  location:'<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  verified:'<path d="m12 2 3 2 3 .5 1 3 2 2.5-1 3 .2 3-3 1.5-2 2.5-3-.6-3 .6-2-2.5L4.2 16l.2-3-1-3 2-2.5 1-3 3-.5 2.6-2Z"/><path d="m8 11 3 3 5-5"/>',
  filter:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2" fill="white"/><circle cx="15" cy="17" r="2" fill="white"/>',
  bookmark:'<path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4-6 4Z"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  bowl:'<path d="M3 13h18c0 5-4 8-9 8s-9-3-9-8ZM2 13h20M12 11V6M12 7c-4 0-6-2-5-5 3 0 5 2 5 5ZM12 8c4 0 6-2 5-5-3 0-5 2-5 5Z"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  shield:'<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z"/><path d="m8 12 3 3 5-6"/>',
  spark:'<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z"/>',
  truck:'<path d="M1 4h14v13H1zM15 9h4l3 4v4h-7"/><circle cx="5" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
};
const icon = (name, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.heart}</svg>`;
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const photo = (id, width=700) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
const images = {
  hero:photo('photo-1542838132-92c53300491e',1100),
  vegetables:photo('photo-1518843875459-f738682238a6'),
  bread:photo('photo-1509440159596-0249088772ff'),
  fruits:photo('photo-1619566636858-adf3ef46400b'),
  meals:photo('photo-1547592180-85f173990554'),
  pantry:photo('photo-1604908177225-4c9b4a30a0b1'),
  volunteer:photo('photo-1593113598332-cd288d649433',900),
  packing:photo('photo-1559027615-cd4628902d4a',800),
  garden:photo('photo-1416879595882-3373a0480b5b',800),
  avatar:photo('photo-1472099645785-5658abf4ff4e',100),
};
const dateAfter = days => { const date = new Date(); date.setDate(date.getDate()+days); return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`; };
const niceDate = (date, options = {month:'short', day:'numeric'}) => new Date(`${date}T12:00:00`).toLocaleDateString('en-US', options);
const defaults = {profile:{name:'Alex Morgan',email:'alex.morgan@example.com',phone:'',location:'Brooklyn, New York',bio:'',foodUpdates:true,volunteerUpdates:true},donations:[],requests:[],joined:[],registrations:[],saved:[],readNotifications:false};
let persisted;
try { persisted = JSON.parse(localStorage.getItem('kindtable-v1') || 'null'); } catch { persisted = null; }
let data = {...defaults,...persisted,profile:{...defaults.profile,...persisted?.profile}};
for (const key of ['donations','requests','joined','registrations','saved']) if (!Array.isArray(data[key])) data[key] = [];
let persistenceWarning = false;
function persist(){ try{localStorage.setItem('kindtable-v1',JSON.stringify(data));}catch{persistenceWarning=true;} }
const baseFoods = [
  {id:'fresh-vegetables',name:'Farm-fresh vegetables',category:'Vegetables',source:'Green Roots Farm',quantity:25,unit:'kg',distance:1.2,location:'Greenpoint Community Center',pickup:'10:00 AM – 4:00 PM',expires:dateAfter(2),image:images.vegetables,description:'A colorful mix of seasonal carrots, leafy greens, tomatoes, and other fresh vegetables, harvested locally. Please bring a reusable bag.'},
  {id:'artisan-bread',name:'Artisan bread & pastries',category:'Bakery',source:'The Daily Bread',quantity:30,unit:'packs',distance:.8,location:'The Daily Bread, Williamsburg',pickup:'9:00 AM – 2:00 PM',expires:dateAfter(1),image:images.bread,description:'Freshly baked sourdough loaves, rolls, and assorted pastries. Each pack includes a selection from today’s bake. Contains wheat; may contain dairy, eggs, and nuts.'},
  {id:'seasonal-fruits',name:'Fresh seasonal fruits',category:'Fruits',source:'FreshMart Grocery',quantity:20,unit:'kg',distance:2.1,location:'FreshMart, Downtown Brooklyn',pickup:'11:00 AM – 5:00 PM',expires:dateAfter(3),image:images.fruits,description:'A fresh assortment of apples, oranges, and seasonal fruits, ready to enjoy. Carefully checked and packed by the FreshMart team.'},
  {id:'community-meals',name:'Wholesome meal boxes',category:'Prepared meals',source:'The Community Kitchen',quantity:40,unit:'meals',distance:1.5,location:'Bed-Stuy Community Kitchen',pickup:'12:00 PM – 3:00 PM',expires:dateAfter(1),image:images.meals,description:'Balanced vegetarian meals with seasonal vegetables and grains. Prepared this morning in our community kitchen. Keep refrigerated and enjoy on the collection day.'},
  {id:'organic-greens',name:'Organic garden greens',category:'Vegetables',source:'Brooklyn Urban Garden',quantity:15,unit:'kg',distance:3.2,location:'Brooklyn Urban Garden',pickup:'9:00 AM – 12:00 PM',expires:dateAfter(2),image:photo('photo-1540420773420-3366772f4999'),description:'A generous mix of locally grown spinach, kale, and salad greens. Organically grown and picked fresh for our neighbors.'},
  {id:'breakfast-baskets',name:'Good morning bakery box',category:'Bakery',source:'Neighborhood Bakehouse',quantity:18,unit:'packs',distance:2.5,location:'Neighborhood Bakehouse, Park Slope',pickup:'8:00 AM – 11:00 AM',expires:dateAfter(1),image:photo('photo-1555507036-ab1f4038808a'),description:'A breakfast selection of fresh rolls, bagels, and croissants. Contains wheat, dairy, and eggs. Please ask the bakery about allergens when collecting.'},
].map(food => ({...food, sample:true, distance:null}));
const opportunities = [
  {id:'community-food-drive',title:'Community food drive',tag:'Food packing',date:dateAfter(2),time:'9:00 AM – 12:00 PM',location:'Brooklyn Community Center',spots:12,image:images.volunteer,description:'Help sort fresh donations and pack nutritious food boxes for families in our neighborhood. A little of your time can make a big difference.'},
  {id:'weekend-distribution',title:'Weekend food distribution',tag:'Food distribution',date:dateAfter(5),time:'10:00 AM – 1:00 PM',location:'Greenpoint Neighborhood Hub',spots:8,image:images.packing,description:'Welcome our neighbors, organize food collections, and help deliver a little kindness. Join a friendly team and make everyone feel at home.'},
  {id:'garden-to-table',title:'From garden to table',tag:'Community garden',date:dateAfter(7),time:'8:30 AM – 11:30 AM',location:'Brooklyn Urban Garden',spots:6,image:images.garden,description:'Spend a morning outdoors harvesting seasonal produce and preparing fresh vegetables for local families. No gardening experience needed.'},
];
const pages = {dashboard:'Overview',donations:'Food donations',distribution:'Food distribution',volunteers:'Volunteers',impact:'My impact',account:'My account'};
let state = {page:pages[location.hash.slice(1)] ? location.hash.slice(1) : 'dashboard',category:'All food',query:'',onlySaved:false,sort:'soonest',mobileOpen:false};
let returnFocus = null;
let toastTimer;
const allFoods = () => [...data.donations,...baseFoods].filter(food => food.status !== 'withdrawn' && food.expires >= dateAfter(0));
const firstName = () => data.profile.name.trim().split(/\s+/)[0] || 'neighbor';
function notify(message){const el=document.getElementById('toast');el.innerHTML=`${icon('check')}<span>${esc(message)}${persistenceWarning?' Changes could not be saved to this browser.':''}</span>`;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),4200);}
function navigate(page){if(!pages[page])return;state.category='All food';state.query='';state.onlySaved=false;state.mobileOpen=false;if(location.hash.slice(1)!==page){location.hash=page;}else{state.page=page;render();window.scrollTo(0,0);}}
window.addEventListener('hashchange',()=>{state.page=pages[location.hash.slice(1)]?location.hash.slice(1):'dashboard';state.mobileOpen=false;closeModal();render();window.scrollTo(0,0);});
function navItem(page,label,name,count=''){return `<button class="nav-item ${state.page===page?'active':''}" data-page="${page}" ${state.page===page?'aria-current="page"':''}>${icon(name)}<span>${label}</span>${count?`<span class="nav-count">${count}</span>`:''}</button>`;}
function render(){
  document.title=`${pages[state.page]} — KindTable`;
  document.getElementById('app').innerHTML=`<a class="skip-link" href="#main-content" data-action="skip-content">Skip to content</a><div class="app-shell"><button class="mobile-scrim ${state.mobileOpen?'open':''}" data-action="toggle-menu" tabindex="-1" aria-label="Close navigation"></button><aside id="workspace-navigation" class="sidebar ${state.mobileOpen?'open':''}" aria-label="Main navigation"><button class="mobile-nav-close icon-button" data-action="toggle-menu" aria-label="Close navigation">${icon('close')}</button>
    <a class="brand" href="#dashboard" aria-label="KindTable home"><span class="brand-mark">${icon('bowl')}</span>KindTable<span class="brand-dot">.</span></a><p class="tagline">GOOD FOOD. SHARED.</p>
    <p class="nav-label">WORKSPACE</p><nav class="nav">${navItem('dashboard','Overview','grid')}${navItem('donations','Food donations','heart',allFoods().length)}${navItem('distribution','Food distribution','box')}${navItem('volunteers','Volunteers','users')}${navItem('impact','My impact','chart')}</nav>
    <div class="sidebar-bottom"><div class="side-community">${icon('leaf','leaf-icon')}<p class="side-community-title">Good food.<br>Even better together.</p><p>A small act of kindness can<br>make a world of difference.</p><button data-action="donate">Donate food ${icon('arrow')}</button></div><button class="support-link" data-action="help">${icon('help')} Help & support</button><button class="sidebar-profile" data-page="account"><img class="avatar" src="${images.avatar}" alt=""><span class="profile-text"><strong>${esc(data.profile.name)}</strong><small>Community member</small></span>${icon('chevron')}</button></div>
  </aside><div class="main-shell"><header class="topbar"><button class="icon-button menu-toggle" data-action="toggle-menu" aria-label="Open navigation" aria-controls="workspace-navigation" aria-expanded="${state.mobileOpen}">${icon('menu')}</button><div class="breadcrumb"><span>Workspace</span>${icon('chevron')}<strong>${pages[state.page]}</strong></div><div class="top-tools"><form class="search-box" id="global-search" role="search">${icon('search')}<input aria-label="Search food donations" name="search" placeholder="Search anything..." autocomplete="off"><span class="key-hint">⌘ K</span></form><button class="icon-button" data-action="notifications" aria-label="Notifications${data.readNotifications?'':', unread'}">${icon('bell')}${data.readNotifications?'':'<span class="notification-dot"></span>'}</button><button class="top-avatar" data-page="account" aria-label="My account"><img src="${images.avatar}" alt="Your profile"></button></div></header><main id="main-content" class="content" tabindex="-1">${demoNotice()}${renderPage()}${footer()}</main></div></div>`;
  bindForms();
  syncNavigation();
}
function footer(){return `<footer class="footer"><span>© ${new Date().getFullYear()} KindTable. A little kindness goes a long way.</span><span><button data-action="privacy">Privacy policy</button><button data-action="terms">Terms of service</button><span>Made for our community ${icon('heart').replace('<svg ','<svg style="width:10px;height:10px;margin-left:3px" ')}</span></span></footer>`;}
function pageIntro(title,description,action=''){return `<div class="page-intro"><div><h1>${title}</h1><p>${description}</p></div>${action}</div>`;}
function renderPage(){switch(state.page){case 'donations':return donationsPage();case 'distribution':return distributionPage();case 'volunteers':return volunteersPage();case 'impact':return impactPage();case 'account':return accountPage();default:return dashboard();}}
function statCard(name,value,label,change){return `<div class="stat-card"><div class="stat-top"><span class="stat-icon">${icon(name)}</span>${change?`<span class="stat-change">${icon('trend')}${change} this month</span>`:''}</div><strong class="stat-number">${value}</strong><span class="stat-label">${label}</span></div>`;}
function communityStats(){return `<div class="stats-grid" aria-label="Community impact">${statCard('heart','12,480 <span style="font-size:12px;font-weight:500;color:#526474;letter-spacing:0">kg</span>','Food donated','12.8%')}${statCard('box','8,642','Meals shared','8.2%')}${statCard('users','1,250','People supported','18.5%')}${statCard('leaf','326','Active volunteers','6.4%')}</div>`;}
function dashboard(){return `${pageIntro(`Good morning, ${esc(firstName())} <span class="greeting-dot"></span>`,`A little kindness can make a big difference. Let’s make some today.`,`<div class="date-chip">${icon('calendar')}${new Date().toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric'})}</div>`)}
  <section class="hero"><div class="hero-copy"><div class="eyebrow">${icon('leaf')} NOURISHING OUR COMMUNITY</div><h2>A little kindness.<br><span>A fuller plate.</span></h2><p>Connect surplus food with the people who need it.<br>Together, we can make good food go further.</p><div class="hero-actions"><button class="btn btn-lime" data-action="donate">${icon('plus')} Donate food</button><button class="btn btn-outline-light" data-page="distribution">Find food ${icon('arrow')}</button></div></div><div class="hero-art"><img src="${images.hero}" alt="An abundant display of fresh vegetables at a community market"><div class="hero-badge"><span class="hero-badge-icon">${icon('heart')}</span><span><strong>Every meal makes a difference</strong><small>Good food. Less waste. More smiles.</small></span></div></div></section>
  ${communityStats()}<div class="dashboard-columns"><section><div class="section-title"><h2>Fresh food. Ready to share.</h2><button class="text-link" data-page="donations">View all donations ${icon('arrow')}</button></div><p class="section-subtitle">Good food from generous neighbors, just around the corner.</p>${filterBar()}<div class="food-grid" id="food-results">${foodResults(true)}</div><div class="community-members"><div class="member-avatars"><img src="${photo('photo-1500648767791-00dcc994a43e',80)}" alt=""><img src="${photo('photo-1494790108377-be9c29b29330',80)}" alt=""><img src="${photo('photo-1506794778202-cad84cf45f1d',80)}" alt=""><img src="${photo('photo-1580489944761-15a19d654956',80)}" alt=""></div><p><strong>A growing circle of kindness.</strong><br>Join 1,250+ neighbors making a difference.</p></div></section><aside class="dashboard-aside"><div class="section-title"><h2>Be someone’s helping hand.</h2></div><div class="volunteer-callout"><img src="${images.volunteer}" alt="Volunteers preparing food donations" loading="lazy"><div class="volunteer-callout-copy"><div class="eyebrow">A LITTLE TIME. A LOT OF GOOD.</div><h3>Big hearts.<br>Stronger communities.</h3><p>Give your time. Share a smile.<br>Make a real difference.</p><button class="btn btn-lime" data-page="volunteers">Become a volunteer ${icon('arrow')}</button></div></div><div class="upcoming"><div class="section-title"><h2>Coming up in your community</h2><button class="text-link" data-page="volunteers" aria-label="View all community events">${icon('arrow')}</button></div>${opportunities.slice(0,2).map(eventRow).join('')}</div></aside></div>
  ${data.requests.length||data.donations.length?`<section class="dashboard-activity"><div class="section-title"><h2>Your recent activity</h2><button class="text-link" data-page="impact">View your impact ${icon('arrow')}</button></div><div class="activity-list">${data.requests.slice(-2).reverse().map(requestCard).join('')}${data.donations.slice(0,1).map(d=>`<div class="request-item"><h3>${esc(d.name)}</h3><p>Your donation · ${esc(d.quantity)} ${esc(d.unit)}</p><span class="status-pill">${donationStatus(d)}</span></div>`).join('')}</div></section>`:''}
  <div class="impact-strip"><div class="impact-strip-left"><span class="impact-strip-icon">${icon('leaf')}</span><div><strong>Small acts. Lasting impact. You’re part of something good.</strong><p>Every donation, every meal, every helping hand matters.</p></div></div><button class="text-link" data-page="impact">See our impact ${icon('arrow')}</button></div>`;}
function filterBar(){return `<div class="filter-bar"><div class="filter-tabs" role="group" aria-label="Food categories">${['All food','Vegetables','Fruits','Bakery','Prepared meals'].map(c=>`<button class="filter-tab ${state.category===c?'active':''}" data-category="${c}" aria-pressed="${state.category===c}">${c}</button>`).join('')}</div><button class="filter-button" data-action="filters">${icon('filter')} Filters${state.onlySaved?' · 1':''}</button></div>`;}
function filteredFoods() {
  return allFoods().filter(food =>
    (state.category === 'All food' || food.category === state.category) &&
    (!state.onlySaved || data.saved.includes(food.id)) &&
    `${food.name} ${food.category} ${food.source} ${food.location}`.toLowerCase().includes(state.query.toLowerCase())
  ).sort((a,b) => {
    if (state.sort === 'source') return a.source.localeCompare(b.source);
    if (state.sort === 'nearest') {
      const aDistance = knownDistance(a), bDistance = knownDistance(b);
      if (aDistance !== bDistance) {
        if (aDistance === null) return 1;
        if (bDistance === null) return -1;
        return aDistance - bDistance;
      }
    }
    return a.expires.localeCompare(b.expires);
  });
}
function foodResults(dashboardView=false){let list=filteredFoods();if(dashboardView)list=list.slice(0,3);return list.length?list.map(foodCard).join(''):`<div class="empty-state">${icon('search')}<h3>No food found just yet</h3><p>Try another category or clear your filters to see more donations.</p><button class="btn btn-white" data-action="reset-filters">Clear filters</button></div>`;}
function foodCard(food) {
  const saved = data.saved.includes(food.id);
  const distance = knownDistance(food);
  return `<article class="food-card"><div class="food-image"><img src="${esc(food.image)}" alt="${esc(food.name)}" loading="lazy"><span class="food-type">${esc(food.category)}</span><button class="save-button ${saved?'saved':''}" data-save="${esc(food.id)}" aria-label="${saved?'Unsave':'Save'} ${esc(food.name)}" aria-pressed="${saved}">${icon('bookmark')}</button></div><div class="food-body"><div class="food-source">${icon('leaf')}${esc(food.source)}${food.sample?' · Sample':''}</div><h3>${esc(food.name)}</h3><div class="food-meta">${icon('box')}${esc(food.quantity)} ${esc(food.unit)} available</div><div class="food-meta food-location">${icon('location')}<span>${esc(food.location)}</span></div><div class="food-meta">${icon('calendar')}${niceDate(food.expires)} · ${distance===null?'Distance unknown':`${distance} km away`}</div><div class="food-footer"><span class="availability">● ${food.sample?'Sample donation':'Available for pickup'}</span><button data-food="${esc(food.id)}">View details ${icon('arrow')}</button></div></div></article>`;
}
function eventRow(event){return `<button class="event-row" data-event="${event.id}"><span class="event-date"><small>${niceDate(event.date,{month:'short'})}</small><strong>${niceDate(event.date,{day:'numeric'})}</strong></span><span class="event-detail"><strong>${event.title}</strong><small>${event.location.replace('Brooklyn ','').replace('Greenpoint ','')} · ${event.time.split(' – ')[0]}</small></span>${icon('chevron')}</button>`;}
function donationsPage() {
  return `${pageIntro('Good food deserves to be shared.','Find fresh food nearby, or turn your surplus into someone’s next meal.',`<button class="btn btn-primary" data-action="donate">${icon('plus')} Donate food</button>`)}
  <div class="listing-toolbar">${filterBar()}<div class="search-box">${icon('search')}<input id="food-search" aria-label="Filter food donations" placeholder="Search food or location..." value="${esc(state.query)}"></div></div>
  <h2 class="sr-only">Available food donations</h2><p class="section-subtitle" id="result-count">${filteredFoods().length} donations in this preview${state.onlySaved?' · Saved donations':''}</p>
  <div class="food-grid page-food-grid" id="food-results">${foodResults()}</div>`;
}
function distributionForm(food){return `<form id="distribution-form" data-food-id="${food?.id||''}"><div class="form-grid"><div class="form-field"><label for="request-name">Full name</label><input id="request-name" name="name" required maxlength="80" autocomplete="name" value="${esc(data.profile.name)}"></div><div class="form-field"><label for="request-email">Email address</label><input id="request-email" name="email" type="email" required autocomplete="email" value="${esc(data.profile.email)}"></div><div class="form-field"><label for="request-household">${food?`Quantity (${esc(food.unit)})`:'Household size'}</label><input id="request-household" name="quantity" type="number" min="1" max="${food?food.quantity:30}" value="1" required></div><div class="form-field"><label for="request-date">Preferred pickup date</label><input id="request-date" name="date" type="date" min="${dateAfter(0)}" ${food?`max="${food.expires}"`:''} value="${dateAfter(0)}" required></div>${food?'':`<div class="form-field full"><label for="request-location">Pickup location</label><select id="request-location" name="location" required><option value="">Choose a community hub</option><option>Greenpoint Community Center</option><option>Bed-Stuy Community Kitchen</option><option>Brooklyn Neighborhood Hub</option></select></div>`}<div class="form-field full"><label for="request-notes">Dietary needs or a note <span style="font-weight:400;color:var(--muted)">(optional)</span></label><textarea id="request-notes" name="notes" maxlength="600" placeholder="Let us know about allergies or anything we can help with."></textarea></div></div><p class="form-note">${food?`Pickup: ${esc(food.pickup)} at ${esc(food.location)}. `:''}This preview only saves your request on this device. Nothing is sent and no food is reserved. For a real listing, contact the donor directly and wait for confirmation before travelling.</p><div class="form-actions"><button class="btn btn-primary" type="submit">Save request (not sent) ${icon('arrow')}</button></div></form>`;}
function distributionPage(){return `${pageIntro('A place at the table for everyone.','Fresh, nourishing food for you and your family. Always shared with care.')}<section class="distribution-hero"><div><h2>A little support goes a long way.</h2><p>Everyone deserves good food. Request a food box from your local community hub, or browse individual donations and choose what works for you.</p></div>${icon('bowl','big-icon')}</section><div class="two-columns"><section class="page-panel"><h2 class="panel-heading">Request a food box</h2><p class="panel-description">Tell us a little about what you need. We’re here to help.</p>${distributionForm()}</section><div><section class="page-panel"><h2 class="panel-heading">Good food, in three simple steps.</h2><div class="steps"><div class="step"><span class="step-number">1</span><div><h3>Tell us what you need</h3><p>Choose a pickup location, date, and household size.</p></div></div><div class="step"><span class="step-number">2</span><div><h3>Save your request</h3><p>Your request is saved locally, without notifying a provider. Use “Contact & request help” to see coordination details.</p></div></div><div class="step"><span class="step-number">3</span><div><h3>Confirm before collecting</h3><p>Sample hubs have no live provider. For real listings, confirm availability, address, and pickup time directly with the donor before travelling.</p></div></div></div><button class="btn btn-white" data-page="donations">Browse available food ${icon('arrow')}</button></section><section class="page-panel" style="margin-top:22px"><h2 class="panel-heading">Your food requests</h2>${data.requests.length?data.requests.slice().reverse().map(requestCard).join(''):`<p class="panel-description" style="margin-bottom:0">Your requests will appear here. Your next good meal is a few steps away.</p>`}</section></div></div>`;}
function requestCard(request) {
  const provider = requestProvider(request);
  const withdrawn = provider?.status === 'withdrawn';
  const title = request.status === 'Pending' ? 'Pending — collection unconfirmed' : request.status === 'Unavailable' ? 'Unavailable — donation withdrawn' : request.status;
  return `<div class="request-item"><h3>${esc(request.foodName||'Community food box')}</h3><p>${esc(request.quantity)} ${esc(request.unit||'household members')} · Requested for ${niceDate(request.date)}<br>${esc(provider?.location||request.location)}</p><span class="status-pill ${request.status==='Pending'?'status-pending':''}">${esc(title)}</span><p class="request-reference">Ref. ${esc(request.reference)}</p>
  ${withdrawn?`<p class="important-note">The donor withdrew this listing: ${esc(provider.withdrawalReason||'Food is no longer available')}. Do not travel to collect it.</p>`:request.listingUpdated?`<p class="important-note">The donor updated this listing after your request. Review the current pickup details and allergens with them before collecting.</p>`:''}
  ${request.status==='Pending'?`<p>${request.sample?'Practice request only. No provider was notified and no food is reserved.':'Contact the donor to confirm availability, pickup time, and dietary needs before travelling. This app does not send requests.'}</p>`:''}
  <div class="request-actions"><button class="text-link" data-request-help="${esc(request.id)}">Contact & request help ${icon('arrow')}</button>${request.status==='Pending'?`<button class="text-link" data-cancel-request="${esc(request.id)}">Cancel request</button>`:''}</div></div>`;
}
function volunteersPage(){return `${pageIntro('Your time. A world of difference.','Find your people, share your skills, and help good food reach more tables.')}<h2 class="sr-only">Volunteer opportunities</h2><div class="volunteer-grid">${opportunities.map(event=>`<article class="volunteer-card"><img src="${event.image}" alt="${event.title}" loading="lazy"><div class="volunteer-card-body"><span class="volunteer-tag">${event.tag}</span><h3>${event.title}</h3><p>${event.description}</p><div class="food-meta">${icon('calendar')}${niceDate(event.date)} · ${event.time}</div><div class="food-meta">${icon('location')}${event.location}</div><div class="food-meta">${icon('users')}${data.joined.includes(event.id)?'Practice signup saved':`${event.spots} volunteer spots available`}</div><button class="btn ${data.joined.includes(event.id)?'btn-white':'btn-primary'}" data-event="${event.id}">${data.joined.includes(event.id)?`${icon('check')} View your registration`:`Lend a hand ${icon('arrow')}`}</button></div></article>`).join('')}</div><div class="volunteer-banner">${icon('heart')}<div><h3>Come as you are. Make a difference.</h3><p>No experience needed. Just a kind heart and a little time. We’ll provide guidance, supplies, and a warm welcome.</p></div></div>${data.joined.length?`<section class="page-panel" style="margin-top:25px"><h2 class="panel-heading">Your upcoming volunteer days</h2>${opportunities.filter(e=>data.joined.includes(e.id)).map(eventRow).join('')}</section>`:''}`;}
function impactPage() {
  const activeRequests=data.requests.filter(request=>request.status!=='Cancelled');
  return `${pageIntro('Your kindness, in action.','Manage your donations, food requests, and volunteer activity in this browser.')}
  <div class="stats-grid">${statCard('heart',String(data.donations.length),'Your food donations','')}${statCard('box',String(activeRequests.length),'Your food requests','')}${statCard('users',String(data.joined.length),'Volunteer commitments','')}${statCard('bookmark',String(data.saved.length),'Saved food donations','')}</div>
  <div class="impact-large"><div class="impact-message">${icon('leaf')}<h2>Good things grow<br>when we share.</h2><p>Every meal and every helping hand matters. The community impact figures in this preview are examples; your saved activity appears here.</p><button class="btn btn-lime" data-action="donate">Share a little kindness ${icon('arrow')}</button></div>
  <section class="page-panel"><h2 class="panel-heading">Your donations & activity</h2>
  ${!data.requests.length&&!data.donations.length&&!data.joined.length?`<div class="empty-state">${icon('heart')}<h3>Your story starts here.</h3><p>Donate food, request a meal, or explore volunteering.<br>Your activity will appear right here.</p><button class="btn btn-white" data-page="volunteers">Find a way to help ${icon('arrow')}</button></div>`:`${data.donations.map(manageDonationCard).join('')}${data.requests.slice().reverse().map(requestCard).join('')}${opportunities.filter(event=>data.joined.includes(event.id)).map(eventRow).join('')}`}</section></div>`;
}
function accountPage(){return `${pageIntro('A little about you.','Your community starts with you. Keep your profile and preferences up to date.')}<div class="account-layout"><section class="page-panel profile-card"><img class="avatar" src="${images.avatar}" alt="Your profile"><h2>${esc(data.profile.name)}</h2><p>${esc(data.profile.email)}</p><p>${icon('location')} ${esc(data.profile.location)}</p><div class="profile-stat"><span>Community member</span>${icon('verified')}</div><div class="profile-stat"><span>Food donations</span><strong>${data.donations.length}</strong></div><div class="profile-stat"><span>Volunteer events</span><strong>${data.joined.length}</strong></div></section><section class="page-panel"><h2 class="panel-heading">Personal information</h2><p class="panel-description">Your profile and activity are saved in this browser.</p><form id="account-form"><div class="form-grid"><div class="form-field"><label for="profile-name">Full name</label><input id="profile-name" name="name" value="${esc(data.profile.name)}" required maxlength="80" autocomplete="name"></div><div class="form-field"><label for="profile-email">Email address</label><input id="profile-email" name="email" type="email" value="${esc(data.profile.email)}" required autocomplete="email"></div><div class="form-field"><label for="profile-phone">Phone number <span style="font-weight:400;color:var(--muted)">(optional)</span></label><input id="profile-phone" name="phone" type="tel" value="${esc(data.profile.phone)}" maxlength="30" autocomplete="tel" placeholder="Add your phone number"></div><div class="form-field"><label for="profile-location">Neighborhood</label><input id="profile-location" name="location" value="${esc(data.profile.location)}" required maxlength="100" autocomplete="address-level2"></div><div class="form-field full"><label for="profile-bio">About you <span style="font-weight:400;color:var(--muted)">(optional)</span></label><textarea id="profile-bio" name="bio" maxlength="500" placeholder="Tell your community a little about yourself.">${esc(data.profile.bio)}</textarea></div></div><div class="notification-options"><h3 class="panel-heading" style="font-size:15px">Your preferences</h3><label class="toggle-row"><span>Food donation updates<small>Keep me posted about fresh food in my community.</small></span><span class="switch"><input type="checkbox" name="foodUpdates" ${data.profile.foodUpdates?'checked':''}><span></span></span></label><label class="toggle-row"><span>Volunteer opportunities<small>Show me ways to lend a helping hand.</small></span><span class="switch"><input type="checkbox" name="volunteerUpdates" ${data.profile.volunteerUpdates?'checked':''}><span></span></span></label></div><div class="form-actions"><button class="btn btn-primary" type="submit">Save changes ${icon('check')}</button></div></form></section></div>`;}
function updateFoodResults(){const el=document.getElementById('food-results');if(el)el.innerHTML=foodResults(state.page==='dashboard');document.querySelectorAll('[data-category]').forEach(el=>{el.classList.toggle('active',el.dataset.category===state.category);el.setAttribute('aria-pressed',String(el.dataset.category===state.category));});const count=document.getElementById('result-count');if(count)count.textContent=`${filteredFoods().length} donations in your community${state.onlySaved?' · Saved donations':''}`;const filters=document.querySelector('[data-action="filters"]');if(filters)filters.innerHTML=`${icon('filter')} Filters${state.onlySaved?' · 1':''}`;}
function openModal(html) {
  if (state.mobileOpen) setMobileMenu(false);
  if (!document.querySelector('.modal')) returnFocus = document.activeElement;
  document.getElementById('modal-root').innerHTML = `<div class="modal-backdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button class="modal-close" data-action="close-modal" aria-label="Close dialog">${icon('close')}</button>${html}</section></div>`;
  document.getElementById('app').inert = true;
  document.body.classList.add('modal-open');
  bindForms();
  document.querySelector('.modal-close')?.focus();
}
function closeModal() {
  if (!document.querySelector('.modal')) return;
  document.getElementById('app').inert = false;
  document.getElementById('modal-root').innerHTML = '';
  document.body.classList.remove('modal-open');
  if (returnFocus?.isConnected && !returnFocus.closest('[inert]')) returnFocus.focus();
  else document.getElementById('main-content')?.focus();
  returnFocus = null;
}
function donateModal(id = '') {
  const food = data.donations.find(item => item.id === id);
  if (id && !food) return;
  const value = (key, fallback='') => esc(food?.[key] ?? fallback);
  openModal(`<h2 id="modal-title">${food?'Edit your food donation':'A little extra. A lot of good.'}</h2><p>${food?'Keep availability, allergen details, and pickup information accurate. Existing requests will show that the listing has changed.':'Share fresh, safe food with your neighbors. Listings are stored in this browser preview.'}</p>
  <form id="donation-form" data-donation-id="${value('id')}"><div class="form-grid">
  <div class="form-field full"><label for="donation-name">What would you like to share?</label><input id="donation-name" name="name" required maxlength="80" value="${value('name')}" placeholder="e.g. Fresh vegetables from our garden"></div>
  <div class="form-field"><label for="donation-category">Food category</label><select id="donation-category" name="category" required><option value="">Choose a category</option>${['Vegetables','Fruits','Bakery','Prepared meals'].map(c=>`<option ${food?.category===c?'selected':''}>${c}</option>`).join('')}</select></div>
  <div class="form-field"><label for="donation-source">Your name or organization</label><input id="donation-source" name="source" value="${value('source',data.profile.name)}" required maxlength="80"></div>
  <div class="form-field"><label for="donation-quantity">Quantity available</label><input id="donation-quantity" name="quantity" type="number" min="1" max="10000" value="${value('quantity')}" required placeholder="e.g. 10"></div>
  <div class="form-field"><label for="donation-unit">Unit</label><select id="donation-unit" name="unit">${[['kg','Kilograms (kg)'],['packs','Packs'],['meals','Meals']].map(([unit,label])=>`<option value="${unit}" ${food?.unit===unit?'selected':''}>${label}</option>`).join('')}</select></div>
  <div class="form-field full"><label for="donation-location">Pickup address or community hub</label><input id="donation-location" name="location" required maxlength="160" value="${value('location')}" placeholder="Where can your neighbors collect the food?"></div>
  <div class="form-field"><label for="donation-date">Available until</label><input id="donation-date" name="expires" type="date" min="${dateAfter(0)}" max="${dateAfter(30)}" value="${value('expires')}" required></div>
  <div class="form-field"><label for="donation-pickup">Pickup hours</label><input id="donation-pickup" name="pickup" required maxlength="60" value="${value('pickup')}" placeholder="e.g. 10 AM – 4 PM"></div>
  <div class="form-field"><label for="donation-email">Donor contact email</label><input id="donation-email" name="contactEmail" type="email" value="${value('contactEmail',data.profile.email===defaults.profile.email?'':data.profile.email)}" required maxlength="160" autocomplete="email" aria-describedby="contact-disclosure"></div>
  <div class="form-field"><label for="donation-phone">Contact phone (optional)</label><input id="donation-phone" name="contactPhone" type="tel" value="${value('contactPhone')}" maxlength="30" autocomplete="tel"></div>
  <p class="form-note full" id="contact-disclosure">These contact details appear with your listing so recipients can arrange collection. Use an address you are comfortable sharing.</p>
  <div class="form-field full"><label for="donation-description">Food details & allergens</label><textarea id="donation-description" name="description" required maxlength="1000" placeholder="Tell us about the food, how it’s stored, and any allergens.">${value('description')}</textarea></div></div>
  <p class="form-note">Only share fresh, safely stored food within its use-by date. ${food?.status==='withdrawn'?'This listing is withdrawn. Saving changes will not make it available again.':'You can edit or withdraw this listing from My impact.'}</p>
  <div class="form-actions"><button type="button" class="btn btn-white" data-action="close-modal">Cancel</button><button type="submit" class="btn btn-primary">${food?'Save listing changes':'Save donation'} ${icon('heart')}</button></div></form>`);
}
function foodModal(id) {
  const food = allFoods().find(item=>item.id===id);
  if (!food) return;
  const owned = data.donations.some(item=>item.id===id);
  openModal(`<h2 id="modal-title">Good food, shared with care.</h2><div class="modal-food-preview"><img src="${esc(food.image)}" alt="${esc(food.name)}"><div><h3>${esc(food.name)}</h3><p>${esc(food.source)} · ${esc(food.quantity)} ${esc(food.unit)} available<br>${esc(food.location)}</p></div></div><p>${esc(food.description)}</p><p class="food-meta">${icon('calendar')}Available until ${niceDate(food.expires)} · ${esc(food.pickup)}</p>
  ${owned?`<div class="owner-actions"><button class="btn btn-white" data-edit-donation="${esc(id)}">Edit listing</button><button class="btn btn-white" data-withdraw-donation="${esc(id)}">Withdraw donation</button></div>`:''}
  ${coordinationPanel(food)}
  ${food.sample||validEmail(food.contactEmail)?`<h3 class="panel-heading" style="font-size:16px;margin-top:23px">${food.sample?'Practice a food request':'Request this donation'}</h3>${distributionForm(food)}`:`<p class="important-note">Requests are paused until the owner adds a contact email. The owner can edit this listing in My impact.</p>`}`);
}
function volunteerModal(id){const event=opportunities.find(e=>e.id===id);if(!event)return;const joined=data.joined.includes(id);const registration=data.registrations.find(r=>r.eventId===id);openModal(`<h2 id="modal-title">${joined?'You’re part of the good.':'A little of your time. A lot of good.'}</h2><div class="modal-food-preview"><img src="${event.image}" alt="${event.title}"><div><h3>${event.title}</h3><p>${niceDate(event.date)} · ${event.time}<br>${event.location}</p></div></div><p>${event.description}</p>${joined?`<div class="request-item"><span class="status-pill">${icon('check')} Practice registration saved</span>${registration?`<p><strong>${esc(registration.name)}</strong><br>${esc(registration.email)}</p>`:''}<p>This is a sample event. Your details are saved on this device; no organizer has been notified and this is not a confirmed registration. Please do not travel to the sample location.</p></div><div class="form-actions"><button class="btn btn-white" data-leave-event="${id}">Cancel registration</button><button class="btn btn-primary" data-action="close-modal">Done ${icon('heart')}</button></div>`:`<form id="volunteer-form" data-event-id="${id}"><div class="form-grid"><div class="form-field full"><label for="volunteer-name">Your name</label><input id="volunteer-name" name="name" value="${esc(data.profile.name)}" required maxlength="80" autocomplete="name"></div><div class="form-field full"><label for="volunteer-email">Email address</label><input id="volunteer-email" name="email" type="email" value="${esc(data.profile.email)}" required autocomplete="email"></div></div><p class="form-note">No experience needed. You’ll get a warm welcome and a short orientation. This is a sample event. Your practice registration stays on this device and is not sent to an organizer.</p><div class="form-actions"><button class="btn btn-white" type="button" data-action="close-modal">Maybe later</button><button class="btn btn-primary" type="submit">Count me in ${icon('heart')}</button></div></form>`}`);}
function filtersModal() {
  openModal(`<h2 id="modal-title">Find your kind of good.</h2><p>Choose what you’d like to see in this preview.</p><form id="filters-form"><div class="form-field"><label for="food-sort">Sort donations</label><select id="food-sort" name="sort"><option value="soonest" ${state.sort==='soonest'?'selected':''}>Pickup deadline: soonest first</option><option value="source" ${state.sort==='source'?'selected':''}>Donor name: A–Z</option></select></div><p class="form-note">We have not measured distances from your location. Check the pickup address before planning a journey.</p><div class="filter-options"><label><input type="checkbox" name="saved" ${state.onlySaved?'checked':''}> Show only my saved donations</label></div><div class="form-actions"><button class="btn btn-white" type="button" data-action="reset-filters">Reset filters</button><button class="btn btn-primary" type="submit">Show donations ${icon('arrow')}</button></div></form>`);
}
function notificationsModal(){data.readNotifications=true;persist();document.querySelector('.notification-dot')?.remove();document.querySelector('[data-action="notifications"]')?.setAttribute('aria-label','Notifications');const entries=[];if(data.profile.foodUpdates)entries.push(['heart','Fresh food, close to home','Your neighbors are sharing vegetables, bread, and seasonal fruit. Browse the latest food donations.','donations']);if(data.profile.volunteerUpdates)entries.push(['users','A little help makes a big difference',`${opportunities[0].title} is coming up on ${niceDate(opportunities[0].date)}. There’s a spot for you.`,'volunteers']);openModal(`<h2 id="modal-title">A little good news.</h2><p>The latest from your KindTable community.</p>${entries.length?entries.map(([i,title,body,page])=>`<div class="notification-item">${icon(i)}<div><strong>${title}</strong><p>${body}</p><button class="text-link" data-page="${page}" data-dismiss-modal>Take a look ${icon('arrow')}</button></div></div>`).join(''):`<div class="empty-state">${icon('bell')}<h3>You’re all caught up.</h3><p>You can turn on updates in your account preferences.</p></div>`}`);}
function infoModal(type) {
  const content={
    help:['A helping hand, when you need it.',`<p class="panel-description">This is a browser-only community preview. It does not publish donations, notify providers, arrange collection, or register you with a real volunteer organizer.</p>
    <div class="steps"><div class="step">${icon('heart')}<div><h3>Manage your donations</h3><p>Use My impact to edit food details, allergens, quantity, pickup arrangements, or donor contact details. Withdraw a listing immediately if it is unavailable or unsafe.</p></div></div>
    <div class="step">${icon('box')}<div><h3>Get help with a food request</h3><p>Open Food distribution and choose “Contact & request help” on a saved request. For your own listings, “Email donor” opens a draft in your email app. You choose whether to send it. Collection remains unconfirmed until you hear directly from the provider.</p></div></div>
    <div class="step">${icon('users')}<div><h3>Sample hubs and volunteer events</h3><p>These are illustrative. No live provider or organizer is connected. Do not travel to a sample address or rely on a practice request for food.</p></div></div></div>
    <h3 class="panel-heading">Need real food assistance?</h3><p class="panel-description">This preview has no staffed help desk. In the US, 211 can help you find established local food programs.</p>${supportLinks()}<div class="form-actions"><button class="btn btn-primary" data-page="distribution">View my requests ${icon('arrow')}</button></div>`],
    privacy:['Your information, handled with care.',`<p class="panel-description">KindTable stores your profile, donor contact details, preferences, donations, requests, bookmarks, and practice volunteer registrations in this browser’s local storage. These records are not sent to a server or shared with other people.</p><p class="panel-description">Donor contact details are visible alongside your saved listings on this device. Email and phone links open your own apps. Review any draft before sending it. Images are served by Unsplash and fonts by Google Fonts; these services receive standard web requests.</p><p class="panel-description">You can remove saved KindTable data through your browser’s site data settings.</p>`],
    terms:['A little care keeps everyone safe.',`<p class="panel-description">Share only fresh, safely stored food. Describe allergens and storage needs. Edit or withdraw listings when details or availability change. Coordinate directly with a real provider before travelling.</p><p class="panel-description">Sample food availability, community statistics, hubs, and volunteer events are illustrative. Requests and registrations are saved on this device and are not bookings or messages to organizations.</p>`]
  };
  openModal(`<h2 id="modal-title">${content[type][0]}</h2>${content[type][1]}`);
}
function bindForms() {
  const globalSearch=document.getElementById('global-search');
  if(globalSearch) globalSearch.onsubmit=e=>{e.preventDefault();state.query=new FormData(globalSearch).get('search').trim();state.category='All food';state.onlySaved=false;closeModal();if(state.page!=='donations')location.hash='donations';else render();};
  const foodSearch=document.getElementById('food-search');
  if(foodSearch) foodSearch.oninput=e=>{state.query=e.target.value;updateFoodResults();};
  const donation=document.getElementById('donation-form');
  if(donation) donation.onsubmit=e=>{e.preventDefault();saveDonation(donation);};
  const withdrawal=document.getElementById('withdrawal-form');
  if(withdrawal) withdrawal.onsubmit=e=>{
    e.preventDefault();
    const food=data.donations.find(item=>item.id===withdrawal.dataset.donationId);
    if(!food)return;
    food.status='withdrawn';
    food.withdrawalReason=new FormData(withdrawal).get('reason');
    data.requests.filter(request=>request.foodId===food.id&&request.status==='Pending').forEach(request=>{request.status='Unavailable';});
    persist();closeModal();render();notify('Donation withdrawn. Existing pending requests are marked unavailable.');
  };
  const distribution=document.getElementById('distribution-form');
  if(distribution) distribution.onsubmit=e=>{
    e.preventDefault();
    const values=Object.fromEntries(new FormData(distribution));
    const food=allFoods().find(item=>item.id===distribution.dataset.foodId);
    if(distribution.dataset.foodId&&!food){notify('This donation is no longer available. Please choose another listing.');closeModal();render();return;}
    if(food&&!food.sample&&!validEmail(food.contactEmail)){notify('The owner must add contact details before accepting requests.');return;}
    if(food&&(Number(values.quantity)>food.quantity||values.date>food.expires)){notify('Please select a quantity and pickup date within the current availability.');return;}
    const id=Date.now();
    data.requests.push({...values,id:String(id),foodId:food?.id||'',foodName:food?.name||'Community food box',location:food?.location||values.location,providerName:food?.source||'Sample community hub',contactEmail:food?.contactEmail||'',contactPhone:food?.contactPhone||'',sample:!food||Boolean(food.sample),unit:food?.unit||'household members',quantity:Number(values.quantity),status:'Pending',reference:`KT-${String(id).slice(-6)}`});
    persist();closeModal();render();notify('Request saved on this device, not sent. Collection is unconfirmed.');
  };
  const volunteer=document.getElementById('volunteer-form');
  if(volunteer) volunteer.onsubmit=e=>{e.preventDefault();const id=volunteer.dataset.eventId;const values=Object.fromEntries(new FormData(volunteer));if(!data.joined.includes(id)){data.joined.push(id);data.registrations.push({eventId:id,name:values.name.trim(),email:values.email.trim(),registeredAt:new Date().toISOString()});}persist();closeModal();render();notify('Practice registration saved on this device. No organizer has been notified.');};
  const account=document.getElementById('account-form');
  if(account) account.onsubmit=e=>{e.preventDefault();const values=Object.fromEntries(new FormData(account));data.profile={...data.profile,...values,name:values.name.trim(),email:values.email.trim(),foodUpdates:values.foodUpdates==='on',volunteerUpdates:values.volunteerUpdates==='on'};persist();render();notify('Your profile and preferences are up to date.');};
  const filters=document.getElementById('filters-form');
  if(filters) filters.onsubmit=e=>{e.preventDefault();const values=Object.fromEntries(new FormData(filters));state.sort=values.sort;state.onlySaved=values.saved==='on';closeModal();updateFoodResults();};
}
document.addEventListener('click',e=>{
  if(e.target.classList.contains('modal-backdrop')){closeModal();return;}
  const el=e.target.closest('button,a[data-page],a[data-action]');if(!el)return;
  if(el.dataset.page){closeModal();navigate(el.dataset.page);return;}
  if(el.dataset.category){state.category=el.dataset.category;updateFoodResults();return;}
  if(el.dataset.save){const id=el.dataset.save;data.saved=data.saved.includes(id)?data.saved.filter(v=>v!==id):[...data.saved,id];persist();if(state.onlySaved)updateFoodResults();else{const saved=data.saved.includes(id);el.classList.toggle('saved',saved);el.setAttribute('aria-pressed',String(saved));el.setAttribute('aria-label',`${saved?'Unsave':'Save'} ${allFoods().find(f=>f.id===id)?.name||'donation'}`);}return;}
  if(el.dataset.editDonation){donateModal(el.dataset.editDonation);return;}
  if(el.dataset.withdrawDonation){withdrawDonationModal(el.dataset.withdrawDonation);return;}
  if(el.dataset.requestHelp){requestHelpModal(el.dataset.requestHelp);return;}
  if(el.dataset.food){foodModal(el.dataset.food);return;}
  if(el.dataset.event){volunteerModal(el.dataset.event);return;}
  if(el.dataset.leaveEvent){const id=el.dataset.leaveEvent;data.joined=data.joined.filter(v=>v!==id);data.registrations=data.registrations.filter(r=>r.eventId!==id);persist();closeModal();render();notify('Your registration has been cancelled. Join us another time.');return;}
  if(el.dataset.cancelRequest){const request=data.requests.find(r=>r.id===el.dataset.cancelRequest);if(!request)return;openModal(`<h2 id="modal-title">Cancel this food request?</h2><p>Your request for ${esc(request.foodName)} on ${niceDate(request.date)} will be cancelled. You’re welcome to request food again whenever you need it.</p><div class="form-actions"><button class="btn btn-white" data-action="close-modal">Keep request</button><button class="btn btn-primary" data-confirm-cancel="${esc(request.id)}">Cancel request</button></div>`);return;}
  if(el.dataset.confirmCancel){const request=data.requests.find(r=>r.id===el.dataset.confirmCancel);if(request)request.status='Cancelled';persist();closeModal();render();notify('Your food request has been cancelled.');return;}
  switch(el.dataset.action){case 'skip-content':e.preventDefault();document.getElementById('main-content')?.focus();break;case 'toggle-menu':setMobileMenu(!state.mobileOpen);break;case 'donate':donateModal();break;case 'close-modal':closeModal();break;case 'filters':filtersModal();break;case 'reset-filters':state.category='All food';state.query='';state.onlySaved=false;state.sort='soonest';closeModal();const search=document.getElementById('food-search');if(search)search.value='';updateFoodResults();break;case 'notifications':notificationsModal();break;case 'help':case 'privacy':case 'terms':infoModal(el.dataset.action);break;}
});
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();document.querySelector('#global-search input')?.focus();}if(e.key==='Escape'){closeModal();if(state.mobileOpen){setMobileMenu(false);}}if(e.key==='Tab'&&document.querySelector('.modal')){const els=[...document.querySelectorAll('.modal button,.modal input,.modal select,.modal textarea,.modal a[href]')].filter(el=>!el.disabled);const first=els[0],last=els[els.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}}});
function knownDistance(food) {
  return food.distanceVerified === true && Number.isFinite(food.distance) && food.distance >= 0 ? food.distance : null;
}
function validEmail(value) {
  return typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
function demoNotice() {
  return '<div class="preview-notice"><strong>Community preview</strong><span>Sample listings and impact figures are illustrative. Listings and requests stay on this device; nothing is sent and no food is reserved.</span><button class="text-link" data-action="help">How it works</button></div>';
}
function syncNavigation() {
  const sidebar = document.querySelector('.sidebar');
  const mobile = window.matchMedia('(max-width: 760px)').matches;
  if (!sidebar) return;
  const hidden = mobile && !state.mobileOpen;
  sidebar.inert = hidden;
  if (hidden) sidebar.setAttribute('aria-hidden','true');
  else sidebar.removeAttribute('aria-hidden');
  sidebar.classList.toggle('open',mobile && state.mobileOpen);
  document.querySelector('.mobile-scrim')?.classList.toggle('open',mobile && state.mobileOpen);
  const toggle = document.querySelector('.menu-toggle');
  toggle?.setAttribute('aria-expanded',String(mobile && state.mobileOpen));
  toggle?.setAttribute('aria-label',state.mobileOpen?'Close navigation':'Open navigation');
  const shell = document.querySelector('.main-shell');
  if (shell) shell.inert = mobile && state.mobileOpen;
}
function setMobileMenu(open) {
  state.mobileOpen = open;
  syncNavigation();
  if (open) document.querySelector('.sidebar .mobile-nav-close')?.focus();
  else document.querySelector('.menu-toggle')?.focus();
}
function requestProvider(request) {
  return data.donations.find(food=>food.id===request.foodId) ||
    baseFoods.find(food=>food.id===request.foodId) ||
    {sample:request.sample!==false,contactEmail:request.contactEmail,contactPhone:request.contactPhone,source:request.providerName||'Community hub',location:request.location};
}
function supportLinks() {
  return '<div class="contact-actions"><a class="btn btn-white" href="tel:211">Call 211 (US)</a><a class="btn btn-white" href="https://www.211.org/get-help/food-programs-food-benefits" target="_blank" rel="noopener noreferrer">Find local food support ↗</a></div><p class="form-note">211 is an independent US community resource service. Services and opening hours vary by area.</p>';
}
function coordinationPanel(provider, request = null) {
  if (provider.sample) return `<div class="coordination-panel"><p class="contact-title">Sample location — no live provider</p><p>This listing is for practice. No food is reserved, and there is no provider to confirm collection. Do not travel to this sample address.</p><p>For real food assistance in the US:</p>${supportLinks()}</div>`;
  if (!validEmail(provider.contactEmail)) return '<div class="coordination-panel"><p class="contact-title">Provider contact is missing</p><p>Collection cannot be arranged until the listing owner supplies contact details. Owners can update these in My impact. For other food support:</p>'+supportLinks()+'</div>';
  const subject = request ? `KindTable request ${request.reference}: ${request.foodName}` : `Food pickup enquiry: ${provider.name}`;
  const body = request ? `Hello ${provider.source},\n\nI would like help with request ${request.reference} for ${request.quantity} ${request.unit} of ${request.foodName} on ${niceDate(request.date)}.\nPlease confirm food availability, pickup address and time, and allergen details before I travel.\n\nThank you.` : `Hello ${provider.source},\n\nI am interested in ${provider.name}. Please confirm availability, pickup details, and allergens before I travel.\n\nThank you.`;
  const email = encodeURIComponent(provider.contactEmail).replace(/%40/g,'@');
  const phone = String(provider.contactPhone||'').replace(/[^+\d]/g,'');
  return `<div class="coordination-panel"><p class="contact-title">Coordinate directly with ${esc(provider.source||'the donor')}</p><p>Collection is unconfirmed. Open an email draft to arrange pickup or get help with your request. Review and send it yourself; KindTable does not send messages.</p><div class="contact-actions"><a class="btn btn-white" href="mailto:${email}?subject=${encodeURIComponent(subject)}&amp;body=${encodeURIComponent(body)}">${icon('mail')} Email donor</a>${phone.length>=7?`<a class="btn btn-white" href="tel:${esc(phone)}">Call donor</a>`:''}</div><p class="contact-address">${esc(provider.contactEmail)}${provider.contactPhone?` · ${esc(provider.contactPhone)}`:''}</p></div>`;
}
function requestHelpModal(id) {
  const request = data.requests.find(item=>item.id===id);
  if (!request) return;
  const provider = requestProvider(request);
  openModal(`<h2 id="modal-title">Help with your food request</h2><p>Reference ${esc(request.reference)} · ${esc(request.foodName)}<br>Requested pickup: ${niceDate(request.date)}<br>${esc(provider.location||request.location)}</p>
  ${provider.status==='withdrawn'?`<p class="important-note">This donation was withdrawn: ${esc(provider.withdrawalReason)}. Food is no longer available. Please do not travel to collect it.</p>`:''}
  ${provider.description?`<h3 class="panel-heading">Current food & allergen details</h3><p>${esc(provider.description)}</p><p class="food-meta">Current quantity: ${esc(provider.quantity)} ${esc(provider.unit)} · Pickup: ${esc(provider.pickup)} · Until ${niceDate(provider.expires)}</p>`:''}
  ${coordinationPanel(provider,request)}<h3 class="panel-heading" style="margin-top:22px">Need another source of support?</h3><p>KindTable is a browser preview with no staffed help desk. For real food assistance, use an established local provider or the independent resources below.</p>${supportLinks()}`);
}
function donationStatus(food) {
  return food.status==='withdrawn' ? 'Withdrawn' : food.expires < dateAfter(0) ? 'Expired' : 'Available';
}
function manageDonationCard(food) {
  const status = donationStatus(food);
  return `<div class="request-item"><h3>${esc(food.name)}</h3><p>${esc(food.quantity)} ${esc(food.unit)} · ${esc(food.location)}</p><span class="status-pill">${status}</span>
  ${food.status==='withdrawn'?`<p>${esc(food.withdrawalReason||'No longer available')}</p>`:''}
  <div class="owner-actions"><button class="text-link" data-edit-donation="${esc(food.id)}">Edit listing</button>${status==='Available'?`<button class="text-link" data-food="${esc(food.id)}">View details</button><button class="text-link" data-withdraw-donation="${esc(food.id)}">Withdraw donation</button>`:''}</div></div>`;
}
function withdrawDonationModal(id) {
  const food = data.donations.find(item=>item.id===id);
  if (!food || food.status==='withdrawn') return;
  openModal(`<h2 id="modal-title">Withdraw this donation?</h2><p>${esc(food.name)} will be removed from available food. Existing pending requests will be marked unavailable and retain the reason and donor contact details.</p><form id="withdrawal-form" data-donation-id="${esc(id)}"><div class="form-field"><label for="withdrawal-reason">Reason for withdrawal</label><select id="withdrawal-reason" name="reason" required><option value="Food is no longer available">No longer available</option><option value="Food safety concern — do not collect or consume">Food safety concern</option><option value="Pickup cannot be arranged">Pickup cannot be arranged</option></select></div><div class="form-actions"><button class="btn btn-white" type="button" data-action="close-modal">Keep donation</button><button class="btn btn-primary" type="submit">Withdraw donation</button></div></form>`);
}
function saveDonation(form) {
  const values = Object.fromEntries(new FormData(form));
  for (const key of ['name','source','location','description','pickup','contactEmail','contactPhone']) values[key] = String(values[key]||'').trim();
  const existing = data.donations.find(item=>item.id===form.dataset.donationId);
  if (!values.name || !values.source || !values.location || !values.description || !values.pickup || !validEmail(values.contactEmail) || !Number.isInteger(Number(values.quantity)) || Number(values.quantity)<1 || values.expires<dateAfter(0)) {
    notify('Please provide food details, a valid contact email, quantity, and future availability.');
    return;
  }
  const categoryImages = {Vegetables:images.vegetables,Fruits:images.fruits,Bakery:images.bread,'Prepared meals':images.meals};
  const donation = {...existing,...values,id:existing?.id||`donation-${Date.now()}`,quantity:Number(values.quantity),distance:null,distanceVerified:false,sample:false,status:existing?.status||'available',image:categoryImages[values.category]};
  if (existing) {
    data.donations[data.donations.findIndex(item=>item.id===existing.id)] = donation;
    data.requests.filter(request=>request.foodId===existing.id).forEach(request=>{request.listingUpdated=true;});
  } else data.donations.unshift(donation);
  persist();
  closeModal();
  state.category='All food'; state.query=''; state.onlySaved=false;
  render();
  notify(existing?'Donation updated. Related requests show that the details changed.':'Donation saved to this browser. Manage it in My impact.');
}

window.matchMedia('(max-width: 760px)').addEventListener('change', () => { if (!window.matchMedia('(max-width: 760px)').matches) state.mobileOpen=false; syncNavigation(); });

render();
