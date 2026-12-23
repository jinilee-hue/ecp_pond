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
    { kind: 'song',    label: 'Song Studio',  img: 'assets/thumb/bookcover-song-studio.png',  landing: 2 },
    { kind: 'quest',   label: 'Quest Studio', img: 'assets/thumb/bookcover-quest-studio.png', landing: 3 },
    { kind: 'story',   label: 'Story Studio', img: 'assets/thumb/bookcover-story-studio.png', landing: 4 },   // 기획서 2 (261221): png 340 × 454, title version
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
  // gameButtons: true = the three game buttons (③) show on that landing; only Phonics has them (2026-12-23).
  // buttons = optional per-landing override of the game buttons ({ capybara, gacha, abc } → image); none set since the 1차 피드백.
  // spreads = 1280 × 800 image shown across both pages (one per landing since the 1차 피드백; with 2+ the strip at the top of the window lets you compare);
  // without spreads the left / right page images are used.
  landings: [
    { name: 'Phonics',      left: 'assets/landing/1-left.png', right: 'assets/landing/1-right.png',
      spreads: ['assets/landing/phonics/poly-phonics-alphabet-sky-islands.jpg'],   // 1차 피드백 (261221): 3안 하늘 섬
      gameButtons: true,
    },
    { name: 'Song Studio',  left: 'assets/landing/2-left.png', right: 'assets/landing/2-right.png',
      spreads: ['assets/landing/song/poly-phonics-craft-song-stage-simple.jpg'],   // 1차 피드백 (261221): 2안 심플 무대
    },
    { name: 'Quest Studio', left: 'assets/landing/3-left.png', right: 'assets/landing/3-right.png',
      spreads: ['assets/landing/quest/sparky-woodland-footprint-trail.jpg'],
    },
    { name: 'Story Studio', left: 'assets/landing/4-left.png', right: 'assets/landing/4-right.png',
      spreads: ['assets/landing/story/story-studio.png'],   // 기획서 2 (261221): owl + open book, png 1280 × 800 (+ 640 × 800 left / right)
    },
  ],

  // ③ the three game buttons, top right (image 140 × 140, shown at 70 × 70) — 1안 보라 테두리 (1차 피드백); shown only where landings[].gameButtons is true
  buttons: [
    { game: 'capybara', img: 'assets/btn/phonics/speak.png' },
    { game: 'gacha',    img: 'assets/btn/phonics/gacha.png' },
    { game: 'abc',      img: 'assets/btn/phonics/abc.png' },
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
      ['Story Studio', 'Coming soon', 'ai'],
    ],
  },
};
