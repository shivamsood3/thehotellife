/**
 * One line lifted from each story to break up the page. Every quote must be a
 * sentence that appears word for word in the story, so it moves with the text.
 */
const PULL_QUOTES: Record<string, string> = {
  "udaipur-taj-lake-palace-udaivilas-or-leela": "The cost of moving falls squarely on the only day you wake up in Udaipur and have nowhere else to be.",
  "udaipur-wedding-venues-rain-plan": "A pillar can do almost as good a job of dividing a family as a wall.",
  "crosby-street-hotel-or-the-greenwich": "If your household is up at six, Tribeca wins by a length.",
  "where-to-stay-in-tokyo-first-visit": "The flight gets one vote and there are three evenings.",
  "is-marriott-m-club-worth-it": "The executive room might still have a terrace. By all means buy the terrace.",
  "hong-kong-hotels-victoria-harbour-view-rooms": "If the new confirmation has lost the words “Harbour View”, I’d leave my luggage with the porter for another minute and ask to see the outlook.",
  "where-to-stay-in-new-york-first-visit": "The great extravagance of an Upper East Side room is being able to give the museum two visits.",
  "south-goa-hotels-direct-beach-access": "A lagoon can be beautiful and tell you very little about the walk to the sea.",
  "should-you-book-a-hotel-direct": "The argument for booking direct weakens when another channel includes something I need.",
  "when-is-an-all-inclusive-hotel-worth-it": "The small print I care about most is often not the price.",
  "is-hotel-club-lounge-access-worth-it": "The food is easy to price and sometimes the least interesting part.",
  "how-to-book-a-family-hotel-room-that-actually-works": "I do not turn a holiday into an inspection, but I do not outsource basic safety to the room photograph.",
  "the-work-behind-a-palace-hotel": "Looking after an older building is an ongoing negotiation, not a ribbon-cutting photograph.",
  "hotel-breakfast-has-lost-the-plot": "Music is too loud, tables are too close and the lighting could interrogate a suspect.",
  "room-service-club-sandwich-test": "The guest does not need to diagnose which one.",
  "new-luxury-is-being-left-alone": "Quiet cannot be scheduled at eleven-thirty by the spa.",
  "why-every-luxury-hotel-looks-the-same": "The memorable counterexamples do not all shout.",
  "case-for-checking-in-alone": "The goal is to be attended to without being supervised.",
  "great-indian-hotel-is-back": "The sharper hotels retain attentiveness while reducing ceremony.",
  "turndown-service-test": "Not everyone wants a second entry into the room.",
  "what-a-hotel-owes-you": "Noise is the most expensive thing to fix and the easiest thing to ignore in the design phase.",
  "points-versus-cash": "Spend them when the arithmetic is good and stop treating the balance as savings.",
  "the-case-against-the-resort-fee": "The best hotels I know charge one number and include what a guest would reasonably expect.",
  "one-bag-for-two-weeks": "Two pairs of trousers is genuinely enough for a week of drives.",
  "where-to-stay-in-paris": "I compare the view premium with the room's space, light and noise before committing.",
  "where-to-stay-in-london": "Marylebone gives me a village-like centre without asking me to leave central London.",
  "where-to-stay-in-dubai": "The Palm works when I want a self-contained resort and am happy to let the hotel set the rhythm.",
  "where-to-stay-in-doha": "I would choose the Souq when I wanted Doha to announce itself as soon as I stepped out.",
  "where-to-stay-in-hong-kong": "I like Wan Chai for the layers visible at once, not for a uniformly picturesque street scene.",
  "where-to-stay-in-mumbai": "Bandra makes sense when your days are built around its restaurants, shops and neighbourhood life.",
  "rajasthan-by-road": "The transfer to Udaipur is the route's longest serious day.",
  "new-york-for-people-who-have-done-new-york": "Queens is too large and too various to be treated as an adventurous afternoon.",
  "kyoto-at-the-quiet-hours": "The bamboo grove is atmospheric at first light and a pedestrian channel soon after.",
  "mumbai-long-weekend": "Walk early while runners, dog walkers and fishermen still set the pace.",
  "paris-for-grown-ups": "The right meal is the one you can enjoy without mentally renegotiating the rest of the holiday.",
  "barcelona-beyond-the-sagrada": "Barcelona is a Catalan capital and a lived city under intense housing and tourism pressure.",
  "koh-samui-unhurried": "Samui looks compact until a dinner reservation sits on the opposite coast.",
  "bali-two-ways": "A driver booked through a trusted hotel is often more valuable than another item on the sightseeing list.",
  "london-in-a-long-weekend": "The city's real strength is its range rather than its grandest restaurants.",
};

/** The quote and the section it follows, or nothing if the text has moved on. */
export function pullQuote(slug: string, sections: { body: string[] }[]) {
  const quote = PULL_QUOTES[slug];
  if (!quote) return undefined;
  const after = sections.findIndex((section) => section.body.some((p) => p.includes(quote)));
  return after < 0 ? undefined : { quote, after };
}
