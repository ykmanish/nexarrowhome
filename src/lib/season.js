/**
 * The winter opening of the home page. It comes and goes by itself: from 1 to 26
 * December the page wishes a merry Christmas, from then until 6 January a happy
 * New Year, by the visitor's own calendar.
 *
 * Every page is built ahead of time, so the date has to be read in the browser.
 * This runs in <head>, before anything is drawn, as part of the script in
 * app/layout.js (`d` is <html>, and `motion` is already on it where motion is
 * allowed). It leaves two marks:
 *
 *   data-season   "christmas" or "newyear": shows what is there for the season
 *   data-wish     "first": the wish is to open the page in the large letters,
 *                 once per visit, and not in a tab nobody is looking at yet. It
 *                 turns to "flying" while the words go up into the line, and to
 *                 "done" when the heading is in.
 *
 * To look at it out of season, set the clock of the computer.
 */
export const SEASON_BOOT = `var n=new Date,m=n.getMonth(),y=n.getDate();if(m===11||m===0&&y<7){d.dataset.season=m===11&&y<27?'christmas':'newyear';if(d.classList.contains('motion')&&!document.hidden&&!d.dataset.wish&&!sessionStorage.getItem('nexarrow-wish'))d.dataset.wish='first'}`;

/** Kept for this visit once the wish has been seen, so the heading comes first after that. */
export const WISH_SEEN = "nexarrow-wish";
