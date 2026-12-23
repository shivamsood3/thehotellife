import type { Hotel } from "../hotels";

const checked = "December 23, 2026";

/**
 * Researched assessments, not stay reviews. Nobody at The Hotel Life has
 * documented a stay at these hotels, so they carry no personal byline, no
 * score and no first-hand observations. If a writer stays, replace the piece.
 */
export const decemberAssessments: Hotel[] = [
  {
    slug: "hotel-lutetia-paris",
    name: "Mandarin Oriental Lutetia, Paris",
    city: "Paris",
    country: "France",
    region: "Europe",
    category: "Palace Hotel",
    assessment: true,
    author: "The Hotel Life",
    tagline: "The Left Bank's grand hotel makes most sense when Saint-Germain is the reason for the trip",
    excerpt: "Mandarin Oriental Lutetia assessed: courtyard rooms or an Eiffel Tower balcony, the 17-metre pool, which bars open when, and who should stay elsewhere.",
    year: checked,
    factChecked: checked,
    heroImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/H%C3%B4tel_Lutetia%2C_Paris_6e_4-1.jpg/1920px-H%C3%B4tel_Lutetia%2C_Paris_6e_4-1.jpg",
    cardImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/H%C3%B4tel_Lutetia%2C_Paris_6e_4-1.jpg/1920px-H%C3%B4tel_Lutetia%2C_Paris_6e_4-1.jpg",
    imageAlt: "The carved stone façade of the Lutetia in Paris with the French flag above its name",
    imageCredit: { label: "Polymagou, CC BY 4.0, via Wikimedia Commons (cropped)", url: "https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Lutetia,_Paris_6e_4-1.jpg" },
    heroObjectPosition: "68% 60%",
    hotelsUrl: "https://www.hotels.com/ho687160032/",
    directBookingUrl: "https://www.mandarinoriental.com/en/paris/lutetia",
    quickFacts: [
      { label: "Address", value: "45 Boulevard Raspail, Paris 6e" },
      { label: "Opened", value: "1910, restored 2018" },
      { label: "Pool", value: "17 metres, indoors" },
      { label: "Best for", value: "A Left Bank trip on foot" },
    ],
    standout: "The view is a separate purchase. A courtyard Deluxe Room and an Eiffel balcony room are both published at 40 square metres.",
    factCheckNote: "This is a researched assessment, not a review of a stay. Rooms, opening hours, facilities and history were checked on the hotel's own website on 23 December 2026. No rate was checked, and we have not judged service, sleep or food.",
    factCheckSources: [
      { label: "Lutetia: rooms and suites", url: "https://www.mandarinoriental.com/en/paris/lutetia/stay" },
      { label: "Lutetia: restaurants and bars", url: "https://www.mandarinoriental.com/en/paris/lutetia/dine" },
      { label: "Lutetia: pool, spa and fitness", url: "https://www.mandarinoriental.com/en/paris/lutetia/wellness" },
      { label: "Lutetia: history", url: "https://www.mandarinoriental.com/en/paris/lutetia/our-legacy" },
      { label: "Lutetia: location and access", url: "https://www.mandarinoriental.com/en/paris/lutetia/about" },
    ],
    relatedReading: [
      { label: "The 10 best hotels in Paris", url: "/best-hotels/paris" },
      { label: "Where to stay in Paris", url: "/guides/where-to-stay-in-paris" },
      { label: "Our review of Hôtel de Crillon", url: "/hotels/hotel-de-crillon-paris" },
    ],
    sections: [
      { heading: "The short answer", body: [
        "Choose the Lutetia if you want a grand Paris hotel and your days belong to the Left Bank. The hotel puts Le Bon Marché, the Jardin du Luxembourg and the cafés of Saint-Germain within a five to ten-minute walk, and the Musée d'Orsay and Musée Rodin within half an hour on foot. Most of the city's other famous hotels sit across the river, so this address is the argument.",
        "Look elsewhere if your plans revolve around the Champs-Élysées, the couture houses of Avenue Montaigne or a view of the Eiffel Tower at the lowest possible price. The tower is a taxi ride of 15 to 20 minutes by the hotel's own estimate, and seeing it from bed means buying a specific category.",
      ] },
      { heading: "Why the building matters", body: [
        "The Lutetia opened in 1910, founded by the Boucicaut family, who owned Le Bon Marché, to house the department store's best customers and suppliers. The hotel's history describes a mix of Art Nouveau and Art Deco, and a guest book that includes Picasso, Matisse and Josephine Baker. It also records the harder chapter: requisitioned during the Occupation, the hotel became a reception centre after the liberation for people returning from the camps.",
        "A full restoration under the architect Jean-Michel Wilmotte ended with a reopening in 2018. Frescoes in what is now Bar Josephine were uncovered in the process, and the stained-glass ceiling of the central salon was restored. Mandarin Oriental has since put its name on the door. The practical consequence is a historic shell with fairly recent rooms, which is a different proposition from a palace whose bedrooms are as old as its reputation.",
      ] },
      { heading: "Which room to book", body: [
        "The entry category, sold as the Grand Superior Room, is published at 33 square metres and looks onto the inner courtyard. The Deluxe Room has the same outlook with 40 square metres. For anyone staying more than two nights, those seven square metres are likely to be more useful than most upgrades, and a courtyard outlook is no hardship on a boulevard as busy as Raspail.",
        "The Eiffel View Deluxe Balcony Room is also listed at 40 square metres. You are paying for the balcony, the height and the tower, not for more space. There is one detail worth raising before you do: the hotel lists soundproofing as a highlight of its courtyard rooms and its standard balcony rooms, but not of the Eiffel View category. That may be an oversight on the page. A light sleeper should ask.",
        "Families have a proper choice here. The Family Room is two connecting Deluxe Rooms with balconies, and the Family Suite joins a Junior Suite to a second bedroom, with two bathrooms. Ask the hotel to confirm the connecting door in writing, because a request and a guarantee are different things.",
      ] },
      { heading: "Eating and drinking: check the day", body: [
        "Brasserie Lutetia is the dependable option, open from seven in the morning until half past ten at night on the corner of Boulevard Raspail and Rue de Sèvres. Le Saint-Germain, under Fabrice Hyber's painted glass canopy, serves all day from half past ten, with afternoon tea on Saturdays and Sundays only.",
        "The bars reward planning. Bar Josephine opens daily from five, but the live music is published for Thursday to Saturday, from eight until eleven. Bar Aristide, the hidden one, opens only from Thursday to Saturday, and closes for several nights over Christmas and New Year 2026. Arrive on a Sunday for a three-night stay and you could miss both the music and the speakeasy. If the evening atmosphere is part of why you are booking, plan the stay around the end of the week.",
      ] },
      { heading: "The pool, and the rule for children", body: [
        "An indoor pool of 17 metres is long enough to swim in, which is not something to take for granted in central Paris. It opens with the gym from seven in the morning until ten at night, while treatments run from ten until eight.",
        "Children aged five to sixteen are welcome with an adult between nine and noon, and again from two until seven. That is generous by the standards of a serious spa, though it rules out a swim before an early start. Those travelling without children can use the same timetable in reverse: before nine or after seven should be the quietest time.",
      ] },
      { heading: "The verdict", body: [
        "On paper, the Lutetia is the clearest choice in Paris for travellers who want palace facilities without living on the Right Bank. The strongest booking looks like this: a courtyard Deluxe Room, a Thursday or Friday arrival, and days planned on foot. The Eiffel balcony is a treat for a special occasion rather than a better room.",
        "What we cannot tell you is how it feels to stay there. Service, breakfast on a full morning and the quiet of a particular room need nights in the building, and this assessment does not pretend to have had them. It has no score for the same reason.",
      ] },
    ],
  },
  {
    slug: "peninsula-paris",
    name: "The Peninsula Paris",
    city: "Paris",
    country: "France",
    region: "Europe",
    category: "Palace Hotel",
    assessment: true,
    author: "The Hotel Life",
    tagline: "Space, a serious pool and a six o'clock check-in, if you book it the right way",
    excerpt: "The Peninsula Paris assessed: room sizes, the 6am to 10pm Peninsula Time offer and its booking condition, L'Oiseau Blanc, and the Eiffel view question.",
    year: checked,
    factChecked: checked,
    heroImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/The_Peninsula_Paris%2C_23_June_2014.jpg/1920px-The_Peninsula_Paris%2C_23_June_2014.jpg",
    cardImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/The_Peninsula_Paris%2C_23_June_2014.jpg/1920px-The_Peninsula_Paris%2C_23_June_2014.jpg",
    imageAlt: "The Peninsula Paris on Avenue Kléber, its stone façade lit at dusk behind a line of trees",
    imageCredit: { label: "PPR 19, 2014, CC BY-SA 4.0, via Wikimedia Commons (cropped)", url: "https://commons.wikimedia.org/wiki/File:The_Peninsula_Paris,_23_June_2014.jpg" },
    hotelsUrl: "https://www.hotels.com/ho468076/",
    directBookingUrl: "https://www.peninsula.com/en/paris/5-star-luxury-hotel-16th-arrondissement",
    quickFacts: [
      { label: "Address", value: "19 Avenue Kléber, Paris 16e" },
      { label: "Rooms", value: "200, including 93 suites" },
      { label: "Pool", value: "20 metres, indoors" },
      { label: "Best for", value: "Long flights, families and space" },
    ],
    standout: "Arrival from 6am and departure until 10pm could be worth more than a room upgrade. Check that your booking qualifies.",
    factCheckNote: "This is a researched assessment, not a review of a stay. Rooms, opening hours, facilities and booking terms were checked on the hotel's own website on 23 December 2026. The Hôtel Majestic history comes from the secondary source listed. No rate was checked, and we have not judged service, sleep or food.",
    factCheckSources: [
      { label: "The Peninsula Paris: overview and Peninsula Time", url: "https://www.peninsula.com/en/paris/5-star-luxury-hotel-16th-arrondissement" },
      { label: "The Peninsula Paris: rooms and suites", url: "https://www.peninsula.com/en/paris/luxury-hotel-room-suite-types" },
      { label: "The Peninsula Paris: dining", url: "https://www.peninsula.com/en/paris/hotel-fine-dining" },
      { label: "L'Oiseau Blanc: hours and menus", url: "https://www.peninsula.com/en/paris/hotel-fine-dining/french-rooftop-loiseau-blanc" },
      { label: "LiLi: hours and menus", url: "https://www.peninsula.com/en/paris/hotel-fine-dining/lili-cantonese-chinese" },
      { label: "The Peninsula Paris: pool", url: "https://www.peninsula.com/en/paris/wellness/pool" },
      { label: "Sortir à Paris: history of the Hôtel Majestic", url: "https://www.sortiraparis.com/en/where-to-eat-in-paris/hotel/articles/335173-history-hotel-palace-the-peninsula-paris-16" },
    ],
    relatedReading: [
      { label: "The 10 best hotels in Paris", url: "/best-hotels/paris" },
      { label: "Where to stay in Paris", url: "/guides/where-to-stay-in-paris" },
      { label: "Our review of Four Seasons George V", url: "/hotels/four-seasons-george-v-paris" },
    ],
    sections: [
      { heading: "The short answer", body: [
        "The Peninsula is the Paris hotel to consider when comfort and logistics matter more than a romantic address. Its rooms are large, its pool is a real one, and its check-in policy can rescue the first day after an overnight flight. Avenue Kléber runs from the Arc de Triomphe, which makes the western side of the city easy.",
        "It is less convincing for travellers who want to step outside into village streets and small cafés. This part of the 16th arrondissement is broad, formal and residential. If that sounds dull to you, a hotel in Saint-Germain or the Marais will make you happier, whatever it lacks in square metres.",
      ] },
      { heading: "Peninsula Time is the real luxury", body: [
        "The hotel's most useful benefit is not in the room. Under a programme called Peninsula Time, guests can arrive from six in the morning and stay until ten at night on the day they leave, without a charge. For anyone landing at dawn from Asia or North America, that can turn a lost day into a shower, a sleep and lunch. At the other end, it allows a full final day before a late flight.",
        "There is a condition, and it affects how you should book. The hotel presents Peninsula Time as a benefit of booking direct, for individual guests. We earn a commission when readers book through some partner links, including the one on this page, so let us be plain: if those hours matter to you, compare the direct rate, and do not assume a reservation made through a travel site includes them. Ask the hotel to confirm your times in writing.",
      ] },
      { heading: "Rooms: large, but read the range", body: [
        "The building has 200 rooms, of which 93 are suites. A Deluxe Room is published at 35 to 45 square metres and takes two adults. That is a wide range for one name, so two guests paying the same price could have noticeably different rooms. Ask for the size of the one you will be given.",
        "The Premier Room, at 45 to 50 square metres, is the category that makes the hotel's case. It adds a separate dressing room and a double vanity, and it can take a third person. The Grand Premier Room, at 50 square metres, adds a private balcony. A Junior Suite begins at the same 50 square metres and adds a sitting area, so compare the two floor plans before paying for the word 'suite'.",
        "Do not book on the assumption that you will see the Eiffel Tower. The room descriptions speak of Parisian views, but the only category whose published summary promises the tower is the Rooftop Eiffel Suite. If a view is the point of the trip, have the reservation name it.",
      ] },
      { heading: "Two ambitious restaurants under one roof", body: [
        "L'Oiseau Blanc sits on the rooftop and holds two Michelin stars under the chef David Bizet. It is named after the biplane in which Charles Nungesser and François Coli tried to cross the Atlantic in 1927, and a replica of the aircraft hangs outside, pointed at the Eiffel Tower. It opens every day for lunch and dinner, but the shorter lunch menu is not offered at weekends or on public holidays. A weekday lunch is the sensible way in.",
        "LiLi, the Cantonese restaurant on the ground floor, opens from Tuesday to Saturday only, with a dim sum lunch menu published at €68 from Tuesday to Friday. Le Lobby, Le Bar Kléber and the covered terrace fill the gaps. A Sunday and Monday stay would miss LiLi entirely, which is worth knowing before you plan around it.",
      ] },
      { heading: "The pool and spa", body: [
        "The indoor pool measures 20 metres by five and opens from half past six in the morning until ten at night. Access is limited to hotel guests and spa members, which should help on a busy weekend. Children may swim with a parent or guardian, and the page gives no restricted hours for them. There are eight treatment rooms, two of them for couples, and the two fitness rooms were renovated in March 2025.",
        "Families should put this next to the room sizes. A third person in a 45-square-metre room, a pool without a narrow children's timetable and an early check-in add up to an easier Paris than many palaces offer.",
      ] },
      { heading: "The verdict", body: [
        "The building opened in 1908 as the Hôtel Majestic and spent decades as government offices before returning as The Peninsula in 2014. That history gives the hotel its scale, and scale is what you are buying. Book a Premier Room, secure Peninsula Time and reserve a weekday lunch upstairs, and the case is strong. Book the smallest Deluxe Room for one short night and you pay for things you will not use.",
        "This is a judgement on what the hotel publishes, not on nights spent there. We have not tested the service, the beds or the kitchens, so we give no score and would treat any claim about the atmosphere with care until we have.",
      ] },
    ],
  },
  {
    slug: "rosewood-london",
    name: "Rosewood London",
    city: "London",
    country: "United Kingdom",
    region: "Europe",
    category: "City Grande Dame",
    assessment: true,
    author: "The Hotel Life",
    tagline: "A courtyard hotel in Holborn with better evenings than most, and no pool on the list",
    excerpt: "Rosewood London assessed: which room upgrade earns its price, when the Mirror Room and Scarfes Bar open, the spa without a pool, and who Holborn suits.",
    year: checked,
    factChecked: checked,
    heroImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/View_of_the_Rosewood_Hotel_from_High_Holborn_-_geograph.org.uk_-_5344653.jpg/1920px-View_of_the_Rosewood_Hotel_from_High_Holborn_-_geograph.org.uk_-_5344653.jpg",
    cardImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/View_of_the_Rosewood_Hotel_from_High_Holborn_-_geograph.org.uk_-_5344653.jpg/1920px-View_of_the_Rosewood_Hotel_from_High_Holborn_-_geograph.org.uk_-_5344653.jpg",
    imageAlt: "Looking up at the domed tower and columned façade of Rosewood London on High Holborn",
    imageCredit: { label: "Robert Lamb, 2017, CC BY-SA 2.0, via Wikimedia Commons (cropped)", url: "https://commons.wikimedia.org/wiki/File:View_of_the_Rosewood_Hotel_from_High_Holborn_-_geograph.org.uk_-_5344653.jpg" },
    hotelsUrl: "https://www.hotels.com/ho164989/",
    directBookingUrl: "https://www.rosewoodhotels.com/en/london",
    quickFacts: [
      { label: "Address", value: "252 High Holborn, London WC1" },
      { label: "Smallest room", value: "29 square metres" },
      { label: "Check-in and out", value: "3pm and noon" },
      { label: "Best for", value: "Theatre, museums and a good bar" },
    ],
    standout: "The first upgrade buys two square metres. Skip it, or go straight to the Grand Premier Room.",
    factCheckNote: "This is a researched assessment, not a review of a stay. Rooms, opening hours, facilities and policies were checked on the hotel's own website on 23 December 2026. No rate was checked, and we have not judged service, sleep or food. This is the High Holborn hotel, not The Chancery Rosewood in Grosvenor Square.",
    factCheckSources: [
      { label: "Rosewood London: rooms and sizes", url: "https://www.rosewoodhotels.com/en/london/accommodation?category=rooms" },
      { label: "Rosewood London: hotel policy", url: "https://www.rosewoodhotels.com/en/london/hotel-policy" },
      { label: "Holborn Dining Room", url: "https://www.rosewoodhotels.com/en/london/dining/holborn-dining-room" },
      { label: "Mirror Room", url: "https://www.rosewoodhotels.com/en/london/dining/mirror-room" },
      { label: "Scarfes Bar", url: "https://www.rosewoodhotels.com/en/london/dining/scarfes-bar" },
      { label: "Rosewood London: spa", url: "https://www.rosewoodhotels.com/en/london/wellness/spa" },
      { label: "Rosewood London: fitness suite", url: "https://www.rosewoodhotels.com/en/london/wellness/fitness" },
      { label: "Rosewood London: location", url: "https://www.rosewoodhotels.com/en/london/overview/location" },
    ],
    relatedReading: [
      { label: "The 10 best hotels in London", url: "/best-hotels/london" },
      { label: "Where to stay in London", url: "/guides/where-to-stay-in-london" },
      { label: "Our review of The Savoy", url: "/hotels/the-savoy-london" },
    ],
    sections: [
      { heading: "The short answer", body: [
        "Rosewood London suits a visitor who wants a grand building without a Mayfair postcode. It stands on High Holborn, a short walk from Holborn station and the Central and Piccadilly lines, with the British Museum to one side and Covent Garden's theatres to the other. St Pancras and King's Cross are each just over a mile away, which makes it a sensible choice before or after a train to Paris.",
        "It is the wrong hotel for anyone who wants to swim before breakfast, or whose week is spent in the shops of Bond Street. Holborn is a working district of lawyers and offices. That gives it energy on a Tuesday and leaves it quieter at the weekend, which you may count as a fault or a favour.",
      ] },
      { heading: "The building", body: [
        "The hotel occupies the former headquarters of the Pearl Assurance company, and it has the confidence of an institution that expected to last: columns, a domed tower and an archway leading off the street into a courtyard. Rosewood opened here in October 2013. The courtyard is more than a photograph. It gives some rooms an outlook away from the traffic, and it hosts seasonal dining, with a chalet in winter and a terrace in summer.",
        "That scale has a cost. In a building this size, two rooms with the same name can be a long corridor apart and face quite different ways. Tell the hotel what matters most to you, whether that is quiet, daylight or a short walk to the lift, and choose one. A list of six preferences is easy to ignore.",
      ] },
      { heading: "Rooms: skip the first upgrade", body: [
        "The published sizes make this decision unusually clear. The Deluxe Room is 29 square metres. The Executive Room above it is 31. Unless the price gap is small or you need to sleep a third person, two square metres are hard to justify.",
        "The Grand Executive Room, at 33 square metres, is described with city or courtyard views, so ask which one you would get. The Grand Premier Room, at 37, is where the extra space becomes something you would notice every day. The Junior Suite reaches 44. For a stay of three nights or more, we would compare the Deluxe directly with the Grand Premier and ignore the steps between.",
        "Families have three routes. The Family Room has two double beds in 36 square metres and takes four. The two-bedroom options, at 62 and 68 square metres, take up to six and give parents a door to close. Children of sixteen and under can share their parents' room at no extra cost, with an extra bed available in some categories.",
      ] },
      { heading: "Evenings are the strength", body: [
        "Scarfes Bar opens from four in the afternoon, with cocktails and light food by a fire. The hotel takes reservations, and you should make one: being a guest upstairs is no promise of a seat. Holborn Dining Room is a British brasserie with its own pie kitchen and a gin bar. It serves breakfast, lunch and dinner every day, with dinner from five until ten, which is useful before a play.",
        "The Mirror Room needs more care. It serves breakfast and afternoon tea daily, but dinner only from Tuesday to Saturday. The tea is themed around art and changes with the season, and a festive version runs until 3 January. If a particular tea is the reason for your visit, check what is being served on your date.",
      ] },
      { heading: "The spa has limits", body: [
        "The spa, called Sense, lists treatment rooms, a relaxation lounge, a sauna and steam rooms. It does not list a swimming pool, and neither do any of the hotel's other facility pages we checked. Do not let the word 'spa' mislead you if a pool matters. The spa is open from half past ten until seven, so it will not serve an early riser or anyone back late from a meeting.",
        "The gym makes up some of the ground, opening 24 hours a day for guests. Dogs and cats stay free of charge and are welcome in the restaurants and bars, on a lead, which is rarer than it should be among hotels of this kind.",
      ] },
      { heading: "The verdict", body: [
        "Rosewood London looks strongest as a hotel for people who go out: to the theatre, to a museum, to dinner, and then back for a last drink in a room with a fire. Book the Deluxe if you will barely be in it, or the Grand Premier if you will. Reserve the bar and any tea before you travel.",
        "Travellers who want a pool, or a slow day inside the hotel, have better choices in London. As with every assessment that does not follow a stay, we have left out a score. The published facts can tell you whether the hotel fits your trip. They cannot tell you how well it looks after you when something goes wrong.",
      ] },
    ],
  },
];
