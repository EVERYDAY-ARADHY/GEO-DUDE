let userLocation = null;
const locationpromise = (async function fetchvisitorlocation(){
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



// Hi reviewer hope ur having a gud day, ive choosen this as my first main project for hackclub and i gotta admit ive taken "inspiration" from geokittens.com i found it soo funny and decided to recreate it 
// and yes ive taken ai's help not directly i did generate some bits of code, learnt from it and then tried it thank you for reviewing my project yayyyyyyy TYSMMM <3


// dis guy tries all the apis then gets the valid location data
    for (const endpoint of endpoints) {
        try {
            const res = await fetch(endpoint.url);
            if (!res.ok) continue; // skipps it 
            const data = await res.json();
            const parsed = endpoint.parse(data);
            if (parsed) {
                userLocation = parsed;
                return;  // if gets it doesnt try 
            }
        } catch (err) {
        }
    }
})();








const pairs = [    {prompt: "Start by clicking your Fav Microcontroller",
        left: {
            name: "ESP32",
            img: "esp.png",
            fallbackSvg: `<svg viewBox="0 0 48 48"><rect x="13" y="6" width="22" height="36" rx="2"/><rect x="17" y="11" width="14" height="13"/><line x1="9" y1="13" x2="13" y2="13"/><line x1="9" y1="19" x2="13" y2="19"/><line x1="9" y1="25" x2="13" y2="25"/><line x1="9" y1="31" x2="13" y2="31"/><line x1="35" y1="13" x2="39" y2="13"/><line x1="35" y1="19" x2="39" y2="19"/><line x1="35" y1="25" x2="39" y2="25"/><line x1="35" y1="31" x2="39" y2="31"/></svg>`
        },
        right: {
            name: "Arduino Uno",
            img: "arduino.png",

        fallbackSvg: `<svg viewBox="0 0 48 48"><rect x="13" y="6" width="22" height="36" rx="2"/><rect x="17" y="11" width="14" height="13"/><line x1="9" y1="13" x2="13" y2="13"/><line x1="9" y1="19" x2="13" y2="19"/><line x1="9" y1="25" x2="13" y2="25"/><line x1="9" y1="31" x2="13" y2="31"/><line x1="35" y1="13" x2="39" y2="13"/><line x1="35" y1="19" x2="39" y2="19"/><line x1="35" y1="25" x2="39" y2="25"/><line x1="35" y1="31" x2="39" y2="31"/></svg>`
        }
    },


    {
        prompt: "What is your Fav Programming Language?",
        left: {
            name: "C++",




            img: "c.png",
            fallbackSvg: `<svg viewBox="0 0 48 48"><rect x="13" y="6" width="22" height="36" rx="2"/><rect x="17" y="11" width="14" height="13"/><line x1="9" y1="13" x2="13" y2="13"/><line x1="9" y1="19" x2="13" y2="19"/><line x1="9" y1="25" x2="13" y2="25"/><line x1="9" y1="31" x2="13" y2="31"/><line x1="35" y1="13" x2="39" y2="13"/><line x1="35" y1="19" x2="39" y2="19"/><line x1="35" y1="25" x2="39" y2="25"/><line x1="35" y1="31" x2="39" y2="31"/></svg>`
    },
        right: {
            name: "Python",
            img: "python.png",
            fallbackSvg: `<svg viewBox="0 0 48 48"><rect x="14" y="8" width="14" height="14" rx="4"/><rect x="20" y="26" width="14" height="14" rx="4"/><circle cx="18" cy="12" r="1.2" fill="#000"/><circle cx="30" cy="36" r="1.2" fill="#000"/></svg>`
    }
    },
    {
        prompt: "What is your Fav Coding Place?",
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
        prompt: "What is your Fav global nonprofit network of student-led high school coding club?",
        left: {
            name: "Hack Club",
            img: "hackclub.png",


            // no otherr option in mind thann hackclub lessgooooooooooo

            fallbackSvg: `<svg viewBox="0 0 48 48"><rect x="8" y="8" width="32" height="32" rx="6"/><path d="M18 14 V34 M18 24 C18 20, 29 20, 29 25 V34" stroke-width="3.2"/></svg>`
    },
        right: {
            name: "Hack Club",

            img: "hackclub.png",
            fallbackSvg: `<svg viewBox="0 0 48 48"><rect x="8" y="8" width="32" height="32" rx="6"/><path d="M18 14 V34 M18 24 C18 20, 29 20, 29 25 V34" stroke-width="3.2"/></svg>`

    }
}
];

// tracks the round of the quiz and stores it too
let step = 0;
let map = null;


// cache reference to quiz
const promptext = document.getElementById("prompttextt");
const container = document.getElementById("containerr");


const leftFrame = document.getElementById("leftframe");

const rightFrame = document.getElementById("rightframe");
const leftcaption = document.getElementById("leftcaption");
const rightcaption = document.getElementById("rightcaption");

const guesbox = document.getElementById("guessbox");

const guesstext = document.getElementById("guesstext");

//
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
    promptext.textContent = current.prompt;


    renderSide(leftFrame, leftcaption, current.left);

    renderSide(rightFrame, rightcaption, current.right);
}



        
async function updateProgressiveGuess(completedStep) {
    guesbox.classList.remove("hidden");
    guesbox.classList.remove("pop");

    void guesbox.offsetWidth;
    guesbox.classList.add("pop");

    if (completedStep === 1) {
        guesstext.textContent = "You are on Earth.";
        return;
    }


    await locationpromise;

    if (!userLocation) {
        guesstext.textContent = "Your VPN/adblocker is hiding your IP!";
        return;
    }

    if (completedStep === 2) {
        guesstext.textContent = `You are in ${userLocation.country}.`;
        return;
    }




    if (completedStep === 3) {
        const state = userLocation.region || userLocation.city;
        guesstext.textContent = `You are in ${state}.`;
        return;
    }


    else if (completedStep === 4) {
        guesstext.textContent = `You are at ${userLocation.lat}, ${userLocation.lon}.`;
        return;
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

// to lazy to add comments ;-; imsorry 

async function revealMap() {
    document.getElementById("quiz").classList.add("hidden");

    document.getElementById("result").classList.remove("hidden");
    
    await locationpromise;  

    const coordtexts = document.getElementById("resultcoords");
    const mapbox = document.getElementById("map");

    if (!userLocation) {
        coordtexts.textContent = "Disable tracker blocking to reveal your city on the map." ;
        mapbox.classList.add("hidden");
        return;
    }

    mapbox.classList.remove("hidden");

    coordtexts.textContent = `${userLocation.lat.toFixed(4)}, ${userLocation.lon.toFixed(4)}`;

    if (map) {
        map.remove();
    }

    map = L.map("map", {zoomControl: true, attributionControl: false})
    .setView([userLocation.lat, userLocation.lon], 10);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19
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



const feedbackMsg = document.getElementById("feedbackmsg");

document.getElementById("yesbtn").addEventListener("click", () => {
    feedbackMsg.textContent = "HEHE we knew it >:)";
    playSound("celebrate");
document.getElementById("nobtn").classList.add("hidden");

    feedbackMsg.classList.remove("hidden");
});


document.getElementById("nobtn").addEventListener("click", () => {
    feedbackMsg.textContent = "OEMJI were sorrry ;-;";
  playSound("sad");

  document.getElementById("yesbtn").classList.add("hidden");

    feedbackMsg.classList.remove("hidden");
});




document.getElementById("retrybtn").addEventListener("click", () => {
if (sadTimer) clearTimeout(sadTimer);
if (currentFeedbackSound) {
    currentFeedbackSound.pause();
    currentFeedbackSound.currentTime = 0;
    currentFeedbackSound = null;
}
    playSound("startup");

    step = 0;
    guesbox.classList.add("hidden");
    feedbackMsg.classList.add("hidden");
    document.getElementById("yesbtn").classList.remove("hidden");
    document.getElementById("nobtn").classList.remove("hidden");

    document.getElementById("result").classList.add("hidden");

    document.getElementById("quiz").classList.remove("hidden");
    container.classList.remove("fade-out");
    loadPair();
});

loadPair();


const howModal = document.getElementById("how");
  const popupWindow = howModal.querySelector(".popupwindow");
  
  
  let popupCount = 0;
  let topZIndex = 1000;


  function makeDraggable(winEl) {
    const titleBar = winEl.querySelector(".popuptitlee");
    let isDragging = false;
    let dragOffsetX = 0;
    let dragOffsetY = 0;

    titleBar.addEventListener("pointerdown", (event) => {
        if (event.target.closest(".xp-close")) return;
        isDragging = true;
        topZIndex++;
        winEl.style.zIndex = topZIndex;

        const rect = winEl.getBoundingClientRect();
        winEl.style.position = "fixed";
        winEl.style.left = `${rect.left}px`;
        winEl.style.top = `${rect.top}px`;
        winEl.style.margin = "0";

        dragOffsetX = event.clientX - rect.left;
        dragOffsetY = event.clientY - rect.top;

        titleBar.setPointerCapture(event.pointerId);
    });

    titleBar.addEventListener("pointermove", (event) => {
        if (!isDragging) return;
        winEl.style.left = `${event.clientX - dragOffsetX}px`;
        winEl.style.top = `${event.clientY - dragOffsetY}px`;
    });

    titleBar.addEventListener("pointerup", (event) => {
        isDragging = false;
    });
}


function closeAllPopups() {
    howModal.querySelectorAll(".popup-clone").forEach((el) => el.remove());
howModal.classList.add("hidden");
popupCount = 0;

}

const MAXX_POPUPS = 32; // 2^5   
 

function spawnClonePopup() {
    playSound("fah");
   
    const currentTotal = 1 + howModal.querySelectorAll(".popup-clone").length;
    if (currentTotal >= MAXX_POPUPS) return;

    const toSpawn = Math.min(currentTotal, MAXX_POPUPS - currentTotal);
    const rect = popupWindow.getBoundingClientRect();

    for (let i = 0; i < toSpawn; i++) {
        popupCount++;
        topZIndex++;
        




    const clone = popupWindow.cloneNode(true);
    clone.classList.add("popup-clone");
    clone.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));


    
    const offset = (popupCount %     12) * 26;







    const jitterX = Math.floor(popupCount / 12) * 45;

    clone.style.position = "fixed";
    clone.style.left = `${Math.min(rect.left + offset + jitterX, window.innerWidth - rect.width-    10)}px`;
    clone.style.top = `${Math.min(rect.top + offset, window.innerHeight - rect.height- 10)}px`;

    clone.style.margin = "0";
    clone.style.zIndex = topZIndex;

clone.querySelector(".xp-close").addEventListener("click", spawnClonePopup);



clone.querySelector(".popupyes").addEventListener("click", closeAllPopups);


makeDraggable(clone);
howModal.appendChild(clone);

    }

}


makeDraggable(popupWindow);


document.getElementById("howbtn").addEventListener("click", () => {
    playSound("fah");
    popupWindow.style.position = "";
    popupWindow.style.left = "";
    popupWindow.style.top = "";
    popupWindow.style.margin = "";
    popupWindow.style.zIndex = "";
    howModal.classList.remove("hidden");


});


document.getElementById("howclose").addEventListener("click", spawnClonePopup);
document.getElementById("howyes").addEventListener("click", closeAllPopups);


howModal.addEventListener("click", (event) => {
    if (event.target === howModal) {
        closeAllPopups();
    }

});





/*yayyy it movess lessgoo like pretty much does*/





const sounds = {
    celebrate: new Audio("sfx/celebrate.mp3"),
    click: new Audio("sfx/click.mp3"),
    fah: new Audio("sfx/fah.mp3"),
    sad: new Audio("sfx/sad.mp3"),
    startup: new Audio("sfx/startupreal.mp3"),
    



};






function playSound(name) {
    const sound = sounds[name];
    if (!sound) return;
        sound.currentTime = 0;
        sound.play().catch(() => {});

    }

window.addEventListener("load", () => {
    playSound("startup");
});


let startupPlayed  = false;
sounds .startup.addEventListener("play", () => {    
    startupPlayed = true;
});



document.addEventListener("click", (event) => {
    if (!startupPlayed){
        playSound("startup");

    }
    const btn = event.target.closest("button");
    if (btn && !["yesbtn", "nobtn", "retrybtn", "howbtn"].includes(btn.id)) {
        playSound("click");
    }
});








let sadTimer = null;
let currentFeedbackSound = null;

function playSound(name) {
    const sound = sounds[name];
    if (!sound) return;


    if (name === "celebrate" || name === "sad") {
        if (currentFeedbackSound && !currentFeedbackSound.paused) {
            return;


        }
        currentFeedbackSound = sound;
    }

    if (name === "sad" && sadTimer) {
        clearTimeout(sadTimer);
    }

    sound.currentTime = 0;
    sound.play().catch(() => {});

    if (name === "sad") {
        sadTimer = setTimeout(() => {
            sound.pause();
            sound.currentTime = 0;
            currentFeedbackSound = null;
        }, 5000);
    }
}








sounds.celebrate.addEventListener("ended", () => {
    currentFeedbackSound = null;
});

sounds.sad.addEventListener("ended", () => {
    currentFeedbackSound = null;
});






// sfx all deez



                    