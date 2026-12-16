const modal=document.getElementById('modal'), body=document.getElementById('modal-body');
const account=JSON.parse(localStorage.getItem('goodbasket-account')||'{}');
function updateAccount(){document.getElementById('profileName').textContent=account.name||'Guest account';document.getElementById('avatar').textContent=account.name?account.name.trim().charAt(0).toUpperCase():'G'} updateAccount();
const common='<label>Your name<input name="name" required autocomplete="name"></label><label>Email address<input type="email" name="email" required autocomplete="email"></label>';
const views={donate:{title:'Share food, share care.',intro:'We welcome fresh produce, pantry staples, and other unopened food. This demo saves a draft only on this device; it does not send your donation to an organization.',fields:common+'<label>What would you like to donate?<textarea name="details" required placeholder="Food type, approximate quantity, and best-by date"></textarea></label><label>Pickup area or ZIP code<input name="location" required></label>',button:'Save donation'},distribution:{title:'Find food support.',intro:'This demo has no live distribution locations and cannot send an application. In the U.S. or Canada, visit 211.org or call 211 to ask about local food support. You can save a private draft below on this device.',fields:common+'<label>ZIP code<input name="location" required autocomplete="postal-code"></label><label>Household size<select name="household" required><option value="">Select household size</option><option>1 person</option><option>2 people</option><option>3 people</option><option>4 people</option><option>5 or more people</option></select></label><label>Anything else we should know?<textarea name="details" placeholder="Dietary needs or accessibility information (optional)"></textarea></label>',button:'Save application'},volunteer:{title:'Come do good with us.',intro:'There are plenty of ways to lend a hand, from sorting donations to helping with deliveries. This demo saves your interest only on this device; it does not contact a volunteer coordinator.',fields:'<div class="info"><strong>Ways to help</strong><br>Sort and pack food · Support distribution days · Help with local deliveries</div>'+common+'<label>I’m interested in<select name="interest" required><option value="">Choose an activity</option><option>Sorting and packing</option><option>Distribution days</option><option>Local deliveries</option><option>Wherever I’m needed</option></select></label><label>Availability<input name="availability" placeholder="For example, weekday mornings" required></label>',button:'Save volunteer interest'},account:{title:'Your account.',intro:'Make this space yours. Your details are saved on this device and can be updated anytime.',fields:common+'<label>ZIP code<input name="location" autocomplete="postal-code"></label>',button:'Save account'}};
function openView(key, draftIndex = null) {
  const view = views[key];
  const drafts = JSON.parse(localStorage.getItem('goodbasket-submissions') || '[]');
  const draft = draftIndex === null ? null : drafts[draftIndex];
  document.getElementById('modal-title').textContent = view.title;
  body.innerHTML = '<p class="modal-intro">' + view.intro + '</p>' +
    (key === 'distribution' ? '<p class="info"><a href="https://www.211.org/">Find local resources at 211.org ↗</a> (U.S.). In Canada, call 211.</p>' : '') +
    '<p class="info">Details are stored in this browser on this device, not sent to anyone. Anyone using this browser may be able to see them. Avoid sensitive details on shared devices. You can erase saved data in My account.</p><form class="form-grid">' +
    view.fields + '<button class="submit" type="submit">' + view.button + ' ↗</button></form>' +
    (key === 'account' ? '<section class="drafts"><h3>Saved drafts</h3><p>These drafts are stored on this device and have not been sent.</p><div class="draft-list"></div></section><button type="button" class="clear-data">Erase all saved data</button>' : '');
  const form = body.querySelector('form');
  if (key === 'account') {
    const list = body.querySelector('.draft-list');
    if (!drafts.length) list.textContent = 'No saved drafts yet.';
    drafts.forEach((entry, index) => {
      if (!views[entry.type] || entry.type === 'account') return;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'draft-button';
      const labels = {donate: 'Donation', distribution: 'Food support application', volunteer: 'Volunteer interest'};
      const date = new Date(entry.createdAt);
      button.textContent = labels[entry.type] + (isNaN(date) ? '' : ' · ' + date.toLocaleDateString()) + ' — View or edit ↗';
      button.addEventListener('click', () => openView(entry.type, index));
      list.appendChild(button);
    });
    body.querySelector('.clear-data').addEventListener('click', () => {
      if (!window.confirm('Erase your account details and all saved drafts from this browser? This cannot be undone.')) return;
      localStorage.removeItem('goodbasket-account');
      localStorage.removeItem('goodbasket-submissions');
      Object.keys(account).forEach(field => delete account[field]);
      updateAccount();
      modal.close();
      showToast('All saved GoodBasket data has been erased from this browser.');
    });
  }
  const initial = draft || account;
  Object.keys(initial).forEach(field => {
    if (form.elements[field] && typeof initial[field] === 'string') form.elements[field].value = initial[field];
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form));
    if (key === 'account') {
      Object.assign(account, values);
      localStorage.setItem('goodbasket-account', JSON.stringify(account));
      updateAccount();
    } else {
      const submissions = JSON.parse(localStorage.getItem('goodbasket-submissions') || '[]');
      const entry = {type:key, ...values, createdAt:draft ? draft.createdAt : new Date().toISOString()};
      if (draftIndex === null) submissions.push(entry);
      else submissions[draftIndex] = entry;
      localStorage.setItem('goodbasket-submissions', JSON.stringify(submissions));
    }
    modal.close();
    showToast(key === 'account' ? 'Your account has been saved on this device.' : 'Draft saved on this device. It has not been sent.');
  });
  if (!modal.open) modal.showModal();
}

let timer;function showToast(message){const toast=document.getElementById('toast');toast.textContent=message;toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),4500)}
document.querySelectorAll('[data-open]').forEach(button=>button.addEventListener('click',()=>{document.getElementById('sidebar').classList.remove('open');openView(button.dataset.open)}));document.querySelector('.close').addEventListener('click',()=>modal.close());modal.addEventListener('click',event=>{if(event.target===modal)modal.close()});document.getElementById('menu').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));document.querySelectorAll('nav a').forEach(link=>link.addEventListener('click',()=>{document.querySelectorAll('nav a').forEach(item=>item.classList.remove('active'));link.classList.add('active');document.getElementById('sidebar').classList.remove('open')}));
