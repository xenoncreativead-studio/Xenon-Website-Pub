/*
 * Xenon site content — edit this file to update the page.
 *
 * CONTACT: replace the placeholder values once you have them.
 * SHOWREEL: each item renders one 9:16 tile.
 *   - thumbnail: path to an image (e.g. "assets/reel/serum.jpg"); leave "" to show the styled concept card.
 *   - videoUrl:  link to the live video (Instagram, YouTube…); leave "" and the tile is not a link.
 *   - isConcept: true shows the CONCEPT label. Set false ONLY for real client work.
 * SCRIPTS: the "Inside the scripts" concept examples.
 */
window.XENON = {
  contact: {
    email: "[email@xenon.in]",          // e.g. "hello@yourdomain.in"
    whatsapp: "[+91 __________]",       // e.g. "+91 98xxxxxxxx"
    instagram: "[@handle]",             // e.g. "@xenon.ads"
    turnaround: "[__ days]",            // e.g. "5 days"
    revisions: "[__]"                   // e.g. "2"
  },

  showreel: [
    {
      title: "Serum, honest first try",
      category: "Skincare",
      format: "9:16 Reel",
      language: "Hinglish",
      hook: "Main 3 serum try kar chuki hoon. Ye wala alag nikla.",
      tone: "rose",
      thumbnail: "",
      videoUrl: "",
      isConcept: true
    },
    {
      title: "The dosa batter test",
      category: "Kitchen appliance",
      format: "9:16 Short",
      language: "Hinglish",
      hook: "Ye mixer sach mein dosa batter smooth banata hai? Dekhte hain.",
      tone: "amber",
      thumbnail: "",
      videoUrl: "",
      isConcept: true
    },
    {
      title: "A café that lets you work",
      category: "Café",
      format: "9:16 Reel",
      language: "Hinglish",
      hook: "Bandra mein finally ek café mila jahan laptop bhi chalta hai.",
      tone: "teal",
      thumbnail: "",
      videoUrl: "",
      isConcept: true
    },
    {
      title: "Kurta unboxing",
      category: "Ethnic wear",
      format: "9:16 Unboxing",
      language: "Hinglish",
      hook: "Online kurta order kiya tha. Fit dekh ke main shock ho gayi.",
      tone: "blue",
      thumbnail: "",
      videoUrl: "",
      isConcept: true
    },
    {
      title: "Sofa deep clean, before/after",
      category: "Home services",
      format: "9:16 Reel",
      language: "Hindi",
      hook: "Sofa pe do saal ke chai ke daag. Do ghante baad dekho.",
      tone: "green",
      thumbnail: "",
      videoUrl: "",
      isConcept: true
    },
    {
      title: "Straight from the factory",
      category: "Cookware maker",
      format: "9:16 Short",
      language: "Hinglish",
      hook: "Ye kadhai seedha factory se aati hai. Beech mein koi dukaan nahi.",
      tone: "steel",
      thumbnail: "",
      videoUrl: "",
      isConcept: true
    }
  ],

  scripts: [
    {
      title: "Skincare serum",
      meta: "30s Reel · Hinglish · 9:16",
      beats: [
        ["Hook", "0–3s", "“Main 3 serum try kar chuki hoon. Ye wala alag nikla.”"],
        ["Problem", "3–10s", "“Har serum pehle hafte glow deta hai. Phir wahi dull skin, aur upar se sticky.”"],
        ["Solution & proof", "10–25s", "Morning and night for two weeks. “Light hai, jaldi absorb hota hai.” Day 1 and day 14, side by side."],
        ["CTA", "Last 5s", "“Link bio mein hai. Khud try karo.”"]
      ],
      alts: ["“Dull skin ka koi shortcut nahi hota. Ya hota hai?”", "“Ye serum maine sirf packaging ke liye liya tha.”"]
    },
    {
      title: "Mixer grinder",
      meta: "25s Short · Hinglish · 9:16",
      beats: [
        ["Hook", "0–3s", "“Ye mixer sach mein dosa batter smooth banata hai? Dekhte hain.”"],
        ["Problem", "3–10s", "“Purana mixer garam ho jaata hai, aur batter mein daane reh jaate hain.”"],
        ["Solution & proof", "10–25s", "Soaked rice and urad dal, four minutes. Batter rubbed between fingers: smooth. Hand on the jar: still cool."],
        ["CTA", "Last 5s", "“Website pe order karo.”"]
      ],
      alts: ["“Mummy ne bola ye mixer nahi chalega. Chalo test karte hain.”", "“Four minutes. Ek bhi daana nahi.”"]
    },
    {
      title: "Neighbourhood café",
      meta: "20s Reel · English + Hinglish · 9:16",
      beats: [
        ["Hook", "0–3s", "“Bandra mein finally ek café mila jahan laptop bhi chalta hai.”"],
        ["Problem", "3–10s", "“Most cafés: one socket, loud music, and a look if you stay past one coffee.”"],
        ["Solution & proof", "10–25s", "A plug at every table, the Wi-Fi speed on screen, the quiet corner upstairs, the cold coffee poured."],
        ["CTA", "Last 5s", "“Save this. Come by this week.”"]
      ],
      alts: ["“Work from café, but actually work.”", "“Is café mein koi aapko uthne ko nahi bolega.”"]
    }
  ]
};
