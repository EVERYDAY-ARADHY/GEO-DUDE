```text
███████    ███████    ███████                ██████     █     █    ██████     ███████
█          █          █     █                █     █    █     █    █     █    █
█          █          █     █                █     █    █     █    █     █    █
█     █    ███        █     █    ███████     █     █    █     █    █     █    ███
█     █    █          █     █                █     █    █     █    █     █    █
███████    ███████    ███████                ██████     ███████    ██████     ███████
```


It is a Prank website based on the iconic Internet Explorer kinda theme which only pretends to guess ur location by ur choice on 4 questions, but actually it just uses IP :D

Built as my first main project for Hack Club (heavily inspired by [geokittens.com](https://geokittens.com)).


```text
███████    ███████     █████     ███████    █     █    ██████     ███████    ███████
█          █          █     █       █       █     █    █     █    █          █      
█          █          █     █       █       █     █    █     █    █          █      
███        ███        ███████       █       █     █    ██████     ███        ███████
█          █          █     █       █       █     █    █   █      █                █
█          ███████    █     █       █       ███████    █    █     ███████    ███████
```

* **MULTIPLE ROUND QUIZZ:** Pick bw many rounds while the site narrows you down from *Earth → Country → State/City → Exact Coordinates*.
* **Fallbacks  :** Automatically tries three free geolocation APIs (`ipapi.co`, `ipwho.is`, and `freeipapi.com`) hence still works on adblockers and stuff
* **Openmap:** While showing ur co-ordinates it gives ur location on a map which a avg techie can guess is taken from IP
* **SFX:** I wanted to give a whole retro kinda experience so it includes funny SFX from that era and diff trends songs wont spoil :) they do have overlap protection btw (had to use sum braincells)
* **FUNNY AHH POPUPS:** Clicking **"How Does This Work?"** opens a funny ahh popup that just bluntly reveals the way it works and i found it funny . Clicking the red **`X`** button plays `fah.mp3` and doubles the number of open popups (`1 → 2 → 4 → 8 → 16 → 32`). Clicking **`Ok`** closes them all.
* **Feedback Lock:** Clicking **Yes** or **No** hides the opposite button and centers your choice so you can't cheat (until you hit **Try Again**).
* **BACKGROUND ART** the background art is self made yayyyyy

---

```text
██████     █     █    ███████    █          ███████                █     █    ███████    ███████    █     █
█     █    █     █       █       █             █                   █     █       █          █       █     █
█     █    █     █       █       █             █                   █     █       █          █       █     █
██████     █     █       █       █             █                   █  █  █       █          █       ███████
█     █    █     █       █       █             █                   █ █ █ █       █          █       █     █
██████     ███████    ███████    ███████       █                   ██   ██    ███████       █       █     █
```

* HTML5, CSS3, Vanilla JavaScript
* [Leaflet.js](https://leafletjs.com/) + OpenStreetMap for the interactive map
* Free IP Geolocation APIs (`ipapi.co`, `ipwho.is`, `freeipapi.com`)

---



```text
███████    ███████    ██████     █     █    ███████    ███████    █     █    ██████     ███████
█             █       █     █    █     █    █             █       █     █    █     █    █      
█             █       █     █    █     █    █             █       █     █    █     █    █      
███████       █       ██████     █     █    █             █       █     █    ██████     ███    
      █       █       █   █      █     █    █             █       █     █    █   █      █      
███████       █       █    █     ███████    ███████       █       ███████    █    █     ███████
```
```text
GEO-DUDE
├── index.html          # Main layout & popup modal markup
├── styles.css          # Retro Windows 95/XP styling & layout
├── script.js           # Quiz flow, IP fetch, map, audio, & XP popup cloning
├── *.png               # Pixel background (pixelbg.png) & quiz card icons
└── sfx/                # Audio files
    ├── startupreal.mp3
    ├── click.mp3
    ├── celebrate.mp3
    ├── sad.mp3
    └── fah.mp3
```