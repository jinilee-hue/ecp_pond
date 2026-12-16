// POND landing frame — everything the frame shows.
// Drop an image at the given path and it replaces the placeholder; no code change needed.
window.POND = {
  design: [1280, 800],

  games: {
    capybara: { name: 'Wake the Capybara', short: 'Capybara', url: 'https://jinilee-hue.github.io/Wake-the-Capybara/b.html' },
    gacha:    { name: 'Word Gacha',        short: 'Gacha',    url: 'https://jinilee-hue.github.io/Word-Gacha/' },
    abc:      { name: 'ABC Magic',         short: 'ABC',      url: null },   // not built yet → "Coming soon"
  },

  // ① book-shaped thumbnails on the POND launcher (image 451 × 582); label = 구분 under the book; each opens one landing
  thumbs: [
    { kind: 'phonics', label: 'Phonics',      img: 'assets/thumb/bookcover-phonics.jpg',      landing: 1 },
    { kind: 'song',    label: 'Song Studio',  img: 'assets/thumb/bookcover-song-studio.jpg',  landing: 2 },
    { kind: 'quest',   label: 'Quest Studio', img: 'assets/thumb/bookcover-quest-studio.jpg', landing: 3 },
  ],
  selected: 0,   // thumbnail selected when the launcher opens (purple border + PREVIEW / START)

  // launcher sample text (from the Zeplin POND launcher)
  launcher: {
    title: 'Jump Up 1-1',
    course: 'STEP UP · Jump Up 1',
    students: '5/23',
    shared: '14',
    user: 'Balleria',
    copyright: 'Copyright © 2023 Poly Inspiration. All Right Reserved. | Ver. 1.2.10',
  },

  // ② landings: 1280 × 800 spread = left page 640 × 800 + right page 640 × 800; the POND menu sits over the left page.
  // buttons = this landing's own set of the three game buttons (Phonics = ref, Song Studio = soft3d, Quest Studio = badge).
  // spreads = candidate 1280 × 800 images shown across both pages (pick one with the strip at the top of the window);
  // without spreads the left / right page images are used.
  landings: [
    { name: 'Phonics',      left: 'assets/landing/1-left.png', right: 'assets/landing/1-right.png',
      spreads: [
        'assets/landing/phonics/poly-phonics-alphabet-crystal-cave.jpg',
        'assets/landing/phonics/poly-phonics-alphabet-expedition-map.jpg',
        'assets/landing/phonics/poly-phonics-alphabet-sky-islands.jpg',
        'assets/landing/phonics/poly-phonics-pastel-library.jpg',
        'assets/landing/phonics/poly-phonics-pastel-night-camp.jpg',
        'assets/landing/phonics/poly-phonics-pastel-train.jpg',
        'assets/landing/phonics/poly-soft3d-adventure-explore.jpg',
        'assets/landing/phonics/poly-soft3d-adventure-map.jpg',
      ],
      buttons: { capybara: 'assets/btn/phonics/speak.png', gacha: 'assets/btn/phonics/gacha.png', abc: 'assets/btn/phonics/abc.png' } },
    { name: 'Song Studio',  left: 'assets/landing/2-left.png', right: 'assets/landing/2-right.png',
      spreads: [
        'assets/landing/song/poly-phonics-craft-song-park.jpg',
        'assets/landing/song/poly-phonics-craft-song-stage-simple.jpg',
        'assets/landing/song/poly-phonics-craft-song-stage.jpg',
        'assets/landing/song/poly-phonics-dance-room-ref-3.jpg',
        'assets/landing/song/poly-soft3d-dance-room.jpg',
        'assets/landing/song/poly-soft3d-dance-stage.jpg',
      ],
      buttons: { capybara: 'assets/btn/song/speak.png', gacha: 'assets/btn/song/gacha.png', abc: 'assets/btn/song/abc.png' } },
    { name: 'Quest Studio', left: 'assets/landing/3-left.png', right: 'assets/landing/3-right.png',
      spreads: [
        'assets/landing/quest/sparky-mystery-style-attic.jpg',
        'assets/landing/quest/sparky-mystery-style-attic2.jpg',
        'assets/landing/quest/sparky-mystery-style-garden.jpg',
        'assets/landing/quest/sparky-mystery-style-garden2.jpg',
        'assets/landing/quest/sparky-mystery-style-library.jpg',
        'assets/landing/quest/sparky-mystery-style-library2.jpg',
        'assets/landing/quest/sparky-mystery-style-ruins.jpg',
      ],
      buttons: { capybara: 'assets/btn/quest/speak.png', gacha: 'assets/btn/quest/gacha.png', abc: 'assets/btn/quest/abc.png' } },
  ],

  // ③ the three game buttons, top right (image 140 × 140, shown at 70 × 70); img = fallback when a landing has no buttons set
  buttons: [
    { game: 'capybara', img: 'assets/btn/1.png' },
    { game: 'gacha',    img: 'assets/btn/2.png' },
    { game: 'abc',      img: 'assets/btn/3.png' },
  ],

  // POND menu (Lesson Plan) sample rows — same as the current e-book viewer.
  // [title, activity, button]: button 'ai' = the round "AI" book button (from the user's GI button, GI → AI); default = screen button.
  menu: {
    unit: 'Unit 1 Lesson 1',
    classNo: 1,
    objectives: [
      ['Words to Know', 'Flying Flashcards'],
      ['Word Play 1', 'Spin the Wheel'],
      ['Word Play 2', 'Blow the Bubble'],
      ['AI Activity', 'Coming soon', 'ai'],   // row title not decided yet — placeholder
    ],
  },
};
