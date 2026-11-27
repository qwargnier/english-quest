// ============================================================
//  IMAGES & VIDÉOS DES FILMS
//  poster : affiche (Wikipédia)
//  videos : bandes-annonces YouTube (id = ce qui suit "watch?v=" dans l'URL)
//  Pour ajouter une vidéo : copie une ligne { id, title } et change l'id.
//  Si une vidéo ne s'affiche pas dans l'app, un bouton "Ouvrir sur YouTube" est proposé.
// ============================================================
window.MEDIA = {
  pirates: {
    poster: "https://upload.wikimedia.org/wikipedia/en/8/89/Pirates_of_the_Caribbean_-_The_Curse_of_the_Black_Pearl.png",
    videos: [
      { id: "naQr0uTrH_s", title: "The Curse of the Black Pearl — Official Trailer (2003)" },
      { id: "uEQDmDV7PUs", title: "The Curse of the Black Pearl — Trailer (HD)" },
    ],
  },
  lotr: {
    poster: "https://upload.wikimedia.org/wikipedia/en/f/fb/Lord_Rings_Fellowship_Ring.jpg",
    videos: [
      { id: "V75dMMIW2B4", title: "The Fellowship of the Ring — Official Trailer #1 (2001)" },
      { id: "-VRdj-hFKc8", title: "The Fellowship of the Ring — Trailer 1 (HD)" },
    ],
  },
  vikings: {
    poster: "https://upload.wikimedia.org/wikipedia/en/c/c1/Vikings_Season_1.jpg",
    videos: [
      { id: "7rcozIVtujw", title: "Vikings — Official Trailer (HISTORY)" },
    ],
  },
  peaky: {
    poster: "https://upload.wikimedia.org/wikipedia/en/e/e8/Peaky_Blinders_titlecard.jpg",
    videos: [
      { id: "EM12mcTEI88", title: "Peaky Blinders — Series launch trailer (BBC)" },
    ],
  },
  jurassic: {
    poster: "https://upload.wikimedia.org/wikipedia/en/e/e7/Jurassic_Park_poster.jpg",
    videos: [
      { id: "_jKEqDKpJLw", title: "Jurassic Park — Theatrical Trailer (Amblin, 1993)" },
      { id: "QWBKEmWWL38", title: "Jurassic Park — Official Trailer #1 (1993)" },
    ],
  },
  hogwarts: {
    poster: "https://upload.wikimedia.org/wikipedia/en/7/7a/Harry_Potter_and_the_Philosopher%27s_Stone_banner.jpg",
    videos: [
      { id: "VyHV0BRtdxo", title: "Harry Potter and the Sorcerer's Stone — Official Trailer (2001)" },
    ],
  },
  starwars: {
    poster: "https://upload.wikimedia.org/wikipedia/en/8/87/StarWarsMoviePoster1977.jpg",
    videos: [
      { id: "L-_xHEv0l-w", title: "Star Wars: A New Hope — Trailer #1 (1977)" },
      { id: "WcfYsJ1FRWU", title: "Star Wars (1977) — Official Trailer" },
    ],
  },
  gladiator: {
    poster: "https://upload.wikimedia.org/wikipedia/en/f/fb/Gladiator_%282000_film_poster%29.png",
    videos: [
      { id: "uvbavW31adA", title: "Gladiator — Trailer #1 (2000)" },
      { id: "MfM79O9O2MA", title: "Gladiator — Official Trailer (2000)" },
    ],
  },
};
