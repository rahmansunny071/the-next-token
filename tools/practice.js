// What the robot viewer (tools/play.js) checks in the places beside the stories. Each check gets a page that is open
// at its address, and returns what went wrong, or nothing.
module.exports = {
  // Every deck opens, and every card of it turns to an answer that is there and that fits on the card.
  cards: async page => {
    const decks = await page.evaluate(() => document.querySelectorAll('.deck').length); let seen = 0;
    if (decks !== 10) return decks + ' decks in place of 10';
    for (let d = 0; d < decks; d++) {
      const n = await page.evaluate(async d => {
        EXTRAS.open('cards'); document.querySelectorAll('.deck')[d].click();
        const tick = () => new Promise(r => setTimeout(r, 60)), name = document.querySelector('#extra h2').textContent; let n = 0;
        while (!document.querySelector('.over')) {
          const card = document.querySelector('.flash'), front = card.querySelector('.front'), back = card.querySelector('.reverse'), a = back.querySelector('.a').textContent.trim(), at = name + ', ' + front.textContent;
          if (!a || !front.querySelector('.q').textContent) return 'an empty card in ' + at;
          if (front.textContent.includes(a)) return 'the front shows the answer in ' + at;
          if ([front, back].some(f => f.scrollWidth > f.clientWidth + 1 || f.scrollHeight > f.clientHeight + 1)) return 'text past the edge in ' + at;
          if (!card.classList.contains('turned')) card.click(); await tick(); n++;
          if (card.isConnected && !card.classList.contains('turned')) return 'a card that does not turn in ' + at;
          if (card.isConnected) card.click(); for (let i = 0; i < 40 && card.isConnected; i++) await tick();
          if (card.isConnected) return 'a card that stays on the table in ' + at;
        }
        return n;
      }, d);
      if (typeof n === 'string') return n; seen += n;
    }
    const all = await page.evaluate(() => CONCEPTS.cards.reduce((n, c) => n + c.asks.length, 0));
    if (seen !== all) return seen + ' cards seen of ' + all;
  },
  // A deck goes through all its cards by itself, with nobody there.
  'cards/generalisation': async page => { for (let i = 0; i < 300; i++) { if (await page.evaluate(() => !!document.querySelector('.over'))) return; await new Promise(r => setTimeout(r, 200)); } return 'the deck does not end by itself'; },
  // A missed card comes back after four others, its mark survives a reload, and knowing it takes the mark away.
  'cards/serving-quality': async page => {
    const seen = await page.evaluate(async () => {
      const seen = [], tick = () => new Promise(r => setTimeout(r, 60));
      for (let n = 0; n < 6; n++) { const card = document.querySelector('.flash'); seen.push(card.querySelector('.front').textContent); if (!card.classList.contains('turned')) card.click(); await tick(); card.querySelector(n ? '.known' : '.missed').click(); while (card.isConnected) await tick(); if (!n) EXTRAS.marked = localStorage.getItem('the-next-token-cards'); }
      return { seen, marked: EXTRAS.marked };
    });
    if (seen.seen[5] !== seen.seen[0] || new Set(seen.seen).size !== 5) return 'the missed card did not come back after four others: ' + seen.seen.join(', ');
    if (!/"missed"/.test(seen.marked)) return 'the missed card was not kept';
    await page.goto(page.url().split('#')[0] + '?again#cards');
    const decks = await page.evaluate(() => document.querySelector('#extra').textContent);
    if (/Cards you missed/.test(decks) || !/21 cards, 5 known/.test(decks)) return 'the marks are not right after a reload: ' + decks;
  },
};
