/**
 * The wishes on the home page during the season (lib/season.js). `first` is set in
 * the large letters of the heading, whose font has no accents. The rest follows in
 * the line above the heading, one language after the other.
 */
export const WISHES = {
  christmas: {
    first: ["Merry", "Christmas"],
    spoken: "Merry Christmas from all of us in Tallinn.",
    others: [
      ["et", "Häid jõule"],
      ["de", "Frohe Weihnachten"],
      ["fi", "Hyvää joulua"],
      ["fr", "Joyeux Noël"],
      ["sv", "God jul"],
      ["it", "Buon Natale"],
      ["pl", "Wesołych Świąt"],
      ["es", "Feliz Navidad"],
      ["lv", "Priecīgus Ziemassvētkus"],
      ["nl", "Vrolijk kerstfeest"],
      ["lt", "Linksmų Kalėdų"],
    ],
  },
  newyear: {
    first: ["Happy", "New Year"],
    spoken: "A happy New Year from all of us in Tallinn.",
    others: [
      ["et", "Head uut aastat"],
      ["de", "Frohes neues Jahr"],
      ["fi", "Hyvää uutta vuotta"],
      ["fr", "Bonne année"],
      ["sv", "Gott nytt år"],
      ["it", "Buon anno"],
      ["pl", "Szczęśliwego Nowego Roku"],
      ["es", "Feliz Año Nuevo"],
      ["lv", "Laimīgu Jauno gadu"],
      ["nl", "Gelukkig Nieuwjaar"],
      ["lt", "Laimingų Naujųjų metų"],
    ],
  },
};

/** Below the large wish, where the heading's second part will be. */
export const WISH_LINES = ["From all of us in Tallinn,", "to you, wherever you are."];
