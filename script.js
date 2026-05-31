/* ═══════════════════════════════════════════════════════════════════
   THE BACKLOG – script.js

Kjernefunksjonalitet:
- localStorage brukes til lagring og henting av data
- map/filter/sort brukes til rendering og filtrering av UI
- reduce brukes til statistikk og måling av lagringsbruk
- destructuring brukes konsekvent i hele kodebasen
- hendelsesstyrt brukergrensesnitt med full interaksjon

Funksjoner:
- språkveksling NO/EN
- Backlog / Eier / Ønskeliste-system
- mediatyper med type-spesifikke felter
- opplasting av forsidebilder (FileReader → base64 → localStorage)
- lagringsmåler med varslingsnivåer

═══════════════════════════════════════════════════════════════════ */

const LS_KEY = "backlog_v1";
const LS_LANG = "backlog_lang";

// ─────────────────────────────────────────────────────────────────
// OVERSETTELSER
// Inkluderer type-spesifikke varianter for status og sjanger-plassholder
// ─────────────────────────────────────────────────────────────────
const TX = {
  en: {
    sub: "Your media list",
    tabBacklog: "Backlog",
    tabOwned: "Owned",
    tabWish: "Wishlist",
    formNew: "NEW ENTRY",
    formEdit: "EDIT",
    lblListe: "List",
    optListeBacklog: "📋 Backlog",
    optListeOwned: "📦 Owned",
    optListeWish: "⭐ Wishlist",
    lblType: "Type",
    ttFilm: "Film",
    ttSerie: "Series",
    ttSpill: "Game",
    ttBok: "Book",
    ttMusikk: "Music",
    ttAnnet: "Other",
    lblCustomType: "What is it?",
    customTypePh: "e.g. Podcast, Comic, Board game…",
    lblTittel: "Title *",
    tittelPh: "Title of the work",
    lblDirector: "Director",
    directorPh: "e.g. Christopher Nolan",
    lblCreator: "Creator(s)",
    creatorPh: "e.g. Vince Gilligan",
    lblAuthorPlural: "Author(s)",
    lblForfatter: "Author",
    forfatterPh: "e.g. George Orwell",
    lblAuthorOther: "Author(s)",
    authorOtherPh: "e.g. George Orwell",
    lblArtist: "Artist / Band",
    artistPh: "e.g. Queen",
    lblDeveloper: "Developer",
    developerPh: "e.g. Rockstar Games",
    lblSjanger: "Genre",
    // Sjanger-plassholdere per medietype
    sjangerPhFilm: "e.g. Crime, Thriller, Comedy…",
    sjangerPhSerie: "e.g. Drama, Sitcom, Documentary…",
    sjangerPhSpill: "e.g. Action, RPG, Platformer…",
    sjangerPhBok: "e.g. Fantasy, Horror, Historical fiction…",
    sjangerPhMusikk: "e.g. Rock, Jazz, Hip-hop…",
    sjangerPh: "e.g. Sci-fi, Crime, RPG…", // fallback for Annet
    lblAr: "Year",
    arPh: "Release year",
    lblPlatform: "Platform / Format",
    platNone: "— none / not selected —",
    lblBokLang: "Language (book)",
    optLangOther: "Other",
    lblOwned: "Own physically?",
    lblExtra: "Extra info",
    extraPh: "Any other detail…",
    lblStatus: "Status *",
    // Type-spesifikke «vil»-etiketter — vises i skjema og på kort
    optVilFilm: "Want to watch",
    optVilSerie: "Want to watch",
    optVilSpill: "Want to play",
    optVilBok: "Want to read / listen",
    optVilMusikk: "Want to listen",
    optVilAnnet: "Want to experience",
    // Type-spesifikke «replay»-etiketter
    optReplayFilm: "Rewatch",
    optReplaySerie: "Rewatch",
    optReplaySpill: "Replay",
    optReplayBok: "Reread / listen",
    optReplayMusikk: "Listen again",
    optReplayAnnet: "Experience again",
    // Generiske fallback-etiketter (brukes i filterdropdown og på kort)
    optVil: "Want to watch/play/read/listen",
    optReplay: "Rewatch / Replay / Reread",
    optPagar: "In Progress",
    optFerdig: "Finished",
    optFerdigSc: "Finished – side content remaining",
    optFerdigAch: "Finished – achievements remaining",
    lblCover: "Cover image",
    coverPh: "Click to upload",
    coverWarn: "⚠ Almost full — delete images to free space",
    storageLabel: (pct) => `💾 localStorage: ${pct}% used`,
    lblRating: "Your rating",
    lblNote: "Note",
    notePh: "Thoughts, recommendations, spoiler-free impressions…",
    lblFav: "Mark as favourite ★",
    btnSave: "Save",
    btnCancel: "Cancel",
    btnDelAll: "Delete all",
    btnReset: "Reset",
    btnQuickAdd: "＋ Add to backlog",
    foAll: "All types",
    foFilm: "🎬 Film",
    foSerie: "📺 Series",
    foSpill: "🎮 Game",
    foBok: "📚 Book",
    foMusikk: "🎵 Music",
    foAnnet: "✨ Other",
    fsAll: "All statuses",
    fsVil: "Want to watch/play/read/listen",
    fsPagar: "In Progress",
    fsFerdig: "Finished",
    fsFerdigSc: "Finished – side content",
    fsFerdigAch: "Finished – achievements",
    fsReplay: "Rewatch / Replay / Reread",
    ffAll: "All",
    ffFav: "Favourites only",
    foOwnedAll: "All",
    fsOwned: "Own physically",
    flAll: "All languages",
    flOther: "Other",
    soNew: "Newest first",
    soOld: "Oldest first",
    soAz: "Title A–Z",
    soZa: "Title Z–A",
    soRat: "Highest rating",
    soYr: "Latest year",
    soFinDesc: "Date finished (newest)",
    soFinAsc: "Date finished (oldest)",
    lblSeasons: "Seasons",
    seasonsPh: "e.g. 3",
    lblRuntime: "Runtime (min)",
    runtimePh: "e.g. 148",
    lblDateFinished: "Date finished",
    bannerOwned: "📦 Showing your collection — click ＋ to add to backlog",
    bannerWish: "⭐ Showing wishlist — things you want to experience",
    gridHeadBacklog: "BACKLOG",
    gridHeadOwned: "COLLECTION",
    gridHeadWish: "WISHLIST",
    slTot: "Total",
    slFilm: "Films",
    slSerie: "Series",
    slSpill: "Games",
    slBok: "Books",
    slMusikk: "Music",
    slAnnet: "Other",
    slFerdig: "Finished",
    slOwned: "Owned",
    slWish: "Wishlist",
    slSnitt: "Avg ★",
    confirmOne: "Delete this entry?",
    confirmAll: "Delete the entire list?",
    confirmQuickAdd: (title) => `Add "${title}" to backlog?`,
    sokPh: "🔍 Search by title, director, author, artist, developer or genre…",
    emptyBacklogT: "BACKLOG IS EMPTY",
    emptyBacklogSub: "Add something on the left, or copy from your collection.",
    emptyOwnedT: "COLLECTION IS EMPTY",
    emptyOwnedSub: "Add things you own using the form on the left.",
    emptyWishT: "WISHLIST IS EMPTY",
    emptyWishSub: 'Select "Wishlist" in the form to add entries.',
    cardEdit: "✏ Edit",
    cardDel: "✕",
    vist: (n) => `${n} shown`,
    ownedBadge: "📦 Physical",
    // Kortetikett: bruker type-spesifikk versjon fra statusLblForType()
    stVil: "Want to watch/play/read/listen",
    stPagar: "In Progress",
    stFerdig: "Finished",
    stFerdigSc: "Finished – side content remaining",
    stFerdigAch: "Finished – achievements remaining",
    stReplay: "Rewatch / Replay / Reread",
  },
  no: {
    sub: "Din medieliste",
    tabBacklog: "Backlog",
    tabOwned: "Eier",
    tabWish: "Ønskeliste",
    formNew: "NY OPPFØRING",
    formEdit: "REDIGER",
    lblListe: "Liste",
    optListeBacklog: "📋 Backlog",
    optListeOwned: "📦 Eier",
    optListeWish: "⭐ Ønskeliste",
    lblType: "Type",
    ttFilm: "Film",
    ttSerie: "Serie",
    ttSpill: "Spill",
    ttBok: "Bok",
    ttMusikk: "Musikk",
    ttAnnet: "Annet",
    lblCustomType: "Hva er det?",
    customTypePh: "f.eks. Podkast, Tegneserie, Brettspill…",
    lblTittel: "Tittel *",
    tittelPh: "Tittel på verket",
    lblDirector: "Regissør",
    directorPh: "f.eks. Christopher Nolan",
    lblCreator: "Skaper(e)",
    creatorPh: "f.eks. Vince Gilligan",
    lblAuthorPlural: "Forfatter(e)",
    lblForfatter: "Forfatter",
    forfatterPh: "f.eks. George Orwell",
    lblAuthorOther: "Forfatter(e)",
    authorOtherPh: "f.eks. George Orwell",
    lblArtist: "Artist / Band",
    artistPh: "f.eks. Queen",
    lblDeveloper: "Utvikler",
    developerPh: "f.eks. Rockstar Games",
    lblSjanger: "Sjanger",
    // Sjanger-plassholdere per medietype
    sjangerPhFilm: "f.eks. Krim, Thriller, Komedie…",
    sjangerPhSerie: "f.eks. Drama, Sitcom, Dokumentar…",
    sjangerPhSpill: "f.eks. Action, RPG, Plattformspill…",
    sjangerPhBok: "f.eks. Fantasy, Horror, Historisk roman…",
    sjangerPhMusikk: "f.eks. Rock, Jazz, Hip-hop…",
    sjangerPh: "f.eks. Sci-fi, Krim, RPG…", // fallback for Annet
    lblAr: "År",
    arPh: "Utgivelsesår",
    lblPlatform: "Plattform / Format",
    platNone: "— ingen / ikke valgt —",
    lblBokLang: "Språk (bok)",
    optLangOther: "Annet",
    lblOwned: "Eier fysisk?",
    lblExtra: "Tilleggsinformasjon",
    extraPh: "Andre detaljer…",
    lblStatus: "Status *",
    // Type-spesifikke «vil»-etiketter
    optVilFilm: "Vil se",
    optVilSerie: "Vil se",
    optVilSpill: "Vil spille",
    optVilBok: "Vil lese / høre",
    optVilMusikk: "Vil høre",
    optVilAnnet: "Vil oppleve",
    // Type-spesifikke «replay»-etiketter
    optReplayFilm: "Se på nytt",
    optReplaySerie: "Se på nytt",
    optReplaySpill: "Spill på nytt",
    optReplayBok: "Les / hør på nytt",
    optReplayMusikk: "Hør på nytt",
    optReplayAnnet: "Opplev på nytt",
    // Generiske fallback-etiketter
    optVil: "Vil se / spille / lese / høre",
    optReplay: "Se / spill / les på nytt",
    optPagar: "I gang",
    optFerdig: "Ferdig",
    optFerdigSc: "Ferdig – sideoppdrag gjenstår",
    optFerdigAch: "Ferdig – achievements gjenstår",
    lblCover: "Forsidebilde",
    coverPh: "Klikk for å laste opp",
    coverWarn: "⚠ Nesten fullt — slett bilder for å frigjøre plass",
    storageLabel: (pct) => `💾 localStorage: ${pct}% brukt`,
    lblRating: "Din vurdering",
    lblNote: "Notat",
    notePh: "Tanker, anbefaling, spoilerfrie inntrykk…",
    lblFav: "Merk som favoritt ★",
    btnSave: "Lagre",
    btnCancel: "Avbryt",
    btnDelAll: "Slett alle",
    btnReset: "Tilbakestill",
    btnQuickAdd: "＋ Legg til backlog",
    foAll: "Alle typer",
    foFilm: "🎬 Film",
    foSerie: "📺 Serie",
    foSpill: "🎮 Spill",
    foBok: "📚 Bok",
    foMusikk: "🎵 Musikk",
    foAnnet: "✨ Annet",
    fsAll: "Alle statuser",
    fsVil: "Vil se / spille / lese / høre",
    fsPagar: "I gang",
    fsFerdig: "Ferdig",
    fsFerdigSc: "Ferdig – sideoppdrag",
    fsFerdigAch: "Ferdig – achievements",
    fsReplay: "Se / spill / les på nytt",
    ffAll: "Alle",
    ffFav: "Kun favoritter",
    foOwnedAll: "Alle",
    fsOwned: "Eier fysisk",
    flAll: "Alle språk",
    flOther: "Annet",
    soNew: "Nyeste først",
    soOld: "Eldste først",
    soAz: "Tittel A–Å",
    soZa: "Tittel Å–A",
    soRat: "Høyest rating",
    soYr: "Nyeste årstall",
    soFinDesc: "Ferdig dato (nyeste)",
    soFinAsc: "Ferdig dato (eldste)",
    lblSeasons: "Sesonger",
    seasonsPh: "f.eks. 3",
    lblRuntime: "Spilletid (min)",
    runtimePh: "f.eks. 148",
    lblDateFinished: "Dato ferdig",
    bannerOwned: "📦 Viser samlingen din — klikk ＋ for å legge til backlog",
    bannerWish: "⭐ Viser ønskelisten — ting du vil ha / oppleve",
    gridHeadBacklog: "BACKLOG",
    gridHeadOwned: "SAMLINGEN",
    gridHeadWish: "ØNSKELISTE",
    slTot: "Totalt",
    slFilm: "Filmer",
    slSerie: "Serier",
    slSpill: "Spill",
    slBok: "Bøker",
    slMusikk: "Musikk",
    slAnnet: "Annet",
    slFerdig: "Ferdig",
    slOwned: "Eier",
    slWish: "Ønskeliste",
    slSnitt: "Snitt ★",
    confirmOne: "Slett denne oppføringen?",
    confirmAll: "Slett hele listen?",
    confirmQuickAdd: (title) => `Legg "${title}" til backlog?`,
    sokPh:
      "🔍 Søk på tittel, regissør, forfatter, artist, utvikler eller sjanger…",
    emptyBacklogT: "BACKLOG ER TOM",
    emptyBacklogSub:
      "Legg til noe fra venstre, eller kopier fra samlingen din.",
    emptyOwnedT: "SAMLINGEN ER TOM",
    emptyOwnedSub: "Legg til ting du eier via skjemaet til venstre.",
    emptyWishT: "ØNSKELISTEN ER TOM",
    emptyWishSub: 'Velg "Ønskeliste" i skjemaet for å legge til.',
    cardEdit: "✏ Rediger",
    cardDel: "✕",
    vist: (n) => `${n} vist`,
    ownedBadge: "📦 Fysisk",
    stVil: "Vil se / spille / lese / høre",
    stPagar: "I gang",
    stFerdig: "Ferdig",
    stFerdigSc: "Ferdig – sideoppdrag gjenstår",
    stFerdigAch: "Ferdig – achievements gjenstår",
    stReplay: "Se / spill / les på nytt",
  },
};

// ─────────────────────────────────────────────────────────────────
// PLATTFORM-ALTERNATIVER PER TYPE
// Bok: plattform-feltet erstatter eierskap (Fysisk bok = fysisk kopi)
// Spillplattformer er på engelsk, «Annet» oversettes
// ─────────────────────────────────────────────────────────────────
const PLATFORMS_SPILL = [
  "Steam",
  "Steam Deck",
  "GOG",
  "itch.io",
  "Rockstar Games Launcher",
  "Ubisoft Connect",
  "Epic Games",
  "PC (disc)",
  "PS1",
  "PS2",
  "PS3",
  "PS4",
  "PS5",
  "Xbox",
  "Xbox 360",
  "Xbox One / Series",
  "Game Boy / GBA / SP",
  "DS / 3DS",
  "Wii",
  "Wii U",
  "Nintendo Switch / Switch 2",
];
const PLATFORMS_BOK = [
  "Fysisk bok",
  "Kindle",
  "Kobo",
  "Google Play Books",
  "Apple Books",
  "Lydbok – Audible",
  "Lydbok – Storytel",
  "Lydbok – Fabel",
  "Lydbok – Other",
  "Libary",
  "Other",
];

function getPlatforms(type) {
  if (type === "spill")
    return [...PLATFORMS_SPILL, lang === "no" ? "Annet" : "Other"];
  if (type === "bok") return PLATFORMS_BOK;
  return null;
}

const TYPE_FARGE = {
  film: "#4da6ff",
  serie: "#c47aff",
  spill: "#47ffb2",
  bok: "#ffaa47",
  musikk: "#ff6eb4",
  annet: "#a0a0b8",
};
const TYPE_EMOJI = {
  film: "🎬",
  serie: "📺",
  spill: "🎮",
  bok: "📚",
  musikk: "🎵",
  annet: "✨",
};

// ─────────────────────────────────────────────────────────────────
// SPRÅK-HJELPERE
// Standard: Engelsk. Lagres i localStorage.
// ─────────────────────────────────────────────────────────────────
let lang = localStorage.getItem(LS_LANG) || "en";
const t = () => TX[lang];

function txt(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}
function ph(id, val) {
  const el = document.getElementById(id);
  if (el) el.placeholder = val;
}

function applyLang() {
  const tx = t();

  // Topptekst og faner
  txt("hdr-sub", tx.sub);
  txt("tab-backlog-lbl", tx.tabBacklog);
  txt("tab-owned-lbl", tx.tabOwned);
  txt("tab-wish-lbl", tx.tabWish);

  // Skjematittel — viser rediger- eller ny-tilstand
  formTitle.textContent = redigerId ? tx.formEdit : tx.formNew;
  txt("btn-save-lbl", tx.btnSave);
  txt("btn-cancel-lbl", tx.btnCancel);
  txt("btn-delall-lbl", tx.btnDelAll);
  txt("btn-reset", tx.btnReset);

  // Liste-dropdown
  txt("lbl-liste", tx.lblListe);
  txt("opt-liste-backlog", tx.optListeBacklog);
  txt("opt-liste-owned", tx.optListeOwned);
  txt("opt-liste-wish", tx.optListeWish);

  // Type-tabs
  txt("lbl-type", tx.lblType);
  txt("tt-film", tx.ttFilm);
  txt("tt-serie", tx.ttSerie);
  txt("tt-spill", tx.ttSpill);
  txt("tt-bok", tx.ttBok);
  txt("tt-musikk", tx.ttMusikk);
  txt("tt-annet", tx.ttAnnet);

  // Skjema-etiketter
  txt("lbl-custom-type", tx.lblCustomType);
  txt("lbl-tittel", tx.lblTittel);
  txt("lbl-director", tx.lblDirector);
  txt("lbl-author-other", tx.lblAuthorOther);
  txt("lbl-forfatter", tx.lblForfatter);
  txt("lbl-artist", tx.lblArtist);
  txt("lbl-developer", tx.lblDeveloper);
  txt("lbl-sjanger", tx.lblSjanger);
  txt("lbl-ar", tx.lblAr);
  txt("lbl-platform", tx.lblPlatform);
  txt("lbl-boklang", tx.lblBokLang);
  txt("lbl-owned", tx.lblOwned);
  txt("lbl-extra", tx.lblExtra);
  txt("lbl-status", tx.lblStatus);
  txt("lbl-cover", tx.lblCover);
  txt("cover-ph-txt", tx.coverPh);
  txt("lbl-rating", tx.lblRating);
  txt("lbl-note", tx.lblNote);
  txt("lbl-fav", tx.lblFav);

  // Status-alternativer
  txt("opt-vil", tx.optVil);
  txt("opt-pagar", tx.optPagar);
  txt("opt-ferdig", tx.optFerdig);
  txt("opt-ferdig-sc", tx.optFerdigSc);
  txt("opt-ferdig-ach", tx.optFerdigAch);
  txt("opt-replay", tx.optReplay);
  txt("fs-replay", tx.optReplay);
  txt("opt-lang-other", tx.optLangOther);

  // Filter-alternativer
  txt("fo-all", tx.foAll);
  txt("fo-film", tx.foFilm);
  txt("fo-serie", tx.foSerie);
  txt("fo-spill", tx.foSpill);
  txt("fo-bok", tx.foBok);
  txt("fo-musikk", tx.foMusikk);
  txt("fo-annet", tx.foAnnet);
  txt("fs-all", tx.fsAll);
  txt("fs-vil", tx.fsVil);
  txt("fs-pagar", tx.fsPagar);
  txt("fs-ferdig", tx.fsFerdig);
  txt("fs-ferdig-sc", tx.fsFerdigSc);
  txt("fs-ferdig-ach", tx.fsFerdigAch);
  txt("fs-replay", tx.fsReplay);
  txt("ff-all", tx.ffAll);
  txt("ff-fav", tx.ffFav);
  txt("fo-owned-all", tx.foOwnedAll);
  txt("fo-owned-yes", tx.fsOwned);
  txt("fl-all", tx.flAll);
  txt("fl-other", tx.flOther);

  // Sorteringsalternativer
  txt("so-new", tx.soNew);
  txt("so-old", tx.soOld);
  txt("so-az", tx.soAz);
  txt("so-za", tx.soZa);
  txt("so-rat", tx.soRat);
  txt("so-yr", tx.soYr);
  txt("so-fin", tx.soFinDesc);
  txt("so-fin-asc", tx.soFinAsc);

  // Nye felt-etiketter
  txt("lbl-seasons", tx.lblSeasons);
  txt("lbl-runtime", tx.lblRuntime);
  txt("lbl-date-finished", tx.lblDateFinished);

  // Statistikk-etiketter
  txt("sl-tot", tx.slTot);
  txt("sl-film", tx.slFilm);
  txt("sl-serie", tx.slSerie);
  txt("sl-spill", tx.slSpill);
  txt("sl-bok", tx.slBok);
  txt("sl-musikk", tx.slMusikk);
  txt("sl-annet", tx.slAnnet);
  txt("sl-ferdig", tx.slFerdig);
  txt("sl-owned", tx.slOwned);
  txt("sl-wish", tx.slWish);
  txt("sl-snitt", tx.slSnitt);

  // Plassholdere
  ph("sok", tx.sokPh);
  ph("inp-tittel", tx.tittelPh);
  ph("inp-custom-type", tx.customTypePh);
  // Regissør/Skaper-plassholderen settes dynamisk i oppdaterBetingeteFelter
  ph("inp-forfatter", tx.forfatterPh);
  ph("inp-author-other", tx.authorOtherPh);
  ph("inp-artist", tx.artistPh);
  ph("inp-developer", tx.developerPh);
  // Sjanger-plassholder settes dynamisk i oppdaterBetingeteFelter
  ph("inp-ar", tx.arPh);
  ph("inp-seasons", tx.seasonsPh);
  ph("inp-runtime", tx.runtimePh);
  ph("inp-extra", tx.extraPh);
  ph("inp-note", tx.notePh);

  // Språk-knapper
  document.getElementById("lang-no").classList.toggle("active", lang === "no");
  document.getElementById("lang-en").classList.toggle("active", lang === "en");

  // Bygg plattform-chips og betingede felt-etiketter/plassholdere på nytt
  oppdaterPlatformChips();
  oppdaterBetingeteFelter();
  oppdaterUI();
}

document.getElementById("lang-no").addEventListener("click", () => {
  lang = "no";
  localStorage.setItem(LS_LANG, lang);
  applyLang();
});
document.getElementById("lang-en").addEventListener("click", () => {
  lang = "en";
  localStorage.setItem(LS_LANG, lang);
  applyLang();
});

// ─────────────────────────────────────────────────────────────────
// DATA-HJELPERE
// ─────────────────────────────────────────────────────────────────
function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
}
function hentData() {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY)) || [];
  } catch {
    return [];
  }
}
function lagreData(l) {
  localStorage.setItem(LS_KEY, JSON.stringify(l));
}

// ─────────────────────────────────────────────────────────────────
// APP-TILSTAND
// ─────────────────────────────────────────────────────────────────
let aktivType = "film";
let ratingValg = 0;
let redigerId = null;
let aktivFane = "backlog"; // 'backlog' | 'owned' | 'wishlist'
let coverBase64 = null;
let valgteFlater = []; // array med valgte plattform-strenger

// ─────────────────────────────────────────────────────────────────
// HOVED-FANER
// ─────────────────────────────────────────────────────────────────
function byttFane(fane) {
  aktivFane = fane;
  ["backlog", "owned", "wish"].forEach((f) => {
    // 'wishlist' mappes til knapp-id 'tab-wish'
    const btnId =
      f === "backlog"
        ? "tab-backlog"
        : f === "owned"
          ? "tab-owned"
          : "tab-wish";
    document
      .getElementById(btnId)
      .classList.toggle(
        "active",
        f === fane || (f === "wish" && fane === "wishlist"),
      );
  });
  inpListe.value = fane;
  oppdaterUI();
}
document
  .getElementById("tab-backlog")
  .addEventListener("click", () => byttFane("backlog"));
document
  .getElementById("tab-owned")
  .addEventListener("click", () => byttFane("owned"));
document
  .getElementById("tab-wish")
  .addEventListener("click", () => byttFane("wishlist"));

// ─────────────────────────────────────────────────────────────────
// TYPE-TABS
// ─────────────────────────────────────────────────────────────────
document.querySelectorAll(".type-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document
      .querySelectorAll(".type-tab")
      .forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    aktivType = tab.dataset.type;
    valgteFlater = []; // tøm plattformvalg ved typebytte
    oppdaterPlatformChips();
    oppdaterBetingeteFelter();
  });
});

// ─────────────────────────────────────────────────────────────────
// BETINGEDE FELT — SYNLIGHET
// Enkel kilde til sannhet — kalles alltid etter typeendringer.
// Hvert felt-gruppe mappes nøyaktig til hvilke typer som skal vise det.
// ─────────────────────────────────────────────────────────────────
// Ferdig-dato felt — separat funksjon slik at statusendring kan kalle den direkte
function oppdaterDateFinished() {
  const ferdigeStatuser = ["ferdig", "ferdig-sc", "ferdig-ach"];
  const erFerdig = ferdigeStatuser.includes(inpStatus.value);
  document
    .getElementById("fg-date-finished")
    .classList.toggle("visible", erFerdig);
}

function oppdaterBetingeteFelter() {
  const show = (id, condition) =>
    document.getElementById(id).classList.toggle("visible", condition);

  // Egendefinert type-etikett — kun Annet
  show("fg-custom-type", aktivType === "annet");

  // Regissør / Skaper(e) — Film får «Regissør», Serie og Annet får «Skaper(e)»
  show(
    "fg-director",
    aktivType === "film" || aktivType === "serie" || aktivType === "annet",
  );
  // Etiketter dynamisk basert på type
  const dirLbl = document.getElementById("lbl-director");
  const dirInput = document.getElementById("inp-director");
  if (dirLbl && dirInput) {
    if (aktivType === "serie" || aktivType === "annet") {
      dirLbl.textContent = t().lblCreator;
      dirInput.placeholder = t().creatorPh;
    } else {
      dirLbl.textContent = t().lblDirector;
      dirInput.placeholder = t().directorPh;
    }
  }

  // Forfatter — kun Bok
  show("fg-forfatter", aktivType === "bok");

  // Forfatter(e) — kun Annet
  show("fg-author-other", aktivType === "annet");
  const authorOtherLbl = document.getElementById("lbl-author-other");
  if (authorOtherLbl) authorOtherLbl.textContent = t().lblAuthorOther;

  // Artist / Band — Musikk og Annet
  show("fg-artist", aktivType === "musikk" || aktivType === "annet");

  // Utvikler — kun Spill
  show("fg-developer", aktivType === "spill");

  // Sesonger — kun Serie
  show("fg-seasons", aktivType === "serie");

  // Spilletid — Film og Serie
  show("fg-runtime", aktivType === "film" || aktivType === "serie");

  // Plattform flervalg — Spill og Bok
  show("fg-platform", aktivType === "spill" || aktivType === "bok");

  // Bokspråk — kun Bok
  show("fg-boklang", aktivType === "bok");

  // Fysisk eierskap — Film, Serie, Musikk, Annet
  // Spill: dekkes av plattform-chips
  // Bok: dekkes av plattform/format-feltet (Fysisk bok-alternativet)
  show(
    "fg-owned-chk",
    aktivType === "film" ||
      aktivType === "serie" ||
      aktivType === "musikk" ||
      aktivType === "annet",
  );

  // Ekstra fritekst-felt — kun Annet
  show("fg-extra", aktivType === "annet");

  // Sjanger-plassholder — tilpasses aktiv medietype
  const sjangerEl = document.getElementById("inp-sjanger");
  if (sjangerEl) {
    const phMap = {
      film: t().sjangerPhFilm,
      serie: t().sjangerPhSerie,
      spill: t().sjangerPhSpill,
      bok: t().sjangerPhBok,
      musikk: t().sjangerPhMusikk,
    };
    sjangerEl.placeholder = phMap[aktivType] || t().sjangerPh;
  }

  // Ferdig-dato — vises for alle ferdige statuser, uavhengig av type
  oppdaterDateFinished();

  // Spill-spesifikke status-valg — vises kun for Spill
  document.querySelectorAll(".spill-only").forEach((opt) => {
    opt.style.display = aktivType === "spill" ? "" : "none";
  });
  // Tilbakestill status dersom en spill-spesifikk status er valgt for en annen type
  if (
    aktivType !== "spill" &&
    ["ferdig-sc", "ferdig-ach"].includes(inpStatus.value)
  ) {
    inpStatus.value = "vil";
  }
}

// ─────────────────────────────────────────────────────────────────
// PLATTFORM-CHIPS (flervalg)
// Rendrer klikkbare chips for hvert plattform-alternativ av aktiv type.
// Valgte plattformer lagres i valgteFlater-arrayen.
// ─────────────────────────────────────────────────────────────────
function oppdaterPlatformChips() {
  const container = document.getElementById("platform-chips");
  const opts = getPlatforms(aktivType);
  if (!opts) {
    container.innerHTML = "";
    return;
  }

  // map(): ett chip-element per plattform-alternativ
  container.innerHTML = opts
    .map((p) => {
      const isActive = valgteFlater.includes(p) ? " active" : "";
      return `<span class="plat-chip${isActive}" data-plat="${p}">${p}</span>`;
    })
    .join("");

  // Koble klikk-lytter til hvert chip — legg til/fjern fra valgteFlater
  container.querySelectorAll(".plat-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const plat = chip.dataset.plat;
      if (valgteFlater.includes(plat)) {
        valgteFlater = valgteFlater.filter((p) => p !== plat);
      } else {
        valgteFlater.push(plat);
      }
      chip.classList.toggle("active", valgteFlater.includes(plat));
    });
  });
}

// ─────────────────────────────────────────────────────────────────
// STJERNEVURDERING
// ─────────────────────────────────────────────────────────────────
const stjerneBtns = document.querySelectorAll(".star");
function settRating(val) {
  ratingValg = val;
  stjerneBtns.forEach((s) =>
    s.classList.toggle("on", parseInt(s.dataset.v) <= val),
  );
}
stjerneBtns.forEach((s) =>
  s.addEventListener("click", () => settRating(parseInt(s.dataset.v))),
);

// ─────────────────────────────────────────────────────────────────
// FORSIDEBILDE  (FileReader → base64 → localStorage)
// ─────────────────────────────────────────────────────────────────
const coverZone = document.getElementById("cover-zone");
const coverInput = document.getElementById("inp-cover");
const coverPreview = document.getElementById("cover-preview");
const coverClear = document.getElementById("cover-clear");

coverInput.addEventListener("change", () => {
  const file = coverInput.files[0];
  if (!file) return;
  // FileReader konverterer bildet til en base64-data-URL for lagring
  const reader = new FileReader();
  reader.onload = (e) => {
    coverBase64 = e.target.result;
    visCoverPreview(coverBase64);
    oppdaterStorageMeter();
  };
  reader.readAsDataURL(file);
});

function visCoverPreview(src) {
  if (src) {
    coverPreview.src = src;
    coverPreview.style.display = "block";
    coverZone.classList.add("has-cover");
  } else {
    coverPreview.src = "";
    coverPreview.style.display = "none";
    coverZone.classList.remove("has-cover");
  }
}

coverClear.addEventListener("click", (e) => {
  e.stopPropagation();
  coverBase64 = null;
  coverInput.value = "";
  visCoverPreview(null);
  oppdaterStorageMeter();
});

// ─────────────────────────────────────────────────────────────────
// LOCALSTORAGE-BRUKSMÅLER  (reduce())
// ─────────────────────────────────────────────────────────────────
function oppdaterStorageMeter() {
  const bar = document.getElementById("storage-bar");
  try {
    // reduce(): summer tegnlengden av alle verdier i localStorage
    const total = Object.keys(localStorage).reduce(
      (sum, key) => sum + (localStorage.getItem(key) || "").length,
      0,
    );
    const MAX = 5 * 1024 * 1024; // ~5 MB i tegn (UTF-16)
    const pct = Math.round((total / MAX) * 100);
    const tx = t();

    bar.textContent = tx.storageLabel(pct);
    bar.style.display = "block";
    bar.className = pct >= 85 ? "danger" : pct >= 60 ? "warn" : "ok";
    if (pct >= 85) bar.textContent += " — " + tx.coverWarn;
  } catch {
    bar.style.display = "none";
  }
}

// ─────────────────────────────────────────────────────────────────
// SKJEMA-REFERANSER
// ─────────────────────────────────────────────────────────────────
const inpListe = document.getElementById("inp-liste");
const inpTittel = document.getElementById("inp-tittel");
const inpCustomType = document.getElementById("inp-custom-type");
const inpDirector = document.getElementById("inp-director");
const inpForfatter = document.getElementById("inp-forfatter");
const inpAuthorOther = document.getElementById("inp-author-other");
const inpArtist = document.getElementById("inp-artist");
const inpDeveloper = document.getElementById("inp-developer");
const inpSeasons = document.getElementById("inp-seasons");
const inpRuntime = document.getElementById("inp-runtime");
const inpDateFinished = document.getElementById("inp-date-finished");
const inpSjanger = document.getElementById("inp-sjanger");
const inpAr = document.getElementById("inp-ar");
const inpBokLang = document.getElementById("inp-boklang");
const inpOwned = document.getElementById("inp-owned");
const inpExtra = document.getElementById("inp-extra");
const inpStatus = document.getElementById("inp-status");
// Vis/skjul ferdig-dato-felt når status endres
inpStatus.addEventListener("change", oppdaterDateFinished);
const inpNote = document.getElementById("inp-note");
const inpFav = document.getElementById("inp-fav");
const btnLagre = document.getElementById("btn-lagre");
const btnAvbryt = document.getElementById("btn-avbryt");
const formTitle = document.getElementById("form-title");

function tømSkjema() {
  // Tilbakestill alle felt
  inpListe.value =
    aktivFane === "wishlist"
      ? "wishlist"
      : aktivFane === "owned"
        ? "owned"
        : "backlog";
  inpTittel.value = "";
  inpCustomType.value = "";
  inpDirector.value = "";
  inpForfatter.value = "";
  inpAuthorOther.value = "";
  inpArtist.value = "";
  inpDeveloper.value = "";
  inpSeasons.value = "";
  inpRuntime.value = "";
  inpSjanger.value = "";
  inpAr.value = "";
  inpBokLang.value = "";
  inpOwned.checked = false;
  inpExtra.value = "";
  inpStatus.value = "vil";
  inpDateFinished.value = "";
  inpNote.value = "";
  inpFav.checked = false;
  settRating(0);
  valgteFlater = [];
  coverBase64 = null;
  coverInput.value = "";
  visCoverPreview(null);

  // Tilbakestill tilstand
  redigerId = null;
  formTitle.textContent = t().formNew;
  document.getElementById("btn-save-lbl").textContent = t().btnSave;
  btnAvbryt.style.display = "none";

  // Tilbakestill til Film-tab
  document
    .querySelectorAll(".type-tab")
    .forEach((tab) => tab.classList.remove("active"));
  document.querySelector("[data-type=film]").classList.add("active");
  aktivType = "film";
  oppdaterPlatformChips();
  oppdaterBetingeteFelter();
}

// ─────────────────────────────────────────────────────────────────
// LAGRE / OPPDATER
// ─────────────────────────────────────────────────────────────────
btnLagre.addEventListener("click", () => {
  const tittel = inpTittel.value.trim();
  if (!tittel) {
    inpTittel.focus();
    return;
  }

  const liste = hentData();

  // Bygg elementobjektet — inkluder kun felt relevante for denne typen
  const verdier = {
    liste: inpListe.value,
    type: aktivType,
    tittel,
    customType: aktivType === "annet" ? inpCustomType.value.trim() : null,
    director:
      aktivType === "film" || aktivType === "serie" || aktivType === "annet"
        ? inpDirector.value.trim()
        : null,
    forfatter: aktivType === "bok" ? inpForfatter.value.trim() : null,
    authorOther: aktivType === "annet" ? inpAuthorOther.value.trim() : null,
    artist:
      aktivType === "musikk" || aktivType === "annet"
        ? inpArtist.value.trim()
        : null,
    developer: aktivType === "spill" ? inpDeveloper.value.trim() : null,
    seasons: aktivType === "serie" ? parseInt(inpSeasons.value) || null : null,
    runtime:
      aktivType === "film" || aktivType === "serie"
        ? parseInt(inpRuntime.value) || null
        : null,
    sjanger: inpSjanger.value.trim(),
    ar: parseInt(inpAr.value) || null,
    // platforms: array med valgte chips — kun for Spill og Bok
    platforms:
      aktivType === "spill" || aktivType === "bok" ? [...valgteFlater] : [],
    bokLang: aktivType === "bok" ? inpBokLang.value || null : null,
    owned:
      aktivType === "film" ||
      aktivType === "serie" ||
      aktivType === "musikk" ||
      aktivType === "annet"
        ? inpOwned.checked
        : false,
    extra: aktivType === "annet" ? inpExtra.value.trim() : null,
    status: inpListe.value === "wishlist" ? null : inpStatus.value,
    dateFinished:
      inpListe.value !== "wishlist" &&
      ["ferdig", "ferdig-sc", "ferdig-ach"].includes(inpStatus.value)
        ? inpDateFinished.value || null
        : null,
    rating: ratingValg || null,
    notat: inpNote.value.trim(),
    favoritt: inpFav.checked,
    cover: coverBase64 || null,
  };

  if (redigerId) {
    // map(): oppdater kun det matchende elementet, returner alle andre uendret
    const oppdatert = liste.map((item) => {
      if (item.id !== redigerId) return item;
      const { id, dato } = item; // destructuring: behold original id og dato
      return { id, dato, ...verdier };
    });
    lagreData(oppdatert);
  } else {
    const nytt = { id: genId(), dato: new Date().toISOString(), ...verdier };
    liste.push(nytt);
    lagreData(liste);
  }

  tømSkjema();
  oppdaterStorageMeter();
  oppdaterUI();
});

btnAvbryt.addEventListener("click", tømSkjema);

document.getElementById("btn-del-all").addEventListener("click", () => {
  if (!confirm(t().confirmAll)) return;
  lagreData([]);
  tømSkjema();
  oppdaterStorageMeter();
  oppdaterUI();
});

// ─────────────────────────────────────────────────────────────────
// HURTIGLEGG FRA EIER → BACKLOG
// Kopierer elementet med liste:'backlog', originalen beholdes i Eier.
// ─────────────────────────────────────────────────────────────────
function hurtigLeggTilBacklog(id) {
  const kilde = hentData().find((i) => i.id === id);
  if (!kilde) return;
  if (!confirm(t().confirmQuickAdd(kilde.tittel))) return;

  // Destructuring: spread alle felt, overstyr liste/status/id/dato
  const {
    id: _id,
    dato: _dato,
    liste: _liste,
    status: _status,
    ...rest
  } = kilde;
  const kopi = {
    id: genId(),
    dato: new Date().toISOString(),
    liste: "backlog",
    status: "vil",
    ...rest,
  };

  const liste = hentData();
  liste.push(kopi);
  lagreData(liste);
  byttFane("backlog");
  oppdaterStorageMeter();
}

// ─────────────────────────────────────────────────────────────────
// FILTER-REFERANSER
// ─────────────────────────────────────────────────────────────────
const sokFelt = document.getElementById("sok");
const filType = document.getElementById("fil-type");
const filStatus = document.getElementById("fil-status");
const filFav = document.getElementById("fil-fav");
const filOwned = document.getElementById("fil-owned");
const filLang = document.getElementById("fil-lang");
const sorterSel = document.getElementById("sorter");

[sokFelt, filType, filStatus, filFav, filOwned, filLang, sorterSel].forEach(
  (el) => el.addEventListener("input", oppdaterUI),
);

document.getElementById("btn-reset").addEventListener("click", () => {
  sokFelt.value = "";
  filType.value = "";
  filStatus.value = "";
  filFav.value = "";
  filOwned.value = "";
  filLang.value = "";
  sorterSel.value = "dato-desc";
  oppdaterUI();
});

// ─────────────────────────────────────────────────────────────────
// STATISTIKK  (reduce())
// ─────────────────────────────────────────────────────────────────
function oppdaterStatistikk(alle) {
  // reduce(): ett pass teller alle dimensjoner samtidig
  const stats = alle.reduce(
    (acc, { type, status, liste }) => {
      acc[type] = (acc[type] || 0) + 1;
      if (["ferdig", "ferdig-sc", "ferdig-ach"].includes(status)) acc.ferdig++;
      if (liste === "owned") acc.owned++;
      if (liste === "wishlist") acc.wish++;
      return acc;
    },
    {
      film: 0,
      serie: 0,
      spill: 0,
      bok: 0,
      musikk: 0,
      annet: 0,
      ferdig: 0,
      owned: 0,
      wish: 0,
    },
  );

  // Gjennomsnittsrating — separat reduce()-pass kun på vurderte elementer
  const rated = alle.filter(({ rating }) => rating);
  const snitt = rated.length
    ? (
        rated.reduce((sum, { rating }) => sum + rating, 0) / rated.length
      ).toFixed(1)
    : "—";

  document.getElementById("sv-tot").textContent = alle.length;
  document.getElementById("sv-film").textContent = stats.film;
  document.getElementById("sv-serie").textContent = stats.serie;
  document.getElementById("sv-spill").textContent = stats.spill;
  document.getElementById("sv-bok").textContent = stats.bok;
  document.getElementById("sv-musikk").textContent = stats.musikk;
  document.getElementById("sv-annet").textContent = stats.annet;
  document.getElementById("sv-ferdig").textContent = stats.ferdig;
  document.getElementById("sv-owned").textContent = stats.owned;
  document.getElementById("sv-wish").textContent = stats.wish;
  document.getElementById("sv-snitt").textContent = snitt;
}

// ─────────────────────────────────────────────────────────────────
// RENDREHJELPERE
// ─────────────────────────────────────────────────────────────────
function renderStjerner(r) {
  return Array.from(
    { length: 5 },
    (_, i) => `<span class="${i < (r || 0) ? "" : "empty"}">★</span>`,
  ).join("");
}

function statusLbl(s) {
  if (!s) return "";
  const { stVil, stPagar, stFerdig, stFerdigSc, stFerdigAch, stReplay } = t();
  return (
    {
      vil: stVil,
      pagar: stPagar,
      ferdig: stFerdig,
      "ferdig-sc": stFerdigSc,
      "ferdig-ach": stFerdigAch,
      replay: stReplay,
    }[s] || s
  );
}

// ─────────────────────────────────────────────────────────────────
// RENDRER GRID  (map())
// ─────────────────────────────────────────────────────────────────
function renderGrid(liste, fane) {
  const grid = document.getElementById("media-grid");

  if (!liste.length) {
    const [tittel, sub] = {
      backlog: [t().emptyBacklogT, t().emptyBacklogSub],
      owned: [t().emptyOwnedT, t().emptyOwnedSub],
      wishlist: [t().emptyWishT, t().emptyWishSub],
    }[fane];
    grid.innerHTML = `<div id="empty">
      <span class="icon">${{ backlog: "📋", owned: "📦", wishlist: "⭐" }[fane]}</span>
      <p>${tittel}</p><small>${sub}</small></div>`;
    return;
  }

  const erOwned = fane === "owned";

  // map(): bygg én HTML-kortstreng per element i den synlige listen
  grid.innerHTML = liste
    .map((item, index) => {
      // Destructuring: hent alle relevante felt fra det lagrede elementobjektet
      const {
        id,
        type,
        tittel,
        customType,
        director,
        forfatter,
        authorOther,
        artist,
        developer,
        seasons,
        runtime,
        extra,
        sjanger,
        ar,
        status,
        dateFinished,
        rating,
        notat,
        favoritt,
        platforms,
        bokLang,
        owned,
        cover,
      } = item;

      const farge = TYPE_FARGE[type] || "#a0a0b8";
      const emoji = TYPE_EMOJI[type] || "✨";

      const typeNavn =
        type === "annet" && customType
          ? customType
          : t()[`tt${type.charAt(0).toUpperCase()}${type.slice(1)}`] || type;

      const langVis = { no: "🇳🇴 NO", en: "🇬🇧 EN", other: "🌐" };

      const platBadges =
        platforms && platforms.length
          ? platforms
              .map((p) => `<span class="bdg bdg-plat">${p}</span>`)
              .join("")
          : "";

      // Sesong-badge — kun Serie
      const seasonsBadge = seasons
        ? `<span class="bdg bdg-seasons">${seasons} ${lang === "no" ? "sesong" : "season"}${seasons !== 1 ? "s" : ""}</span>`
        : "";

      // Spilletid-badge — Film og Serie
      const runtimeBadge = runtime
        ? `<span class="bdg bdg-runtime">${runtime} min</span>`
        : "";

      // Bygg skaper-linje
      const creatorParts = [
        director,
        forfatter,
        authorOther,
        artist,
        developer,
      ].filter(Boolean);
      const creator = creatorParts.length ? creatorParts.join(" · ") : null;

      const statusPill = status
        ? `<span class="status-pill ${status}">${statusLbl(status)}</span>`
        : "";

      // Ferdig-dato-linje
      const dateFinishedLine = dateFinished
        ? `<div class="card-date-finished">✓ ${new Date(dateFinished).toLocaleDateString(lang === "no" ? "nb-NO" : "en-GB", { day: "numeric", month: "short", year: "numeric" })}</div>`
        : "";

      // Hurtiglegg-knapp — kun Eier-fanen
      const quickAddBtn = erOwned
        ? `<button class="btn btn-quick-add" onclick="hurtigLeggTilBacklog('${id}')">${t().btnQuickAdd}</button>`
        : "";

      // Ekstra fritekst-linje — kun Annet-type
      const extraLine = extra
        ? `<div class="card-extra">📝 ${extra}</div>`
        : "";

      // Posisjons-nummer reflekterer gjeldende filtrert/sortert visningsrekkefølge
      const posNr = `<span class="card-position">#${index + 1}</span>`;

      return `
      <div class="media-card${erOwned ? " owned-card" : ""}${cover ? " has-poster" : ""}" style="--type-color:${farge}" data-id="${id}">
        ${
          cover
            ? `<div class="card-poster">
          <img src="${cover}" alt="${tittel}" loading="lazy" />
        </div>`
            : ""
        }
        <div class="card-top">
          <div class="card-badges">
            <span class="bdg bdg-type" style="background:${farge}">${emoji} ${typeNavn}</span>
            ${owned ? `<span class="bdg bdg-owned">${t().ownedBadge}</span>` : ""}
            ${seasonsBadge}
            ${runtimeBadge}
            ${platBadges}
            ${bokLang ? `<span class="bdg bdg-lang">${langVis[bokLang] || bokLang}</span>` : ""}
          </div>
          ${favoritt ? '<span class="fav-star">★</span>' : ""}
        </div>
        <div class="card-title">${tittel}</div>
        ${creator ? `<div class="card-creator">${creator}</div>` : ""}
        <div class="card-meta">${[sjanger, ar].filter(Boolean).join(" · ") || "—"}</div>
        ${statusPill}
        ${dateFinishedLine}
        ${rating ? `<div class="card-stars">${renderStjerner(rating)}</div>` : ""}
        ${notat ? `<div class="card-note">"${notat.slice(0, 100)}${notat.length > 100 ? "…" : ""}"</div>` : ""}
        ${extraLine}
        <div class="card-actions">
          <button class="btn btn-ghost" onclick="startRedigering('${id}')">${t().cardEdit}</button>
          <button class="btn btn-red"   onclick="slettElement('${id}')">${t().cardDel}</button>
          ${quickAddBtn}
        </div>
        ${posNr}
      </div>`;
    })
    .join("");
}

// ─────────────────────────────────────────────────────────────────
// HOVED-OPPDATERING: filter() → sort() → render
// ─────────────────────────────────────────────────────────────────
function oppdaterUI() {
  const alle = hentData();
  oppdaterStatistikk(alle);

  const fane = aktivFane;

  // Fane-banner
  const banner = document.getElementById("tab-banner");
  const bannerTekst = {
    backlog: null,
    owned: t().bannerOwned,
    wishlist: t().bannerWish,
  }[fane];
  if (bannerTekst) {
    banner.textContent = bannerTekst;
    banner.style.display = "block";
    banner.className = fane === "wishlist" ? "wishlist" : "owned";
  } else {
    banner.style.display = "none";
  }

  // Grid-overskrift
  const heads = {
    backlog: t().gridHeadBacklog,
    owned: t().gridHeadOwned,
    wishlist: t().gridHeadWish,
  };
  document.getElementById("grid-heading").textContent = heads[fane];

  // Destructuring av filterverdier fra DOM
  const { value: sok } = sokFelt;
  const { value: typeF } = filType;
  const { value: statusF } = filStatus;
  const { value: favF } = filFav;
  const { value: ownedF } = filOwned;
  const { value: langF } = filLang;
  const { value: sortering } = sorterSel;

  // filter(): kjed alle aktive kriterier — fane først, deretter brukerfiltre
  const filtrert = alle
    .filter(({ liste }) => liste === fane)
    .filter(
      ({
        tittel,
        sjanger,
        director,
        forfatter,
        artist,
        developer,
        customType,
      }) => {
        if (!sok) return true;
        const q = sok.toLowerCase();
        return [
          tittel,
          sjanger,
          director,
          forfatter,
          artist,
          developer,
          customType,
        ].some((v) => v && v.toLowerCase().includes(q));
      },
    )
    .filter(({ type }) => !typeF || type === typeF)
    .filter(({ status }) => !statusF || status === statusF)
    .filter(({ favoritt }) => !favF || (favF === "ja" && favoritt))
    .filter(({ owned, platforms }) => {
      if (!ownedF) return true;
      // Fysisk = eksplisitt owned-flagg ELLER 'Fysisk bok' i platforms-arrayen
      return (
        owned === true || (platforms || []).some((p) => p === "Fysisk bok")
      );
    })
    .filter(({ bokLang }) => !langF || bokLang === langF);

  // sort(): sorter den filtrerte listen etter valgt kriterium
  const locale = lang === "no" ? "no" : "en";
  const sortert = [...filtrert].sort((a, b) => {
    switch (sortering) {
      case "dato-asc":
        return new Date(a.dato) - new Date(b.dato);
      case "dato-desc":
        return new Date(b.dato) - new Date(a.dato);
      case "tittel-asc":
        return a.tittel.localeCompare(b.tittel, locale);
      case "tittel-desc":
        return b.tittel.localeCompare(a.tittel, locale);
      case "rating-desc":
        return (b.rating || 0) - (a.rating || 0);
      case "ar-desc":
        return (b.ar || 0) - (a.ar || 0);
      case "finished-desc":
        return new Date(b.dateFinished || 0) - new Date(a.dateFinished || 0);
      case "finished-asc":
        return new Date(a.dateFinished || 0) - new Date(b.dateFinished || 0);
      default:
        return 0;
    }
  });

  document.getElementById("antall-vist").textContent = t().vist(sortert.length);
  renderGrid(sortert, fane);
}

// ─────────────────────────────────────────────────────────────────
// SLETT
// ─────────────────────────────────────────────────────────────────
function slettElement(id) {
  if (!confirm(t().confirmOne)) return;
  lagreData(hentData().filter((item) => item.id !== id));
  if (redigerId === id) tømSkjema();
  oppdaterStorageMeter();
  oppdaterUI();
}

// ─────────────────────────────────────────────────────────────────
// REDIGER — last et eksisterende element tilbake i skjemaet
// ─────────────────────────────────────────────────────────────────
function startRedigering(id) {
  const item = hentData().find((i) => i.id === id);
  if (!item) return;

  // Destructuring: hent alle lagrede felt ut av elementobjektet
  const {
    liste,
    type,
    tittel,
    customType,
    director,
    forfatter,
    authorOther,
    artist,
    developer,
    seasons,
    runtime,
    extra,
    sjanger,
    ar,
    platforms,
    bokLang,
    owned,
    status,
    dateFinished,
    rating,
    notat,
    favoritt,
    cover,
  } = item;

  // Sett type-tab
  document
    .querySelectorAll(".type-tab")
    .forEach((t) => t.classList.remove("active"));
  document.querySelector(`[data-type=${type}]`)?.classList.add("active");
  aktivType = type;

  // Gjenopprett plattform-chip-valg før chips bygges på nytt
  valgteFlater = Array.isArray(platforms) ? [...platforms] : [];
  oppdaterPlatformChips();
  oppdaterBetingeteFelter();

  // Fyll alle skjemafelt
  inpListe.value = liste || "backlog";
  inpTittel.value = tittel;
  inpCustomType.value = customType || "";
  inpDirector.value = director || "";
  inpForfatter.value = forfatter || "";
  inpAuthorOther.value = authorOther || "";
  inpArtist.value = artist || "";
  inpDeveloper.value = developer || "";
  inpSeasons.value = seasons || "";
  inpRuntime.value = runtime || "";
  inpSjanger.value = sjanger || "";
  inpAr.value = ar || "";
  inpBokLang.value = bokLang || "";
  inpOwned.checked = owned || false;
  inpExtra.value = extra || "";
  inpStatus.value = status || "vil";
  inpDateFinished.value = dateFinished || "";
  oppdaterDateFinished(); // oppdater ferdig-dato feltets synlighet etter statusgjenoppretting
  inpNote.value = notat || "";
  inpFav.checked = favoritt;
  settRating(rating || 0);
  coverBase64 = cover || null;
  visCoverPreview(coverBase64);
  oppdaterStorageMeter();

  redigerId = id;
  formTitle.textContent = t().formEdit;
  document.getElementById("btn-save-lbl").textContent = t().btnSave;
  btnAvbryt.style.display = "inline-flex";
  document.querySelector(".panel").scrollIntoView({ behavior: "smooth" });
}

// Gjør tilgjengelig for inline onclick-handlere i kort-HTML
window.slettElement = slettElement;
window.startRedigering = startRedigering;
window.hurtigLeggTilBacklog = hurtigLeggTilBacklog;

// ─────────────────────────────────────────────────────────────────
// INIT
// ─────────────────────────────────────────────────────────────────
oppdaterPlatformChips();
oppdaterBetingeteFelter();
applyLang(); // bruker EN som standard; leser lagret preferanse om tilgjengelig
oppdaterStorageMeter();
