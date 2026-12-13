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
        prompt: "What is your Fav global 501(c)(3) nonprofit network of student-led high school coding club?",
        left: {
            name: : "Hack Club",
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

const promptext = document.getElementById("prompttextt");
const container = document.getElementById("containerr");


const leftFrame = document.getElementById("leftframe");

const rightFrame = document.getElementById("rightframe");
const leftcaption = document.getElementById("leftcaption");
const rightcaption = document.getElementById("rightcaption");

const guesbox = document.getElementById("guessbox");

const guesstext = document.getElementById("guesstext");

function renderSide(frameEl, capEl, item) {
    



        
