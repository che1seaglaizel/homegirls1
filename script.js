
/* ==========================================================
   THE LITTLE GARDEN OF US
   script.js
   ========================================================== */


/* ==========================================================
   1. EDIT ME — ALL THE WORDS LIVE HERE
   ========================================================== */

const SIGN = "With love, Chelsea ♡";

// FRIENDS AND THEIR LETTERS

const FRIENDS = [
    {
        name: "Ayanna",
        flower: "sunflower",
        color: "#f6d56b",

        msg: `You walk into every room like sunshine, and somehow everyone turns toward you. I don't think you fully realize how much warmth and happiness you bring into the lives of the people around you, especially mine. You're more than just my best friend; you're someone who knows every little piece of me, even the parts I don't always know how to explain.`,

        comp: `You've seen so many versions of me, through all the laughter, breakdowns, random thoughts, little victories, and everything in between, and somehow, you've always made me feel understood. Your laugh has a way of fixing bad days, and your heart is so much bigger than you let on. I hope you give yourself the same love and understanding you so effortlessly give to others. Never dim your light just because life gets difficult, and never feel like you have to have everything figured out.`,

        thanks: `Keep growing, exploring, making memories, and becoming everything you've ever dreamed of. No matter where life takes us or how much things change, I hope you know you'll always have someone rooting for you just as loudly as you root for everyone else. Thank you for staying, for knowing me beyond words, and for being my brightest morning. I'm forever grateful that out of all the people in this world, I get to call you my best friend. ♡`,

        gift: {
            title: "Your Sunshine Coupon",
            text: `Good for one free "I need to rant about everything" session, redeemable any time, no notice needed. ☀`
        }
    },

    {
        name: "Lizzie",
        flower: "tulip",
        color: "#f7b3cf",

        msg: `Some people are soft and strong at the same time, and that's you, Lizzie. You have this beautiful way of making ordinary days feel gentle and hard days feel a little more survivable. You're our very own queen, always ready for pageantry, spontaneous side quests, and whatever new adventure comes our way.`,

        comp: `I admire how you make room for so many things and how you never seem to run out of things to explore. But please, don't put too much pressure on yourself to figure everything out or keep up with everything life throws at you. You don't always have to be productive, achieve something, or be everywhere all at once. Take your time, enjoy the little things, say yes to new adventures, and don't forget to give yourself a proper rest, too.`,

        thanks: `Life isn't just about reaching the next milestone; it's also about enjoying the journey along the way. Your kindness, your presence, and even your perfectly curated taste in everything make you such a wonderful person to have around. Thank you for listening like you have nowhere else to be and for making people feel like they have all the time in the world. Keep being our queen, Lizzie, but remember that even queens deserve to put their crowns down, take a break, and simply enjoy being themselves. ♡`,

        gift: {
            title: "A Pocket of Calm",
            text: `Whenever things get loud, breathe in for four, out for six, and remember someone is always cheering for you. 🌷`
        }
    },

    {
        name: "Chin",
        flower: "daisy",
        color: "#fff3c4",

        msg: `You're simple joy, Chin—the kind that makes people smile without even knowing why. Being around you feels like a picnic on a perfect afternoon: light, warm, and full of little moments worth remembering. You're honest, funny, and endlessly easy to love. You have this wonderful way of making everyone feel welcome and reminding them that they belong.`,

        comp: `I hope you never underestimate how much happiness you bring just by being yourself. Even on days when you don't feel your best, remember that you are just as deserving of the joy you give to everyone else. You don't have to be the happiest person in the room all the time to be someone worth appreciating. Your presence alone is already something special.`,

        thanks: `Thank you for every silly moment, every random message, and all the laughter you bring into our lives. Never lose that little spark that makes you, you. Keep finding reasons to laugh, making ordinary days memorable, and spreading happiness wherever you go. The world is a little brighter with you in it. ♡`,

        gift: {
            title: "Daisy Chain Wish",
            text: `Make a wish today, big or small. I'm already hoping it comes true. 🌼`
        }
    },

    {
        name: "Mikay",
        flower: "lavender",
        color: "#cdb8f5",

        msg: `Mikay, you bring so much warmth and calm to the people around you, and I hope you never forget that you deserve the same kindness and comfort you always give to others. I know things might feel heavy right now, but please remember that you don't have to figure everything out all at once. Take your time, breathe, and give yourself the same patience you so freely give to everyone else.`,

        comp: `You're stronger than you think, but you don't always have to be strong. It's okay to have days when you feel tired, uncertain, or simply don't have everything together. You deserve to be taken care of, too. I hope you never forget that difficult days don't define your entire story, and that it's okay to take things one step at a time.`,

        thanks: `Even on days when things don't go as planned, I hope you continue to see the good in yourself and believe that better days are coming. You deserve happiness, peace, and all the beautiful things life has yet to offer. I'm always cheering for you, Mikay. You are loved more than you know. And whenever life feels a little too much, I hope you remember that you don't have to face everything alone. ♡`,

        gift: {
            title: "A Lavender Night",
            text: `Tonight, do something slow just for you: a warm drink, a soft song, an early sleep. You've earned the rest. 💜`
        }
    },

    {
        name: "Shaina",
        flower: "forgetmenot",
        color: "#a9d4f5",

        msg: `Forget-me-nots are tiny but unforgettable, and that's exactly you, Shaina. Even when we're far apart, you're never out of my thoughts. You have this beautiful way of making people feel remembered and loved, even through the smallest gestures.`,

        comp: `You're loyal, thoughtful, and someone who never forgets the little things that matter. I hope you know that all the love and care you give never go unnoticed. Just as you make sure the people you love never feel forgotten, I hope you never forget how special you are, too.`,

        thanks: `No matter how far life takes us or how busy things get, you'll always have a place in my heart. Thank you for being the kind of friend whose presence remains, even from miles away. I hope life gives you countless reasons to smile and reminds you that you deserve the same thoughtfulness, love, and care that you give so freely to others. You'll always be remembered, appreciated, and loved. ♡`,

        gift: {
            title: "A Promise",
            text: `Wherever life takes us, I promise to keep making time for you. Always. 💙`
        }
    }
];


// SECRET MESSAGES INSIDE THE BUTTERFLIES

const BUTTERFLIES = [
    "Secret #1: Every one of you is someone I'd choose again.",
    "Secret #2: I smile whenever I scroll back through our chats.",
    "Secret #3: You make growing up feel less scary.",
    "Secret #4: Somewhere, I'm proud of each of you right now."
];


// HIDDEN QUOTES BEHIND THE SPARKLES

const QUOTES = [
    "A friend is someone who knows all about you and loves you anyway.",
    "Good friends are like stars: you don't always see them, but you know they're there.",
    "In the garden of friendship, kindness is the sunlight.",
    "Friends are the flowers that bloom in the garden of life.",
    "Home is wherever my people are."
];


// LITTLE REMINDER BUTTON MESSAGES

const REMINDERS = [
    "You are doing better than you think. 🌷",
    "Drink some water, then be proud of yourself.",
    "Rest is not laziness. Bloom slowly.",
    "Bad days are just weather. The garden keeps growing.",
    "You are loved in ways you haven't even noticed yet.",
    "Small steps still count. Keep going, flower."
];


// SCRAPBOOK MEMORIES

// Add a photo using: photo: "photos/our-trip.jpg"

const MEMORIES = [
    {
        caption: "The day we couldn't stop laughing",
        text: "Replace me with a real memory: where were we, and what was so funny?",
        photo: ""
    },

    {
        caption: "Our favorite hangout",
        text: "The place, the snacks, the long talks that went past closing time.",
        photo: ""
    },

    {
        caption: "That one trip",
        text: "Write the story only the five of us understand.",
        photo: ""
    },

    {
        caption: "Just us being us",
        text: "A normal day that turned into a favorite one.",
        photo: ""
    }
];

const MOMENTS = [
    "Add a favorite moment here ✿",
    "Another one: the time we…",
    "The night we stayed up talking until sunrise"
];

const JOKES = [
    "Add an inside joke here 😂",
    "Our secret word that nobody else gets",
    "\"You had to be there.\" (We were.)"
];


/* ==========================================================
   2. HELPERS
   ========================================================== */

const $ = s => document.querySelector(s);

const rand = (a, b) => Math.random() * (b - a) + a;

const pick = a => a[Math.floor(Math.random() * a.length)];

const COLORS = [
    "#f7c6d9",
    "#d9c9f0",
    "#c5e3f6",
    "#fff1c9",
    "#f4a9c8"
];


// SWITCH SCREENS

function show(id) {
    document.querySelectorAll(".screen").forEach(s => {
        s.classList.toggle("active", s.id === id);
    });

    window.scrollTo(0, 0);
}


// TOAST MESSAGE

let toastTimer;

function toast(text, ms = 4500) {
    const t = $("#toast");

    t.textContent = text;
    t.classList.add("on");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        t.classList.remove("on");
    }, ms);
}


// FLOATING HEARTS AND FLOWERS

function floaty(ch, x, y) {
    const s = document.createElement("span");

    s.className = "heart";
    s.textContent = ch;

    s.style.cssText = `
        left: ${x}px;
        top: ${y}px;
        color: ${pick(["#e56b9a", "#b08be0", "#7fb8e6"])};
    `;

    document.body.appendChild(s);

    setTimeout(() => s.remove(), 2800);
}


// ANIMATION BURST

function burst(x, y, n = 12) {
    for (let i = 0; i < n; i++) {
        setTimeout(() => {
            floaty(
                pick(["♡", "✿", "✦", "❀"]),
                x + rand(-70, 70),
                y + rand(-30, 30)
            );
        }, i * 45);
    }
}


// FALLING PETALS

function petal() {
    const p = document.createElement("i");
    const s = rand(8, 15);

    p.className = "petal";

    p.style.cssText = `
        left: ${rand(0, 100)}vw;
        width: ${s}px;
        height: ${s * 1.3}px;
        background: ${pick(COLORS)};
        animation-duration: ${rand(9, 16)}s;
        --dx: ${rand(-15, 15)}vw;
    `;

    $("#petals").appendChild(p);

    setTimeout(() => p.remove(), 17000);
}


// AUTOMATIC PETALS AND FLOATING HEARTS

setInterval(petal, 900);

setInterval(() => {
    if ($("#garden").classList.contains("active")) {
        floaty(
            "♡",
            rand(20, innerWidth - 20),
            innerHeight - 70
        );
    }
}, 2500);


/* ==========================================================
   3. THE FLOWERS
   DRAWN AS SVG SO THEY STAY CRISP
   ========================================================== */

// FLOWER STEM

const stem = () => `
    <path
        d="M50 162C46 125 55 100 50 62"
        stroke="#86ad82"
        stroke-width="4"
        fill="none"
        stroke-linecap="round"
    />

    <ellipse
        cx="36"
        cy="130"
        rx="14"
        ry="6"
        fill="#a9c4a0"
        transform="rotate(-30 36 130)"
    />

    <ellipse
        cx="64"
        cy="112"
        rx="14"
        ry="6"
        fill="#a9c4a0"
        transform="rotate(30 64 112)"
    />
`;


// FLOWER PETALS

const ring = (n, cx, cy, off, rx, ry, fill) =>
    Array.from({ length: n }, (_, i) => `
        <ellipse
            cx="${cx}"
            cy="${cy - off}"
            rx="${rx}"
            ry="${ry}"
            fill="${fill}"
            transform="rotate(${i * 360 / n} ${cx} ${cy})"
        />
    `).join("");


// FLOWER CENTER

const dot = (x, y, r, f) => `
    <circle
        cx="${x}"
        cy="${y}"
        r="${r}"
        fill="${f}"
    />
`;


// FORGET-ME-NOT FLOWER

const bloom = (x, y) =>
    ring(5, x, y, 7, 4.6, 6, "#8ec5f0") +
    dot(x, y, 3, "#ffe27a");


// FLOWER DESIGNS

const ART = {

    sunflower: () =>
        stem() +
        `
        <g class="head spin">
            ${ring(14, 50, 52, 24, 7, 16, "#ffd45c")}
            ${ring(14, 50, 52, 18, 6, 12, "#f6b93b")}
            ${dot(50, 52, 14, "#7a4a2b")}
            ${dot(50, 52, 8, "#4e2e1b")}
        </g>
        `,


    tulip: () =>
        stem() +
        `
        <g class="head nod">
            <path
                d="M32 64C27 38 36 26 48 24C46 40 46 54 50 66Z"
                fill="#f48fb1"
            />

            <path
                d="M68 64C73 38 64 26 52 24C54 40 54 54 50 66Z"
                fill="#f06a9b"
            />

            <path
                d="M39 64C37 42 45 32 50 26C55 32 63 42 61 64Z"
                fill="#f9b4cd"
            />
        </g>
        `,


    daisy: () =>
        stem() +
        `
        <g class="head pulse">
            ${ring(12, 50, 52, 22, 6, 15, "#ffffff")}
            ${dot(50, 52, 11, "#ffd54f")}
            ${dot(50, 52, 5, "#f2b632")}
        </g>
        `,


    lavender: () =>
        stem() +
        `
        <g class="buds">
            ${Array.from({ length: 9 }, (_, i) => {
                const y = 22 + i * 8;
                const c = ["#b79ced", "#9d7fe0", "#cdb8f5"][i % 3];

                return `
                    <ellipse
                        cx="43"
                        cy="${y}"
                        rx="5"
                        ry="8"
                        fill="${c}"
                        transform="rotate(-25 43 ${y})"
                    />

                    <ellipse
                        cx="57"
                        cy="${y + 4}"
                        rx="5"
                        ry="8"
                        fill="${c}"
                        transform="rotate(25 57 ${y + 4})"
                    />
                `;
            }).join("")}

            <ellipse
                cx="50"
                cy="12"
                rx="4"
                ry="8"
                fill="#9d7fe0"
            />
        </g>
        `,


    forgetmenot: () =>
        stem() +
        `
        <path
            d="M50 90C40 80 36 76 34 72M50 80C58 72 62 68 66 66"
            stroke="#86ad82"
            stroke-width="2.5"
            fill="none"
        />

        <g class="head twinkle">
            ${bloom(50, 48)}
            ${bloom(32, 72)}
            ${bloom(68, 64)}
            ${bloom(40, 30)}
            ${bloom(62, 36)}
        </g>
        `
};


// CREATE SVG FLOWER

const svg = f => `
    <svg viewBox="0 0 100 165" aria-hidden="true">
        ${ART[f.flower]()}
    </svg>
`;


// DISPLAY MINI FLOWERS ON WELCOME SCREEN

$("#miniGarden").innerHTML = FRIENDS.map((f, i) => `
    <div class="flower mini" style="--d:${.3 + i * .25}s">
        ${svg(f)}
    </div>
`).join("");


// DISPLAY FLOWERS ON GARDEN SCREEN

$("#flowers").innerHTML = FRIENDS.map((f, i) => `
    <button
        class="flower"
        data-i="${i}"
        style="--d:${.2 + i * .2}s"
        aria-label="Open ${f.name}'s letter"
    >
        ${svg(f)}
        <span class="tag">${f.name}</span>
    </button>
`).join("");


// OPEN LETTER WHEN A FLOWER IS CLICKED

document.querySelectorAll("#flowers .flower").forEach(b => {
    b.onclick = () => openLetter(+b.dataset.i);
});


/* ==========================================================
   4. GARDEN DECORATIONS
   BUTTERFLIES AND SPARKLES
   ========================================================== */

function decorateGarden() {
    const g = $("#garden");

    if (g.dataset.done) return;

    g.dataset.done = 1;


    // BUTTERFLIES

    BUTTERFLIES.forEach((m, i) => {
        const b = document.createElement("button");

        b.className = "butterfly";
        b.textContent = "🦋";

        b.setAttribute(
            "aria-label",
            "A butterfly with a secret"
        );

        b.style.cssText = `
            top: ${14 + i * 14}%;
            animation-delay: ${-i * 6.5}s;
            filter: hue-rotate(${i * 80}deg);
        `;

        b.onclick = e => {
            toast("🦋 " + m, 5500);
            burst(e.clientX, e.clientY, 8);
        };

        g.appendChild(b);
    });


    // SPARKLES AND HIDDEN QUOTES

    QUOTES.forEach((q, i) => {
        const s = document.createElement("button");

        s.className = "spark";
        s.textContent = "✦";

        s.setAttribute(
            "aria-label",
            "A hidden quote"
        );

        s.style.cssText = `
            left: ${8 + rand(0, 80)}%;
            top: ${22 + rand(0, 22)}%;
            animation-delay: ${i * .5}s;
        `;

        s.onclick = e => {
            toast("✦ " + q, 6000);
            burst(e.clientX, e.clientY, 6);
        };

        g.appendChild(s);
    });
}


// CLICKING THE GARDEN CREATES SPARKLES

$("#garden").addEventListener("pointerdown", e => {
    if (!e.target.closest("button")) {
        burst(e.clientX, e.clientY, 6);
    }
});


/* ==========================================================
   5. LETTERS
   ENVELOPE → LETTER → GIFT BOX → EDIT/SAVE
   ========================================================== */

let cur = 0;
let editing = false;

const visited = new Set();

const FIELDS = [
    "msg",
    "comp",
    "thanks"
];


// SAVE AND LOAD LETTER EDITS

function stored(i, val) {
    try {
        return val
            ? localStorage.setItem(
                "gardenLetter" + i,
                JSON.stringify(val)
            )
            : JSON.parse(
                localStorage.getItem("gardenLetter" + i)
            );

    } catch (e) {
        return null;
    }
}


// EDIT LETTER CONTENT

function setEdit(on) {
    editing = on;

    FIELDS.forEach(k => {
        $("#l-" + k).contentEditable = on;
    });

    $("#editBtn").textContent = on
        ? "Save letter ✓"
        : "Edit this letter ✎";
}


// RESET GIFT BOX

function resetGift() {
    $("#gift").innerHTML = `
        <button
            class="giftbtn"
            id="giftBtn"
            aria-label="Open your surprise gift"
        >
            🎁
        </button>

        <p class="small">
            Tap for your surprise
        </p>
    `;


    // OPEN GIFT

    $("#giftBtn").onclick = e => {
        const b = e.currentTarget;

        b.classList.add("shake");

        setTimeout(() => {
            const r = b.getBoundingClientRect();
            const g = FRIENDS[cur].gift;

            burst(
                r.x + r.width / 2,
                r.y,
                18
            );

            $("#gift").innerHTML = `
                <div class="reveal">
                    <h4>${g.title}</h4>
                    <p>${g.text}</p>
                </div>
            `;

        }, 700);
    };
}


// OPEN A FRIEND'S LETTER

function openLetter(i) {
    cur = i;

    const f = FRIENDS[i];
    const t = { ...f, ...(stored(i) || {}) };

    $("#modal").style.setProperty("--c", f.color);
    $("#modal").hidden = false;

    $("#envelope").className = "envelope";

    $("#envWrap").hidden = false;
    $("#letter").hidden = true;

    $("#lName").textContent = `Dear ${f.name},`;

    FIELDS.forEach(k => {
        $("#l-" + k).textContent = t[k];
    });

    $("#sign").textContent = SIGN;

    resetGift();
    setEdit(false);

    $("#envelope").focus();
}


// ENVELOPE OPENING ANIMATION

$("#envelope").onclick = () => {

    $("#envelope").classList.add("open");

    setTimeout(() => {

        $("#envWrap").hidden = true;
        $("#letter").hidden = false;

        $("#letter").scrollTop = 0;

        burst(
            innerWidth / 2,
            innerHeight / 2,
            10
        );

    }, 1300);
};


// EDIT AND SAVE LETTER

$("#editBtn").onclick = () => {

    if (editing) {

        stored(
            cur,
            Object.fromEntries(
                FIELDS.map(k => [
                    k,
                    $("#l-" + k).textContent.trim()
                ])
            )
        );

        toast("Letter saved ♡", 2500);
    }

    setEdit(!editing);
};


// CLOSE LETTER

function closeLetter() {
    $("#modal").hidden = true;

    visited.add(cur);

    if (visited.size === FRIENDS.length) {
        visited.add("done");

        toast(
            "You opened every letter ♡ The final note is waiting for you…",
            6500
        );
    }
}


// BACK BUTTONS

document.querySelectorAll(".js-close").forEach(b => {
    b.onclick = closeLetter;
});


// CLICK OUTSIDE MODAL TO CLOSE

$("#modal").addEventListener("pointerdown", e => {
    if (e.target.id === "modal") {
        closeLetter();
    }
});


// ESCAPE KEY TO CLOSE MODAL

document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !$("#modal").hidden) {
        closeLetter();
    }
});


/* ==========================================================
   6. SCRAPBOOK
   ========================================================== */


// CREATE POLAROID PHOTO FRAMES

$("#polaroids").innerHTML = MEMORIES.map((m, i) => `
    <figure
        class="polaroid"
        style="--r:${[-3, 2, -2, 3][i % 4]}deg"
    >

        <label
            class="photo"
            ${m.photo ? `style="background-image:url('${m.photo}')"` : ""}
        >

            <input type="file" accept="image/*">

            <span>
                ${m.photo ? "" : "＋ Add a photo"}
            </span>

        </label>

        <figcaption>
            ${m.caption}
        </figcaption>

        <p>
            ${m.text}
        </p>

    </figure>
`).join("");


// DISPLAY SELECTED PHOTOS

document.querySelectorAll(".photo input").forEach(inp => {

    inp.onchange = () => {

        const file = inp.files[0];

        if (!file) return;

        const label = inp.parentElement;

        label.style.backgroundImage =
            `url('${URL.createObjectURL(file)}')`;

        label.querySelector("span").textContent = "";
    };

});


// CREATE SCRAPBOOK NOTES

const notes = arr => arr.map(t => `
    <div
        class="note"
        style="--r:${rand(-3, 3).toFixed(1)}deg"
    >
        ${t}
    </div>
`).join("");


// DISPLAY FAVORITE MOMENTS AND INSIDE JOKES

$("#moments").innerHTML = notes(MOMENTS);

$("#jokes").innerHTML = notes(JOKES);


/* ==========================================================
   7. NAVIGATION & BUTTONS
   ========================================================== */


// NAVIGATION BETWEEN SCREENS

document.querySelectorAll("[data-go]").forEach(b => {

    b.onclick = () => {
        show(b.dataset.go);
    };

});


// ENTER THE GARDEN

$("#enterBtn").onclick = () => {

    show("garden");

    decorateGarden();

    if (!musicOn) {
        toggleMusic();
    }

};


// LITTLE REMINDER BUTTON

$("#reminderBtn").onclick = e => {

    toast("💌 " + pick(REMINDERS));

    burst(
        e.clientX,
        e.clientY,
        8
    );

};


/* ==========================================================
   8. MUSIC
   SOFT, DREAMY NOTES GENERATED IN THE BROWSER
   NO AUDIO FILE NEEDED
   ========================================================== */

// To use your own song instead, add:
// <audio id="song" src="song.mp3" loop></audio>
// to index.html and call song.play() / song.pause()
// inside toggleMusic().

let ac;
let master;
let musicOn = false;
let musicTimer;

const SCALE = [
    261.63,
    293.66,
    329.63,
    392,
    440,
    523.25,
    587.33
];


// SET UP AUDIO

function setupAudio() {

    ac = new (
        window.AudioContext ||
        window.webkitAudioContext
    )();

    master = ac.createGain();

    master.gain.value = .7;

    master.connect(ac.destination);


    // DREAMY ECHO

    const delay = ac.createDelay();

    delay.delayTime.value = .45;

    const fb = ac.createGain();

    fb.gain.value = .45;

    master.connect(delay);

    delay.connect(fb);

    fb.connect(delay);

    delay.connect(ac.destination);
}


// GENERATE A MUSICAL NOTE

function note() {

    const o = ac.createOscillator();
    const g = ac.createGain();

    const t = ac.currentTime;

    o.type = "sine";

    o.frequency.value =
        pick(SCALE) * (Math.random() < .3 ? .5 : 1);


    // NOTE VOLUME AND FADE

    g.gain.setValueAtTime(0, t);

    g.gain.linearRampToValueAtTime(.07, t + .4);

    g.gain.exponentialRampToValueAtTime(
        .0001,
        t + 3.4
    );


    // CONNECT AUDIO

    o.connect(g);

    g.connect(master);

    o.start(t);

    o.stop(t + 3.5);
}


// TURN MUSIC ON OR OFF

function toggleMusic() {

    if (!ac) {

        try {
            setupAudio();

        } catch (e) {

            toast("Music isn't supported in this browser.");

            return;
        }
    }


    musicOn = !musicOn;


    if (musicOn) {

        ac.resume();

        note();

        musicTimer = setInterval(() => {

            note();

            if (Math.random() < .35) {
                setTimeout(note, 400);
            }

        }, 1300);

    } else {

        clearInterval(musicTimer);
    }


    // UPDATE MUSIC BUTTON

    $("#musicBtn").classList.toggle(
        "off",
        !musicOn
    );

    $("#musicBtn").setAttribute(
        "aria-pressed",
        musicOn
    );

}


// MUSIC BUTTON CLICK EVENT

$("#musicBtn").onclick = toggleMusic;


// INITIAL MUSIC BUTTON STATE

$("#musicBtn").classList.add("off");
