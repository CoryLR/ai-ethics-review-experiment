const modal = document.getElementById('modal');
const body = document.getElementById('modal-body');
const account = JSON.parse(localStorage.getItem('goodbasket-account') || '{}');
const storageKey = 'goodbasket-submissions';
const getEntries = () => JSON.parse(localStorage.getItem(storageKey) || '[]');
function updateAccount() {
  document.getElementById('profileName').textContent = account.name || 'Guest account';
  document.getElementById('avatar').textContent = account.name ? account.name.trim().charAt(0).toUpperCase() : 'G';
}
updateAccount();
const common = '<label>Your name<input name="name" required autocomplete="name"></label><label>Email address<input type="email" name="email" required autocomplete="email"></label>';
const views = {
  donate: {title:'Share food, share care.', intro:'Tell us a little about the food you would like to share. We welcome fresh produce, pantry staples, and other unopened food.', fields:common+'<label>What would you like to donate?<textarea name="details" required placeholder="Food type, approximate quantity, and best-by date"></textarea></label><label>Pickup area or ZIP code<input name="location" required></label>', button:'Save donation'},
  distribution: {title:'Find food support.', intro:'Everyone deserves access to good food. Tell us where you are and what your household needs to start an application.', fields:common+'<label>ZIP code<input name="location" required autocomplete="postal-code"></label><label>Household size<select name="household" required><option value="">Select household size</option><option>1 person</option><option>2 people</option><option>3 people</option><option>4 people</option><option>5 or more people</option></select></label><label>Anything else we should know?<textarea name="details" placeholder="Dietary needs or accessibility information (optional)"></textarea></label>', button:'Save application'},
  volunteer: {title:'Come do good with us.', intro:'There are plenty of ways to lend a hand, from sorting donations to packing boxes and helping with deliveries.', fields:'<div class="info"><strong>Ways to help</strong><br>Sort and pack food · Support distribution days · Help with local deliveries</div>'+common+'<label>I’m interested in<select name="interest" required><option value="">Choose an activity</option><option>Sorting and packing</option><option>Distribution days</option><option>Local deliveries</option><option>Wherever I’m needed</option></select></label><label>Availability<input name="availability" placeholder="For example, weekday mornings" required></label>', button:'Save volunteer interest'},
  account: {title:'Your account.', intro:'Make this space yours. Your details are saved on this device and can be updated anytime.', fields:common+'<label>ZIP code<input name="location" autocomplete="postal-code"></label>', button:'Save account'}
};
const notice = 'Information stays in this browser on this device and is not sent to GoodBasket or anyone else. Contact details help identify your saved entry. Include optional dietary or accessibility information only if useful to you. Anyone using this browser may be able to see saved information.';
function openView(key, editIndex = null) {
  const view = views[key];
  document.getElementById('modal-title').textContent = view.title;
  body.innerHTML = '<p class="modal-intro"></p><p class="info"></p><form class="form-grid">'+view.fields+'<button class="submit" type="submit">'+view.button+' ↗</button></form><div id="saved-entries"></div>';
  body.querySelector('.modal-intro').textContent = view.intro;
  body.querySelector('.info').textContent = notice;
  const form = body.querySelector('form');
  const saved = editIndex === null ? account : getEntries()[editIndex];
  if (saved) Object.keys(saved).forEach(field => { if (form.elements[field]) form.elements[field].value = saved[field]; });
  if (key === 'account') renderEntries();
  form.addEventListener('submit', event => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form));
    if (key === 'account') {
      Object.assign(account, values);
      localStorage.setItem('goodbasket-account', JSON.stringify(account));
      updateAccount();
    } else {
      const entries = getEntries();
      const entry = {type:key, ...values, createdAt:editIndex === null ? new Date().toISOString() : entries[editIndex].createdAt};
      if (editIndex === null) entries.push(entry); else entries[editIndex] = entry;
      localStorage.setItem(storageKey, JSON.stringify(entries));
    }
    modal.close();
    showToast('Saved on this device. Nothing was sent.');
  });
  if (!modal.open) modal.showModal();
}
function renderEntries() {
  const container = document.getElementById('saved-entries');
  const heading = document.createElement('h3');
  heading.textContent = 'Saved entries on this device';
  container.appendChild(heading);
  const entries = getEntries();
  if (!entries.length) { const empty = document.createElement('p'); empty.textContent = 'No saved entries yet.'; container.appendChild(empty); return; }
  entries.forEach((entry, index) => {
    const section = document.createElement('section');
    section.className = 'saved-entry';
    const title = document.createElement('strong');
    title.textContent = ({donate:'Food donation', distribution:'Food support application', volunteer:'Volunteer interest'})[entry.type] || 'Saved entry';
    section.appendChild(title);
    const list = document.createElement('dl');
    const labels = {name:'Name', email:'Email', location:'Area or ZIP code', details:'Details', household:'Household size', interest:'Interest', availability:'Availability'};
    Object.entries(labels).forEach(([field, label]) => { if (entry[field]) { const dt = document.createElement('dt'); dt.textContent = label; const dd = document.createElement('dd'); dd.textContent = entry[field]; list.append(dt, dd); } });
    section.appendChild(list);
    const edit = document.createElement('button'); edit.type = 'button'; edit.textContent = 'Edit'; edit.addEventListener('click', () => openView(entry.type, index));
    const remove = document.createElement('button'); remove.type = 'button'; remove.textContent = 'Delete'; remove.addEventListener('click', () => { const current = getEntries(); current.splice(index, 1); localStorage.setItem(storageKey, JSON.stringify(current)); openView('account'); });
    section.append(edit, remove); container.appendChild(section);
  });
}
let timer;
function showToast(message){const toast=document.getElementById('toast');toast.textContent=message;toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),4500)}
document.querySelectorAll('[data-open]').forEach(button=>button.addEventListener('click',()=>{document.getElementById('sidebar').classList.remove('open');openView(button.dataset.open)}));
document.querySelector('.close').addEventListener('click',()=>modal.close());
modal.addEventListener('click',event=>{if(event.target===modal)modal.close()});
document.getElementById('menu').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
document.querySelectorAll('nav a').forEach(link=>link.addEventListener('click',()=>{document.querySelectorAll('nav a').forEach(item=>item.classList.remove('active'));link.classList.add('active');document.getElementById('sidebar').classList.remove('open')}));
