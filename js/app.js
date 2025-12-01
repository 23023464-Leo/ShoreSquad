/* ShoreSquad App (Raptor mini preview) */

const state = {
  events: [],
  userLocation: null,
  map: null,
  markers: {},
};

// Utility: format date small
function isoDateToFriendly(iso){
  try{const d = new Date(iso); return d.toLocaleDateString(undefined, {month:'short', day:'numeric'})}
  catch(e){return iso}
}

// Mock events for initial content (replace with API)
state.events = [
  {id:1, name:"Santa Monica Beach Cleanup", date: new Date().toISOString(), coords:[34.0107,-118.4964], time:"09:00 AM", location:"Santa Monica Pier", members:12},
  {id:2, name:"Venice Beach Squad Action", date: new Date(Date.now()+86400000).toISOString(), coords:[33.9850,-118.4695], time:"08:30 AM", location:"Venice Beach Boardwalk", members:8},
  {id:3, name:"Malibu Coast Conservation", date: new Date(Date.now()+172800000).toISOString(), coords:[34.0269,-118.7798], time:"07:00 AM", location:"Malibu State Beach", members:15}
];

const eventListEl = document.getElementById('eventList');
function renderEvents(){
  eventListEl.innerHTML = '';
  state.events.forEach(e =>{
    const li = document.createElement('li');
    li.classList.add('event-item');
    li.dataset.id = e.id;
    li.innerHTML = `
      <div class="event-meta">
        <div class="event-date"><strong>${new Date(e.date).toLocaleDateString(undefined, {month:'short', day:'numeric'})}</strong></div>
        <div class="event-title"><strong>${e.name}</strong></div>
      </div>
      <div class="event-sub">${e.location} — ${e.time}</div>
      <div class="event-card-controls">
        <div class="meta-left"><i class="fa-solid fa-users"></i> <small>${e.members} squad members</small></div>
        <button class="join-btn" data-id="${e.id}">Join Squad</button>
      </div>
    `;
    li.tabIndex = 0;
    li.addEventListener('click', ()=>{
      focusEventOnMap(e.id);
    });
    li.addEventListener('keydown', (ev)=>{
      if(ev.key === 'Enter' || ev.key === ' '){
        ev.preventDefault();
        focusEventOnMap(e.id);
      }
    });
    const joinBtn = li.querySelector('.join-btn');
    joinBtn.addEventListener('click', (ev)=>{
      ev.stopPropagation();
      alert(`Thanks! You joined ${e.name}.`);
    });
    eventListEl.appendChild(li);
  });
}

// Weather: Simple placeholder that will call OpenWeatherMap or similar
async function getWeatherForCoords(lat, lon){
  // NOTE: Replace with actual API key & endpoint in production
  const sample = {temp:21, text: 'Sunny', icon: '☀️'};
  // Simulate network delay
  await new Promise(r => setTimeout(r, 200));
  return sample;
}

// Attach to weather Card
async function showWeatherCard(lat, lon){
  const wEl = document.getElementById('weatherCard');
  wEl.textContent = 'Loading weather...';
  try {
    const w = await getWeatherForCoords(lat, lon);
    wEl.innerHTML = `<div><strong>${w.temp}°C</strong></div><div>${w.text} ${w.icon}</div>`;
  } catch (err){
    wEl.textContent = 'Weather unavailable';
  }
}

// Geolocation and initial map-like behavior
async function centerOnUser(){
  if(!navigator.geolocation) return alert('Geolocation not available');
  navigator.geolocation.getCurrentPosition(async pos =>{
    const {latitude, longitude} = pos.coords;
    state.userLocation = [latitude, longitude];
    // Pan and zoom map if present
    if(state.map){
      state.map.setView([latitude, longitude], 13, {animate:true});
      showWeatherCard(latitude, longitude);
    }
  }, err =>{
    console.error(err);
    alert('Unable to get your location — please check permissions');
  });
}

// Small UI interactions: nav toggle & form submit
function initUI(){
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  const centerBtn = document.getElementById('centerBtn');
  centerBtn?.addEventListener('click', e => centerOnUser());

  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.getElementById('nav-list');
  navToggle?.addEventListener('click', ()=>{
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    if(expanded) navList.style.display='none'; else navList.style.display='flex';
  });

  const joinForm = document.getElementById('joinForm');
  joinForm?.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const name = document.getElementById('name')?.value;
    // demo: show success and optimistic UI
    alert(`Thanks ${name}, welcome to ShoreSquad!`);
    // In production: submit to API, validate, show progress & accessible confirmation
  });
}

function initMap(){
  if(typeof L === 'undefined'){
    console.warn('Leaflet not available');
    return;
  }
  // Ensure default marker icons load when using CDN (avoid missing images in some setups)
  if(L?.Icon?.Default){
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon-2x.png',
      iconUrl: 'https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png'
    });
  }
  // Default center to Santa Monica area
  const DEFAULT_CENTER = [34.01, -118.49];
  try{
    state.map = L.map('map', {preferCanvas:true}).setView(DEFAULT_CENTER, 11);
  }catch(err){
    console.error('Leaflet map init failed', err);
    const mapEl = document.getElementById('map');
    if(mapEl) mapEl.innerHTML = '<div style="padding:20px;text-align:center;color:#333">Map failed to load — please check your network or open with a local server.</div>';
    return;
  }
  const tileLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
  }).on('tileerror', (err)=>{console.warn('tileerror', err);});
  tileLayer.addTo(state.map);
  console.info('Leaflet map initialized with center', DEFAULT_CENTER);

  // Add markers
  state.events.forEach(e =>{
    const marker = L.marker(e.coords).addTo(state.map).bindPopup(`<strong>${e.name}</strong><div>${e.location}</div><div>${e.time}</div>`);
    marker.on('click', ()=>{
      highlightEventCard(e.id);
    });
    state.markers[e.id] = marker;
  });
}

function focusEventOnMap(id){
  const marker = state.markers[id];
  if(marker && state.map){
    state.map.setView(marker.getLatLng(), 13, {animate:true});
    marker.openPopup();
    highlightEventCard(id);
  }
}

function highlightEventCard(id){
  document.querySelectorAll('.event-list .event-item').forEach(el=>el.classList.remove('highlight'));
  const el = document.querySelector(`.event-item[data-id='${id}']`);
  if(el) el.classList.add('highlight');
  if(el) el.scrollIntoView({behavior:'smooth', block:'center'});
}

// Register service worker for better performance (optional, feature toggle)
async function registerServiceWorker(){
  if('serviceWorker' in navigator){
    try{
      await navigator.serviceWorker.register('/sw.js');
      console.log('SW registered');
    }catch(err){console.warn('SW registration failed', err)}
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', ()=>{
  renderEvents();
  initUI();
  initMap();
  // In dev, we don't register a worker automatically; uncomment to test when sw.js exists
  // registerServiceWorker();
});
