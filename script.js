let userLocation = null;

const locationPromise = (async function fetchVisitorLocation() {
  const endpoints = [
    {
      url: "https://ipapi.co/json/",
      parse: (d) =>
        d.latitude && d.longitude
          ? { city: d.city, region: d.region, country: d.country_name, lat: d.latitude, lon: d.longitude }
          : null
    },




    {
      url: "https://ipwho.is/",
      parse: (d) =>
        d.success
          ? { city: d.city, region: d.region, country: d.country, lat: d.latitude, lon: d.longitude }
          : null
    },


    {
      url: "https://freeipapi.com/api/json",
      parse: (d) =>
        d.latitude && d.longitude
          ? { city: d.cityName, region: d.regionName, country: d.countryName, lat: d.latitude, lon: d.longitude }
          : null
    }
  ];

  for (const endpoint of endpoints) {
    try {
      const res = await fetch(endpoint.url);
      if (!res.ok) continue;
      const data = await res.json();
      const parsed = endpoint.parse(data);
      if (parsed) {
        userLocation = parsed;
        return;
      }
    } catch (err) {
    }
  }
})();


const pairs = [
  {
    prompt: "Start by clicking your Fav Microcontroller",
    left: {
      name: "ESP32",
      img: "esp.png",
      fallbackSvg: `<svg viewBox="0 0 48 48"><rect x="13" y="6" width="22" height="36" rx="2"/><rect x="17" y="11" width="14" height="13"/><line x1="9" y1="13" x2="13" y2="13"/><line x1="9" y1="19" x2="13" y2="19"/><line x1="9" y1="25" x2="13" y2="25"/><line x1="9" y1="31" x2="13" y2="31"/><line x1="35" y1="13" x2="39" y2="13"/><line x1="35" y1="19" x2="39" y2="19"/><line x1="35" y1="25" x2="39" y2="25"/><line x1="35" y1="31" x2="39" y2="31"/></svg>`
    },
    right: {
      name: "Arduino Uno",
      img: "arduino.png",
      fallbackSvg: `<svg viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="28" rx="2"/><rect x="6" y="15" width="7" height="8"/><rect x="18" y="21" width="16" height="6"/><line x1="12" y1="13" x2="38" y2="13" stroke-dasharray="2 2"/><line x1="16" y1="35" x2="38" y2="35" stroke-dasharray="2 2"/></svg>`
    }
  },
  {
    prompt: "What is your Fav Programming Language?",
    left: {
      name: "C++",
      img: "c.png",
      fallbackSvg: `<svg viewBox="0 0 48 48"><polygon points="24,6 40,15 40,33 24,42 8,33 8,15"/><text x="24" y="28" text-anchor="middle" font-family="monospace" font-size="11" fill="#000" stroke="none">C++</text></svg>`
    },
    right: {
      name: "Python",
      img: "python.png",
      fallbackSvg: `<svg viewBox="0 0 48 48"><rect x="14" y="8" width="14" height="14" rx="4"/><rect x="20" y="26" width="14" height="14" rx="4"/><circle cx="18" cy="12" r="1.2" fill="#000"/><circle cx="30" cy="36" r="1.2" fill="#000"/></svg>`
    }
  },
  {
    prompt: "What is your Fav Coding Agent?",
    left: {
      name: "Terminal",
      img: "terminal.png",
      fallbackSvg: `<svg viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="28" rx="3"/><polyline points="14,19 20,24 14,29"/><line x1="23" y1="29" x2="33" y2="29"/></svg>`
    },
    right: {
      name: "Compiler / VS Code",
      img: "compilers.png",
      fallbackSvg: `<svg viewBox="0 0 48 48"><rect x="6" y="8" width="36" height="32" rx="2"/><line x1="15" y1="8" x2="15" y2="40"/><line x1="6" y1="15" x2="42" y2="15"/><polyline points="24,23 20,27 24,31"/><polyline points="32,23 36,27 32,31"/></svg>`
    }
  },
  {
    prompt: "What is your Fav Organization?",
    left: {
      name: "Hack Club",
      img: "hackclub.png",
      fallbackSvg: `<svg viewBox="0 0 48 48"><rect x="8" y="8" width="32" height="32" rx="6"/><path d="M18 14 V34 M18 24 C18 20, 29 20, 29 25 V34" stroke-width="3.2"/></svg>`
    },
    right: {
      name: "Hack Club",
      img: "hackclub.png",
      fallbackSvg: `<svg viewBox="0 0 48 48"><rect x="8" y="8" width="32" height="32" rx="6"/><path d="M18 14 V34 M18 24 C18 20, 29 20, 29 25 V34" stroke-width="3.2"/></svg>`
    }
  }
];

let step = 0;
let map = null;

// Grab elements using your exact HTML IDs
const promptText = document.getElementById("prompttextt");
const container = document.getElementById("containerr");

const leftFrame = document.getElementById("leftframe");
const rightFrame = document.getElementById("rightframe");

const leftCaption = document.getElementById("leftcaption");


const rightCaption = document.getElementById("rightcaption");

const guessBox = document.getElementById("guessbox");
const guessText = document.getElementById("guesstext");



function renderSide(frameEl, capEl, item) {
  frameEl.innerHTML = "";
  const img = document.createElement("img");
  img.src = item.img;
  img.alt = item.name;
  img.onerror = () => {
    frameEl.innerHTML = item.fallbackSvg;
  };
  frameEl.appendChild(img);
  capEl.textContent = item.name;
}

function loadPair() {
  const current = pairs[step];
  promptText.textContent = current.prompt;
  renderSide(leftFrame, leftCaption, current.left);


  renderSide(rightFrame, rightCaption, current.right);
}

async function updateProgressiveGuess(completedStep) {
  guessBox.classList.remove("hidden");
  guessBox.classList.remove("pop");




  void guessBox.offsetWidth;
  guessBox.classList.add("pop");


  if (completedStep === 1) {
    guessText.textContent = "You are on Earth.";
    return;
  }

  await locationPromise;

  if (!userLocation) {
    guessText.textContent = "Your VPN/adblocker is hiding your IP!";
    return;
  }

  if (completedStep === 2) {
    guessText.textContent = `You are in ${userLocation.country}.`;

  } else if (completedStep === 3) {
    const state = userLocation.region || userLocation.country;
    guessText.textContent = `You are from ${state}.`;



  } else if (completedStep === 4) {
    const city = userLocation.city || userLocation.region || userLocation.country;
    guessText.textContent = `You live near ${city}.`;
  }


}

function handleChoice() {
  container.classList.add("fade-out");

  setTimeout(async () => {
    step++;
    await updateProgressiveGuess(step);




    if (step < pairs.length) {
      loadPair();
      container.classList.remove("fade-out");





    } else {
      revealMap();
    }
  }, 200);
}

async function revealMap() {
  document.getElementById("quiz").classList.add("hidden");



  document.getElementById("result").classList.remove("hidden");

  await locationPromise;

  const coordsText = document.getElementById("resultcoords");
  const mapBox = document.getElementById("map");

  if (!userLocation) {
    coordsText.textContent = "Disable tracker blocking to reveal your city on the map.";
    mapBox.classList.add("hidden");
    return;
  }

  mapBox.classList.remove("hidden");


  coordsText.textContent = `${userLocation.lat.toFixed(4)}, ${userLocation.lon.toFixed(4)}`;

  if (map) {
    map.remove();
  }

  map = L.map("map", { zoomControl: true, attributionControl: false })
    .setView([userLocation.lat, userLocation.lon], 12);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18
  }).addTo(map);

  L.circleMarker([userLocation.lat, userLocation.lon], {
    radius: 9,
    color: "#000080",
    fillColor: "#cc0000",
    fillOpacity: 0.9
  }).addTo(map);
}

document.getElementById("leftimage").addEventListener("click", handleChoice);


document.getElementById("rightimage").addEventListener("click", handleChoice);

document.getElementById("retrybtn").addEventListener("click", () => {
  step = 0;
  guessBox.classList.add("hidden");
  document.getElementById("result").classList.add("hidden");


  document.getElementById("quiz").classList.remove("hidden");
  container.classList.remove("fade-out");
  loadPair();
});

document.getElementById("howbtn").addEventListener("click", () => {

    
  document.getElementById("howtext").classList.toggle("hidden");
});


loadPair();