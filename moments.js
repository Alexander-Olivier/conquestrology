/* Conquestrology: the 36 moments.
   Each house (temperament x mode) has three moments: one at its height, one under strain, one at a crossroads.
   The situation questions decide which of the two you draw. Every moment has its own page:
   the geopolitics of that exact year, and the analogy with a life and a character. */

window.EMPIRE_MOMENTS = (function () {

  /* ---------- Situation questions: about now, not about character ---------- */
  var SITUATION = [
    { art: "art/s01.jpg", topic: "Borders",
      q: "Look at your borders this year. You feel:",
      a: [
        { s: "high", tag: "expanding", text: "Expanding. There is a new province every month." },
        { s: "high", tag: "settled", text: "Settled. The lines are where I want them." },
        { s: "strain", tag: "encircled", text: "Hemmed in. Everyone I know has a watchtower." },
        { s: "cross", tag: "redrawn", text: "Moving. Something big is about to redraw them." }
      ] },
    { art: "art/s02.jpg", topic: "Alliances",
      q: "The alliance you are in right now:",
      a: [
        { s: "high", tag: "lifted", text: "Lifts me. We win more together." },
        { s: "strain", tag: "costly", text: "Costs me. I pay for their wars." },
        { s: "strain", tag: "stuck", text: "I cannot leave it. Also, we cannot agree on anything." },
        { s: "cross", tag: "renegotiating", text: "Up for renegotiation. Everyone is rereading the treaty." }
      ] },
    { art: "art/s03.jpg", topic: "Energy",
      q: "Your energy this season:",
      a: [
        { s: "high", tag: "gallop", text: "A gallop. I started three things before lunch." },
        { s: "high", tag: "cruise", text: "A cruise. Steady, well-fed, on schedule." },
        { s: "strain", tag: "exhausted", text: "Running on fumes, and the next campaign is already planned." },
        { s: "cross", tag: "restless", text: "Restless. Something is about to start and I can feel it." }
      ] },
    { art: "art/s04.jpg", topic: "Reputation",
      q: "Who is talking about you lately:",
      a: [
        { s: "high", tag: "admired", text: "Admirers. People copy my recipes." },
        { s: "high", tag: "rivals", text: "Rivals. Which means I am worth rivalling." },
        { s: "strain", tag: "vultures", text: "The people waiting for the will." },
        { s: "cross", tag: "newcomer", text: "A stranger with an offer I haven't answered yet." }
      ] },
    { art: "art/s05.jpg", topic: "Horizon",
      q: "Your appetite for new places:",
      a: [
        { s: "high", tag: "wanderlust", text: "Packing already. There is a coast I have not seen." },
        { s: "high", tag: "open", text: "Open to it, if someone else books the ship." },
        { s: "strain", tag: "home", text: "Home is enough. Home is, frankly, a lot." },
        { s: "cross", tag: "torn", text: "Torn. Half of me wants to leave, half wants to dig in." }
      ] },
    { art: "art/s06.jpg", topic: "Pressure",
      q: "Someone pushes you today. You:",
      a: [
        { s: "high", tag: "pushback", text: "Push back harder, and then some." },
        { s: "high", tag: "negotiate", text: "Negotiate. Everything has a price, including this." },
        { s: "strain", tag: "tired", text: "Barely notice. I have been pushed all year." },
        { s: "cross", tag: "weighing", text: "Stop and think. This one could change everything." }
      ] }
  ];

  var NOW = {
    expanding: "Right now you are expanding, and it feels like the natural order of things.",
    settled: "Right now your borders are where you want them, which is rarer than it sounds.",
    encircled: "Right now you feel surrounded. Every neighbour has built a watchtower, and you have started counting them.",
    lifted: "Your alliances are lifting you this season. Enjoy it; history says it does not last.",
    costly: "Your alliances are costing you more than they give. You keep paying because leaving looks worse.",
    stuck: "You are in an alliance you cannot leave and cannot fix. The two capitals do not agree on anything, including the problem.",
    gallop: "You are at a gallop. Three things started before lunch, none of them finished, all of them yours.",
    cruise: "You are cruising: steady, well-fed, on schedule. The empire runs itself, which is the dangerous part.",
    exhausted: "You are running on fumes, and the next campaign is already on the calendar.",
    admired: "People are copying you, which is the sincerest form of annoyance.",
    rivals: "You have rivals now. Congratulations: that is what being worth something looks like.",
    vultures: "The people around you have started talking about you in the past tense. You have noticed.",
    wanderlust: "You are packing already. There is a coast you have not seen, and it is bothering you.",
    open: "You would go somewhere new if someone else booked the ship.",
    home: "Home is enough this year. Home is, frankly, a lot.",
    pushback: "When pushed, you push back harder. The neighbours have noticed.",
    negotiate: "When pushed, you negotiate. Everything has a price, including peace.",
    tired: "When pushed lately, you barely notice. That is the part to worry about.",
    redrawn: "Right now your borders are moving, and you do not know yet where they will end up.",
    renegotiating: "Your alliances are up for renegotiation. Everyone has reread the treaty, including you.",
    restless: "You are restless. Something is about to start, and you can feel it in your sleep.",
    newcomer: "Someone new has turned up with an offer, and you have not decided what to do with it.",
    torn: "Half of you wants to leave and half of you wants to dig in. Both halves have a point.",
    weighing: "When pushed lately, you stop and think, because this one could change everything."
  };

  /* ---------- Additions for the twelve existing empires: their moment ---------- */
  var ADD = {
    rome: { nowLine: "You are at the top and the borders are long. The question this year is not what to take but what to hand back.", state: "high", moment: "Rome in AD 117", mapKey: "rome", flagKey: "rome",
      situation: [
        "AD 117. Trajan has just died in Cilicia on the way home from Mesopotamia, and the empire is the largest it will ever be: from the Atlantic to the Persian Gulf, from Hadrian's future wall to the Sahara. Dacia's gold is paying for a forum in Rome with a column that tells the war in pictures.",
        "The new emperor, Hadrian, looks at the map and does the unthinkable: he gives Mesopotamia back. The empire has reached the point where holding is harder than taking, and the next three centuries will be about walls, roads and keeping the show running."
      ],
      next: "History's next move: Hadrian builds the wall. The empire stops growing and starts administering, which is less glorious and lasts three hundred years." },
    mongol: { nowLine: "Everything is moving at once and all of it is yours. Decide now who gets what when you are not in the room.", state: "high", moment: "The Mongols in 1279", mapKey: "mongol", flagKey: "mongol",
      situation: [
        "1279. Kublai Khan has just finished the conquest of Song China at the battle of Yamen, and the Mongol world stretches from Korea to Hungary and from Siberia to Baghdad. One family rules a quarter of humanity. A letter can cross Eurasia in weeks on the relay stations; a Venetian merchant named Polo is at the court.",
        "The catch is already visible: the empire is four khanates that call each other cousin and fight each other anyway. The Great Khan in Beijing has the title; the Golden Horde and the Ilkhanate have the armies and their own ideas."
      ],
      next: "History's next move: the khanates drift apart within a generation. The roads stay open a century, then the plague travels down them." },
    macedon: { nowLine: "You are at the edge of the known map with a tired army that still loves you. Write the succession down.", state: "high", moment: "Macedon in 323 BC", mapKey: "macedon", flagKey: "macedon",
      situation: [
        "323 BC. Alexander is in Babylon, thirty-two years old, having marched from Greece to the Indus in eleven years and lost no battle. His army refused to go further at the river Beas; he turned back only because they asked. He is planning Arabia next.",
        "There is no successor, no constitution, and no map of what he has taken: only a man, his generals, and twenty cities named Alexandria. In June he gets a fever."
      ],
      next: "History's next move: he dies, and the generals carve the world into kingdoms within a decade. The idea of a Greek-speaking East outlives all of them." },
    british: { nowLine: "You have the most you will ever have, and the bill has arrived. Choose which promises to keep.", state: "high", moment: "Britain in 1920", mapKey: "british", flagKey: "british",
      situation: [
        "1920. The war is won, Germany's colonies and the Ottoman provinces have been added as mandates, and the empire covers a quarter of the land on earth. The Royal Navy is the largest in the world, the pound is the world's money, and a letter posted in London reaches Calcutta in three weeks.",
        "The bill has also arrived. Britain owes America, Ireland is in open revolt, India has just had Amritsar, and the dominions have fought a war and want a say. The peak and the first crack are the same year."
      ],
      next: "History's next move: twenty-seven years to Indian independence, and the keys handed back one country at a time, with ceremonies." },
    egypt: { nowLine: "The flood came on time again. Enjoy it, and look at the ships coming up the river.", state: "high", moment: "Egypt in 1450 BC", mapKey: "egypt", flagKey: "egypt",
      situation: [
        "1450 BC. Thutmose III has led seventeen campaigns into Syria and the empire reaches from the fourth cataract of the Nile to the Euphrates. Tribute arrives from Punt, Nubia and the Levant; Karnak is being enlarged with the proceeds. The flood came on time this year, as it has for fifteen centuries.",
        "Nothing about the system is new, and that is the strength: the calendar, the harvest, the priesthood and the pharaoh's office have outlived every neighbour that tried something different."
      ],
      next: "History's next move: a thousand more years of being invaded by people who then become Egyptian, until Rome, which did not." },
    inca: { epithet: "No money, no wheel, no writing. One door.", nowLine: "The system is perfect and you have just finished a fight with your own brother. Mind the door.", stats: [["Ambition", 80, "A continent, no wheel, no money."], ["Patience", 75, "Knotted the accounts by hand."], ["Chaos", 58, "A civil war, a plague, and one door."], ["Drama", 45, "Let the mountains do the talking."]], state: "strain", moment: "The Inca in 1532", mapKey: "inca", flagKey: "inca",
      situation: [
        "1532. The empire built in ninety years runs from Quito to Santiago on twenty-five thousand miles of road, with storehouses full and accounts kept on knotted string. It has also just finished a civil war: two brothers, Huascar and Atahualpa, fought for the throne after a plague killed their father, and the plague arrived before the strangers who brought it.",
        "Atahualpa has won and is marching to Cusco for the coronation when a hundred and sixty-eight Spaniards ask for a meeting at Cajamarca. The system was perfect. It had one door."
      ],
      next: "History's next move: the meeting is an ambush. The empire is run by Spain within a year, and the roads are still used today." },
    abbasid: { epithet: "Still the best salon in the world. The guests stopped listening.", nowLine: "The salon is full and the guards are choosing the host. Find out who actually runs your house.", stats: [["Ambition", 60, "A round city, built on purpose, a century ago."], ["Patience", 70, "Paid translators the weight of their books."], ["Chaos", 62, "The guards choose the caliph now."], ["Drama", 65, "A thousand and one nights of it."]], state: "strain", moment: "The Abbasids in 900", mapKey: "abbasid900", flagKey: "abbasid",
      situation: [
        "900. Baghdad is still the largest city in the world, the House of Wisdom still translates, and the caliph still has the title. He does not have the army: Turkish guards hired a lifetime ago now choose caliphs and retire them. Egypt pays no taxes, Iran is run by local dynasties, and Spain has its own caliph.",
        "The civilization is at its most refined at the exact moment the state is at its weakest. The guests are still coming to the salon. They have stopped listening to the host."
      ],
      next: "History's next move: three more centuries of exquisite irrelevance, then the Mongols in 1258." },
    venice: { nowLine: "The ships are launching daily and a bigger power is about to take the city next door. Sign the trade deal.", state: "high", moment: "Venice in 1450", mapKey: "venice", flagKey: "venice",
      situation: [
        "1450. The Arsenal can launch a galley a day. Venice holds Crete, Cyprus is coming, the Dalmatian coast is hers, and the spice trade from Alexandria passes through the Rialto. The doge is elected by a procedure so complicated it cannot be bribed, and the ledgers are kept in double entry.",
        "Constantinople falls to the Ottomans in three years. Venice will do what Venice does: sign a trade agreement with the conqueror within a year."
      ],
      next: "History's next move: three centuries of slowly losing islands to the Ottomans while throwing better and better parties." },
    carthage: { epithet: "Hannibal is winning. Nobody at home has noticed.", nowLine: "Your genius is winning abroad and nobody at home has sent reinforcements. Fund the thing you started.", state: "strain", moment: "Carthage in 218 BC", mapKey: "carthage200", flagKey: "carthage",
      situation: [
        "218 BC. Carthage has lost Sicily and Sardinia to Rome in the first war and rebuilt its fortune in Spain, where the silver mines are. Hannibal has just crossed the Alps with the elephants and will win every battle in Italy for the next fifteen years.",
        "The senate at home sends him almost nothing. The fleet is unpaid, the deals are many, the walls are old. A genius in the field and an absent back office: the whole empire in one sentence."
      ],
      next: "History's next move: Rome ignores Hannibal and attacks Carthage itself. Zama, 202 BC. Then, fifty years later, the end." },
    byzantine: { epithet: "The walls hold. The friends do not.", nowLine: "The walls are perfect and your friends are gathering a fleet. Check who the crusade is really for.", stats: [["Ambition", 55, "Keep Rome going one more century."], ["Patience", 92, "The walls held for most of them."], ["Chaos", 62, "Three emperors retired in fifteen years. Tidily."], ["Drama", 80, "Greek fire and purple silk."]], state: "strain", moment: "Byzantium in 1200", mapKey: "byzantine1200", flagKey: "byzantine",
      situation: [
        "1200. Constantinople is still the richest city in Christendom, behind the best walls ever built, keeper of Roman law and Greek learning. The empire around it has shrunk to the Aegean coasts. The Normans took Italy, the Seljuks took Anatolia's heart at Manzikert, and the Venetians took the trade.",
        "Three emperors have been blinded or deposed in fifteen years. A crusade is gathering in Venice, officially bound for Egypt."
      ],
      next: "History's next move: 1204. The crusade sacks Constantinople instead. The empire comes back, smaller, and holds another two and a half centuries." },
    ottoman: { nowLine: "You are powerful and sure, and Vienna is thirty years away. Do not let the sure part decide.", state: "high", moment: "The Ottomans in 1650", mapKey: "ottoman", flagKey: "ottoman1650",
      situation: [
        "1650. The empire runs from Algiers to Baghdad and from Budapest to Mecca. The sultan's court is the most magnificent in Europe, the janissaries are the most feared infantry, and Venice is losing Crete one fortress at a time. Vienna is thirty years away.",
        "Power is held quietly: through the grand viziers, the harem, the provincial governors and a very long memory. Everyone knows who was in the room."
      ],
      next: "History's next move: Vienna, 1683, the gates and the failure at them. Then two centuries of holding on, which the Ottomans do better than anyone." },
    mughal: { nowLine: "You have built something everyone can live inside. The small company with the charter is not your friend.", state: "high", moment: "The Mughals in 1600", mapKey: "mughal1600", flagKey: "mughal",
      situation: [
        "1600. Akbar has ruled for forty-four years and built an empire across northern India by conquering some kingdoms and marrying the rest. Hindus serve as generals and ministers; the jizya tax on non-Muslims has been abolished; the emperor has invented a religion of his own to see whether all the others can get along inside it.",
        "The treasury is enormous, the painting workshops are the finest on earth, and a small English company has just received a charter in London to trade with the East."
      ],
      next: "History's next move: the Taj Mahal, Aurangzeb's wars, and the small English company." }
  };

  /* ---------- The twelve new moments ---------- */
  var NEW = [
    {
      id: "german", t: "F", m: "C", state: "strain",
      name: "The German Empire", full: "The German Empire", moment: "Germany in 1914", mapKey: "german", flagKey: "german",
      epithet: "Surrounded, ambitious, and about to gamble everything.",
      dates: "1871 to 1918", color: "#2f2f2f", flagRatio: "3 / 2",
      capital: "Berlin", peak: "1914, the largest army and the second navy on earth", lasted: "47 years, and a century of consequences",
      resource: "Steel", patron: "The General Staff", century: "The twentieth, for about four years",
      center: [12, 51], zoom: 1.5, num: "XIII", card: "art/cards/german.jpg",
      cities: [["Berlin", 13.4, 52.5], ["Kiel", 10.1, 54.3], ["Strasbourg", 7.7, 48.6], ["Dar es Salaam", 39.3, -6.8], ["Windhoek", 17.1, -22.6]],
      stats: [["Ambition", 95, "A place in the sun, by any means."], ["Patience", 20, "Mobilization timetables measured in hours."], ["Chaos", 70, "A plan for every war except the long one."], ["Drama", 75, "Spiked helmets. Enough said."]],
      situation: [
        "1914. The German Empire is forty-three years old and already the strongest economy in Europe: more steel than Britain, the best universities, the largest army, a new navy built specifically to annoy the Royal Navy. It has colonies it does not need and a Kaiser who wants a place in the sun.",
        "It also has France on one side, Russia on the other, and Britain across the water, all three now allied, because Berlin spent twenty years making sure they would be. The General Staff has one plan, the Schlieffen Plan, and it only works if the war starts on time."
      ],
      core: [
        "You are the youngest person at the table and the most capable, and you cannot stand that the old powers got there first. You build faster than anyone, you plan harder than anyone, and you read every neutral act as encirclement.",
        "Your ambition is real and your talent is real. Your sense of being surrounded is also partly your own doing: you made the alliances that now worry you."
      ],
      best: "Brilliant under pressure. You organize, you industrialize, you do the thing in a quarter of the time. When you are given a goal and left alone, the result is a railway network.",
      worst: "You cannot leave a slight alone. You answer every threat with a bigger one, and you have a plan so detailed that you follow it off a cliff because changing it would mean admitting the plan was wrong.",
      love: "Intense and loyal, and exhausting to be allied with. You want a partner who is also a fortress, and you take every late reply as a secret treaty with someone else.",
      work: "The one who out-prepares the room, then cannot handle a colleague who does not follow the agenda. You would rather win the argument than the year.",
      next: "History's next move: August 1914. The plan starts on time and ends in mud. Four years later the empire is gone and the century is shaped by what you did.",
      nowLine: "You feel surrounded, and you are not entirely wrong. The question is whether you negotiate or mobilize.",
      allies: [["ottoman1900", "The other empire that feels encircled. You will drag each other into it."], ["austriahungary", "Your one ally. You know how that will go."]],
      rivals: [["british", "The navy you built to scare them worked. Too well."], ["russia", "The giant you fear and provoke in the same breath."]]
    },
    {
      id: "russia", t: "F", m: "X", state: "strain",
      name: "The Russian Empire", full: "The Russian Empire", moment: "Russia in 1905", mapKey: "russia", flagKey: "russia",
      epithet: "The biggest country on earth, and it just lost to the smallest navy that mattered.",
      dates: "1721 to 1917", color: "#3b5fa8", flagRatio: "3 / 2",
      capital: "Saint Petersburg", peak: "1905, one sixth of the land on earth", lasted: "196 years, and the winter is still there",
      resource: "Distance", patron: "General Winter", century: "The nineteenth",
      center: [60, 60], zoom: 0.7, num: "XIV", card: "art/cards/russia.jpg",
      cities: [["Saint Petersburg", 30.3, 59.9], ["Moscow", 37.6, 55.8], ["Vladivostok", 131.9, 43.1], ["Warsaw", 21.0, 52.2], ["Tashkent", 69.3, 41.3]],
      stats: [["Ambition", 80, "A warm-water port, one day."], ["Patience", 92, "Let the winter do the fighting."], ["Chaos", 65, "A revolution every few decades, to check the heating."], ["Drama", 90, "Tolstoy wrote it down."]],
      situation: [
        "1905. Russia is the largest state on earth, with a railway that reaches the Pacific and an army that outnumbers everyone's. It has just lost a war to Japan, a country it did not take seriously, and its entire Baltic fleet sailed around the world to be sunk in an afternoon at Tsushima.",
        "At home, troops have fired on a crowd in front of the Winter Palace, and the tsar has promised a parliament he does not intend to listen to. Everything is enormous and nothing works, and everyone can see it."
      ],
      core: [
        "You hold more than anyone and move slower than anyone, and you are sure that patience will win in the end, because it usually has. You take a loss personally and a long time. You do not explain yourself to smaller people.",
        "Underneath the stubbornness is a real tenderness about home, land and the people who stayed. Underneath that is a grudge the size of Siberia."
      ],
      best: "Unbreakable when it counts. You absorb blows that would end other people and come back in winter. You are generous with what is yours, and everything, eventually, is yours.",
      worst: "You confuse size with strength and confuse silence with loyalty. You ignore the small, fast rival until the fleet is at the bottom of the sea, and then you blame the admiral.",
      love: "Slow, deep and possessive. You want a partner who will stay through the winter, and you will test whether they mean it. Apologies come as actions, years later.",
      work: "The institution nobody can move and nobody can do without. You outlast three reorganizations by ignoring them. Beware the quick colleague from the small department.",
      next: "History's next move: a promised parliament, a decade of grievance, a war, and 1917. The country survives the empire. It usually does.",
      nowLine: "You are vast and tired, and something small and fast has just embarrassed you. Rest before you react.",
      allies: [["france", "You love each other at a distance and will both regret it."], ["byzantine", "The grandmother you claim. The Third Rome, you say."]],
      rivals: [["japan", "The small navy you did not take seriously."], ["german", "The neighbour with the timetable."]]
    },
    {
      id: "france", t: "F", m: "M", state: "strain",
      name: "The French Empire", full: "The French Empire", moment: "France in 1812", mapKey: "france", flagKey: "france",
      epithet: "Won every battle, marched too far, and everyone is against you.",
      dates: "1804 to 1815", color: "#2f4fa0", flagRatio: "3 / 2",
      capital: "Paris", peak: "1812, Europe from Lisbon to Moscow, briefly", lasted: "11 years, and every legal code since",
      resource: "Momentum", patron: "The Grande Armée", century: "The nineteenth, for a decade",
      center: [8, 47], zoom: 1.3, num: "XV", card: "art/cards/france.jpg",
      cities: [["Paris", 2.35, 48.9], ["Milan", 9.2, 45.5], ["Amsterdam", 4.9, 52.4], ["Madrid", -3.7, 40.4], ["Moscow", 37.6, 55.8]],
      stats: [["Ambition", 98, "Crowned himself. Saved time."], ["Patience", 8, "Invaded Russia in June."], ["Chaos", 85, "A new map of Europe every eighteen months."], ["Drama", 92, "The hat alone."]],
      situation: [
        "1812. Napoleon rules or controls almost all of continental Europe. His relatives are kings of Spain, Naples, Holland and Westphalia; his legal code runs from Lisbon to Warsaw; he has beaten Austria four times, Prussia once, decisively, and Russia twice. Britain is unbeaten only because it is an island.",
        "Spain is a wound that will not close, the continental blockade is making everyone poor, and in June he marches six hundred thousand men into Russia to make the tsar obey a trade policy. He will reach Moscow. Moscow will be on fire."
      ],
      core: [
        "You are the most talented person in any room you walk into, and you walk into every room. You reshape everything you touch, you do it at a run, and you cannot stop, because stopping would let the others catch up and they are all against you now.",
        "The exhaustion is the tell. You keep winning the battle and losing the year, and the people who loved you at the start are counting the dead."
      ],
      best: "Genius in motion. You change the shape of a problem instead of solving it, you promote on talent, and for a while everyone around you is better than they were.",
      worst: "You cannot consolidate. You mistake a new victory for a cure, you overreach because retreat would mean someone else was right, and you turn allies into enemies by making them relatives.",
      love: "Overwhelming, then absent. You divorce the person you loved for a dynasty, and write her letters from Russia. The partner who can keep up gets the world; the one who cannot gets Elba.",
      work: "The colleague who took over three departments by Tuesday and is running on four hours of sleep. Everyone admires you. Everyone is also, quietly, in a coalition.",
      next: "History's next move: the retreat from Moscow, Leipzig, abdication, Elba, a hundred days, Waterloo. And then the code, the metric system and the map remain.",
      nowLine: "You are taking over everything at work, and it is working, and you are exhausted, and they have started meeting without you.",
      allies: [["macedon", "The other young man who ran out of world."], ["russia", "A treaty on a raft on a river. It lasted five years."]],
      rivals: [["british", "The island you could not reach."], ["austria", "Your in-laws. They hosted the peace and did not invite you."]]
    },
    {
      id: "japan", t: "E", m: "M", state: "high",
      name: "Imperial Japan", full: "The Empire of Japan", moment: "Japan in 1905", mapKey: "japan", flagKey: "japan",
      epithet: "Rebuilt itself in forty years, then beat an empire to prove it.",
      dates: "1868 to 1947", color: "#c0282d", flagRatio: "10 / 7",
      capital: "Tokyo", peak: "1905, the first Asian power to defeat a European empire", lasted: "79 years, and the longest-lived companies on earth",
      resource: "Discipline", patron: "The Meiji oath", century: "The twentieth, early",
      center: [137, 37], zoom: 1.5, num: "XVI", card: "art/cards/japan.jpg",
      cities: [["Tokyo", 139.7, 35.7], ["Port Arthur", 121.3, 38.8], ["Taipei", 121.5, 25.0], ["Tsushima", 129.3, 34.4], ["Nagasaki", 129.9, 32.8]],
      stats: [["Ambition", 88, "From closed country to great power in one lifetime."], ["Patience", 60, "Forty years of homework, then one afternoon."], ["Chaos", 30, "Everything in order, including the revolution."], ["Drama", 70, "Tsushima. The whole fleet."]],
      situation: [
        "1905. Thirty-seven years ago Japan was a closed country of samurai and rice. The Meiji state sent its best students abroad, copied the Prussian army, the British navy, the French law code and the German constitution, built railways and shipyards, and this May sank the entire Russian Baltic fleet in the Tsushima strait.",
        "It now holds Taiwan and Korea's future and is treated, for the first time, as an equal by the powers it studied. The treaty at Portsmouth gives it less than it won, and the crowds in Tokyo riot. The lesson learned is the dangerous one: the world respects force."
      ],
      core: [
        "You are the person who rebuilt themselves completely, on purpose, in a way nobody thought possible. You learn from everyone, you keep what works, and you keep your own core underneath the borrowed uniform.",
        "You carry the pride of the self-made and the sensitivity of the newly arrived. You notice when the old powers do not quite treat you as one of them."
      ],
      best: "Disciplined transformation. You can take a foreign idea, make it yours, and do it better. You are loyal to the group, meticulous in execution, and your word is the contract.",
      worst: "You confuse respect with fear, and you can decide that the only way to be taken seriously is to be feared. You also do not know when to stop copying the worst habits of the people you admired.",
      love: "Formal on the surface, intense underneath. You show love by competence and reliability, and you expect the same. The partner who understands the ritual gets everything behind it.",
      work: "The colleague who changed careers at thirty-five and is now the best in the department. You are the model everyone cites and nobody can quite copy.",
      next: "History's next move: the lesson of 1905 becomes the policy of 1931, and then 1941. The rebuilt country rebuilds itself again after 1945, and does it better.",
      nowLine: "You have just reinvented yourself and won. Decide what the win is for before it decides for you.",
      allies: [["british", "Allied in 1902. The navy you copied."], ["german", "The constitution you copied and the army you drilled."]],
      rivals: [["russia", "The giant you embarrassed."], ["qing", "The neighbour you beat first, in 1895, and did not forgive for being large."]]
    },
    {
      id: "qing", t: "E", m: "X", state: "strain",
      name: "Qing China", full: "The Qing Empire", moment: "China in 1793", mapKey: "qing", flagKey: "qing",
      epithet: "We possess all things, and have no use for your manufactures.",
      dates: "1644 to 1912", color: "#d2a528", flagRatio: "3 / 2",
      capital: "Beijing", peak: "1793, a third of humanity and the largest economy on earth", lasted: "268 years, and the borders of China today",
      resource: "Rice", patron: "The Mandate of Heaven", century: "The eighteenth",
      center: [105, 36], zoom: 1.0, num: "XVII", card: "art/cards/qing.jpg",
      cities: [["Beijing", 116.4, 39.9], ["Nanjing", 118.8, 32.1], ["Guangzhou", 113.3, 23.1], ["Lhasa", 91.1, 29.7], ["Kashgar", 76.0, 39.5]],
      stats: [["Ambition", 50, "Already had everything, said so in writing."], ["Patience", 95, "Four thousand years of exams."], ["Chaos", 15, "One port open to foreigners. One."], ["Drama", 60, "The kowtow argument."]],
      situation: [
        "1793. The Qianlong emperor has ruled for fifty-eight years over the largest, richest and most populous state on earth. Tibet, Xinjiang, Mongolia and Taiwan are in; the treasury is full; the civil service is chosen by examination as it has been for a thousand years. Europeans may trade at one port, Guangzhou, under supervision.",
        "Lord Macartney arrives from Britain with clocks and telescopes and a request to open more ports. He will not kowtow. The emperor's reply to King George is polite and total: the Celestial Empire possesses all things and has no need of your country's manufactures. Forty-seven years later the British come back with gunboats and opium."
      ],
      core: [
        "You are the one who built the biggest, oldest, most refined system in the room, and you are therefore certain that nothing outside it matters. You hold, you refine, you examine, and you politely decline to notice the clock the stranger brought.",
        "Your confidence is earned. It is also the thing that will be used against you, because the people you are not watching are watching you."
      ],
      best: "Unmatched continuity. You keep the thing running across generations, you make it beautiful, and you give everyone a place in it. When you set a standard, it lasts a thousand years.",
      worst: "Complacent in a way only the genuinely great can be. You mistake the size of your house for the size of the world, and you file the warning under correspondence.",
      love: "Dignified, slow and absolute. You want a partner who respects the forms, and you can take years to say the plain thing. You keep everything, including the letters.",
      work: "The department that has done it the same way for forty years and has the results to prove it, until the market changes. You are right about everything except what is coming.",
      next: "History's next move: 1839, the Opium War, the unequal treaties, and a century the Chinese still call humiliation. The system falls in 1912. The country does not.",
      nowLine: "You are settled, well-fed and sure of your house. Look at the clock the stranger left on the table.",
      allies: [["egypt", "The other river civilization that outlasted everyone."], ["abbasid", "Paper and the compass travelled between you."]],
      rivals: [["british", "Came with clocks, returned with gunboats."], ["japan", "The student who stopped bowing."]]
    },
    {
      id: "austriahungary", t: "E", m: "M", state: "strain",
      name: "Austria-Hungary", full: "The Austro-Hungarian Monarchy", moment: "Austria-Hungary in 1871", mapKey: "austriahungary", flagKey: "austriahungary",
      epithet: "Changed shape to save the relationship. Now you cannot agree on anything.",
      dates: "1867 to 1918", color: "#2e7d4f", flagRatio: "1008 / 672",
      capital: "Vienna and Budapest, which is the problem", peak: "1871, eleven nations, two parliaments, one elderly emperor", lasted: "51 years, and a lot of very good cafés",
      resource: "Compromise", patron: "Franz Joseph, who outlived everyone", century: "The nineteenth, late",
      center: [17, 47], zoom: 1.7, num: "XVIII", card: "art/cards/austriahungary.jpg",
      cities: [["Vienna", 16.4, 48.2], ["Budapest", 19.0, 47.5], ["Prague", 14.4, 50.1], ["Trieste", 13.8, 45.6], ["Sarajevo", 18.4, 43.9]],
      stats: [["Ambition", 45, "Mostly to be left alone, with dignity."], ["Patience", 85, "Fifty years with the same problem."], ["Chaos", 55, "Eleven nations, one army, no common language."], ["Drama", 80, "Waltzes, duels, and the Mayerling business."]],
      situation: [
        "1871. Five years ago Prussia beat Austria in seven weeks and threw it out of Germany. To survive, Vienna made a deal with the Hungarians: one emperor, two countries, two parliaments, two capitals, and a treaty on customs and the army renegotiated every ten years. It is called the Compromise and nobody is happy with it.",
        "This year Prussia has beaten France too and declared a German Empire. Vienna and Budapest could not agree to join France against Prussia, so they did nothing, and now the new Germany is the senior partner in everything Austria does. There are nine other nations inside the monarchy with their own ideas about parliaments."
      ],
      core: [
        "You are the one in the relationship that cannot be fixed and cannot be left. You changed your whole shape to keep it, and it worked, in the sense that you are still here. You are tired, courteous, and very good at arrangements that postpone the question.",
        "Underneath there is real grace: eleven languages, a civil service that works, music, cafés, the best-run bureaucracy in Europe. You hold together something that should not hold, and you know it."
      ],
      best: "The compromiser who keeps the family together. You build structures that let people who dislike each other function, and you do it with manners. Nobody runs a complicated household better.",
      worst: "You postpone the decision until the decision makes itself. You let the stronger partner next door set your policy because disagreeing would mean a fight you might lose, and then you have the fight anyway.",
      love: "Devoted, formal, and stuck. You stay in the arrangement long after it stopped being a relationship, because leaving would change the map. You deserve a partner, not a treaty.",
      work: "The manager holding two teams together that cannot stand each other, with a ten-year contract that gets renegotiated every ten years. Everyone depends on you. Nobody thanks you.",
      next: "History's next move: forty-three more years of waltzing around the question, then Sarajevo, 1914. The relationship ends when everything else does.",
      nowLine: "You are in an arrangement you cannot leave and cannot fix, and the neighbour has started making your decisions. Say the thing out loud.",
      allies: [["german", "The senior partner you did not choose."], ["austria", "You, before the compromise."]],
      rivals: [["russia", "The other empire with opinions about the Balkans."], ["ottoman1900", "You both have a province called Bosnia in your future."]]
    },
    {
      id: "usa", t: "A", m: "C", state: "high",
      name: "Pax Americana", full: "The United States at its unipolar moment", moment: "America in 1991", mapKey: "usa", flagKey: "usa",
      epithet: "The only superpower left, and sure this is the end of history.",
      dates: "1945 to the present", color: "#3c5ea8", flagRatio: "19 / 10",
      capital: "Washington", peak: "1991, the rival gone, the dollar everywhere, the internet about to start", lasted: "The last eighty years, and counting",
      resource: "Attention", patron: "The Federal Reserve", century: "The twentieth, as advertised",
      center: [-98, 39], zoom: 0.95, num: "XIX", card: "art/cards/usa.jpg",
      cities: [["Washington", -77.0, 38.9], ["New York", -74.0, 40.7], ["Los Angeles", -118.2, 34.1], ["Honolulu", -157.9, 21.3], ["Anchorage", -149.9, 61.2]],
      stats: [["Ambition", 90, "Declared the end of history. Sincerely."], ["Patience", 30, "Quarterly."], ["Chaos", 60, "Freedom, including the chaotic parts."], ["Drama", 85, "Hollywood did the marketing."]],
      situation: [
        "1991. The Soviet Union has just dissolved itself, the Gulf War was won in a hundred hours on television, the dollar is the world's money and American films, music and software are everyone's culture. There is no rival. A political scientist publishes a book saying history is basically over.",
        "The network of alliances, bases, treaties and markets built since 1945 now covers the globe with no one to balance it. The moment feels permanent. Moments like it never are."
      ],
      core: [
        "You are the host of the biggest party in the world and you built the house. You believe in openness, trade, ideas and talking, because they have worked for you, and you are genuinely surprised when someone does not want in.",
        "You are generous, restless, convinced, and a little deaf. Everyone wants your attention and you give it in short bursts."
      ],
      best: "You found things: institutions, companies, movements, whole industries, and you let other people run them. Your optimism is contagious and your network is the network.",
      worst: "You assume the moment is the world. You hear 'no' as a misunderstanding, you overextend into places you did not understand, and you mistake being everywhere for being welcome.",
      love: "Charming, open, quick to commit and quick to be elsewhere. You want a partner who shares the vision. You will have to learn that other people have their own.",
      work: "The founder with the biggest platform in the building, surrounded by partners who are also clients. Everything routes through you, until something does not.",
      next: "History's next move: 2001, 2008, and the discovery that history had not read the book.",
      nowLine: "You are on top with no one left to beat. The next decade is about what you do with no rival to blame.",
      allies: [["british", "The one you took the chair from, politely."], ["japan", "Rebuilt by you, then outsold you."]],
      rivals: [["russia", "The rival you outlasted and keep forgetting about."], ["qing", "The one that did not read the book about history ending."]]
    },
    {
      id: "spain", t: "A", m: "X", state: "strain",
      name: "Imperial Spain", full: "The Spanish Monarchy", moment: "Spain in 1640", mapKey: "spain", flagKey: "spain",
      epithet: "All the silver in the world passed through your hands, and none of it stayed.",
      dates: "1492 to 1898", color: "#b8232f", flagRatio: "3 / 2",
      capital: "Madrid", peak: "1640, half the known world, four bankruptcies", lasted: "406 years, and a language for five hundred million",
      resource: "Silver", patron: "The Escorial", century: "The sixteenth, which is the problem in 1640",
      center: [-30, 20], zoom: 0.75, num: "XX", card: "art/cards/spain.jpg",
      cities: [["Madrid", -3.7, 40.4], ["Seville", -6.0, 37.4], ["Mexico City", -99.1, 19.4], ["Lima", -77.0, -12.0], ["Naples", 14.3, 40.9], ["Manila", 121.0, 14.6]],
      stats: [["Ambition", 70, "The sun never set. The accounts did."], ["Patience", 75, "Stayed in the same war for eighty years."], ["Chaos", 50, "Bankrupt in 1557, 1575, 1596, 1607, 1627."], ["Drama", 85, "Black velvet, a ruff, and a grievance."]],
      situation: [
        "1640. The Spanish monarchy still rules Mexico, Peru, the Philippines, Naples, Milan, Sicily, Flanders and, for sixty years, Portugal and its empire. Silver from Potosí arrives in Seville every year and leaves immediately to pay Genoese bankers for wars already lost.",
        "This year Catalonia revolts and Portugal declares independence in the same month. The Thirty Years War has drained the army, the Dutch have stolen the trade, and the king's chief minister is about to be dismissed. The empire is intact on the map and hollow underneath."
      ],
      core: [
        "You hold more than anyone, you keep up every appearance, and you are quietly out of money. Everything you earn goes out the door to cover a commitment you made twenty years ago, and you would rather fight than renegotiate.",
        "You are proud, formal, and loyal to a fault, to a faith, a dynasty and a map. Underneath the black velvet is someone who worked very hard for a fortune they never got to spend."
      ],
      best: "You keep your word across oceans and decades. You build cathedrals, universities and cities that are still there, and you hold a sprawling, impossible enterprise together through sheer ceremony.",
      worst: "You spend income you have not received on wars you have already lost, and you confuse dignity with solvency. You will keep the ceremony long after the treasury is empty.",
      love: "Formal, loyal, extravagant and quietly broke. You would rather give a gift you cannot afford than admit a limit. The partner who sees the ledger and stays is the one.",
      work: "The senior manager with the biggest portfolio and the worst cash flow, holding together four projects that each think they are the main one. Impressive from outside. Exhausting from within.",
      next: "History's next move: Portugal goes, Catalonia almost goes, the Dutch are recognized, and Spain spends two centuries as the grand old house with the roof leaking.",
      nowLine: "Everything you earn is spoken for before it arrives. Stop keeping up the appearance for a month and see who stays.",
      allies: [["austria", "The cousins. Literally. Too literally."], ["venice", "A fellow holder, with better accounting."]],
      rivals: [["portugal", "Left you this year, with the empire."], ["british", "Sank the Armada and never let you forget it."]]
    },
    {
      id: "portugal", t: "A", m: "M", state: "high",
      name: "Portugal", full: "The Portuguese Empire", moment: "Portugal in 1500", mapKey: "portugal", flagKey: "portugal",
      epithet: "A small country that found a new coast every year.",
      dates: "1415 to 1999", color: "#2d6b3c", flagRatio: "1 / 1",
      capital: "Lisbon", peak: "1500, Brazil found this year, India reached two years ago", lasted: "584 years, longest of the European empires",
      resource: "Wind", patron: "Henry the Navigator", century: "The sixteenth",
      center: [-10, 20], zoom: 0.8, num: "XXI", card: "art/cards/portugal.jpg",
      cities: [["Lisbon", -9.1, 38.7], ["Elmina", -1.3, 5.1], ["Calicut", 75.8, 11.3], ["Porto Seguro", -39.1, -16.4], ["Malacca", 102.2, 2.2], ["Hormuz", 56.5, 27.1]],
      stats: [["Ambition", 85, "A country of a million people, mapping the planet."], ["Patience", 55, "Eighty years down the African coast."], ["Chaos", 60, "A sea monster on every map."], ["Drama", 65, "Camões wrote it as an epic."]],
      situation: [
        "1500. Vasco da Gama reached India by sea two years ago, around Africa, breaking the Venetian and Egyptian monopoly on spices in a single voyage. This year Cabral, sailing too wide on the same route, bumps into Brazil. Lisbon is suddenly the richest port in Europe and the king calls himself Lord of the Navigation.",
        "Portugal has a million people, no interior to speak of, and a school of navigation that has spent eighty years learning the winds. It does not conquer continents. It builds a fort and a chapel on every useful coast and sails on."
      ],
      core: [
        "You are the small one with the big map. You do not want to own the world; you want to see it, trade with it, and come back with stories and cinnamon. You adapt to every coast and you are restless on every one of them.",
        "You are curious, charming, slightly melancholy, and you never quite unpack. Your friends get postcards from places they cannot pronounce."
      ],
      best: "Creative and brave in a way that looks modest. You go where nobody has gone, with a small crew, and you make friends in every port. You carry ideas, words and recipes across oceans.",
      worst: "You spread yourself over too many coasts and under-invest in all of them. You sail on before the fort is finished, and someone with a bigger fleet moves in behind you.",
      love: "A sailor's love: intense in port, honest, and on a ship by spring. You write beautifully and you are hard to pin down. The partner who comes aboard is the one who lasts.",
      work: "The one who opens new markets and hands them to someone else to run. You are brilliant at the first voyage and bored by the second.",
      next: "History's next move: a century of being the gateway to Asia, then the Dutch and the English with larger fleets. The last port, Macau, is handed back in 1999.",
      nowLine: "You are packing already, and you are right to. The coast you have not seen is the one that will make you.",
      allies: [["british", "The oldest alliance in the world, 1386, still valid."], ["carthage", "The Phoenicians who went past Gibraltar first."]],
      rivals: [["spain", "Divided the world with you by treaty, then took the whole thing for sixty years."], ["venice", "The spice monopoly you broke in one voyage."]]
    },
    {
      id: "austria", t: "W", m: "C", state: "high",
      name: "The Austrian Empire", full: "The Austrian Empire", moment: "Austria in 1815", mapKey: "austria", flagKey: "austria",
      epithet: "Why win a battle when you can write the treaty?",
      dates: "1804 to 1867", color: "#c9a227", flagRatio: "3 / 2",
      capital: "Vienna", peak: "1815, the Congress of Vienna, everyone at your table", lasted: "63 years, and the map of Europe until 1914",
      resource: "Marriage", patron: "Metternich", century: "The nineteenth, first half",
      center: [16, 47], zoom: 1.6, num: "XXII", card: "art/cards/austria.jpg",
      cities: [["Vienna", 16.4, 48.2], ["Prague", 14.4, 50.1], ["Milan", 9.2, 45.5], ["Venice", 12.3, 45.4], ["Budapest", 19.0, 47.5]],
      stats: [["Ambition", 60, "To keep things exactly as they were in 1789."], ["Patience", 90, "The Congress danced for nine months."], ["Chaos", 25, "A secret police for every salon."], ["Drama", 75, "Beethoven played at the opening."]],
      situation: [
        "1815. Napoleon is on his way to Saint Helena, and Europe is being redrawn in Vienna, at Austria's table. An Austrian field marshal commanded the allied armies that beat him at Leipzig, and Austria's chancellor, Metternich, chairs the Congress and holds the pen.",
        "Metternich's system gives Austria Lombardy, Venice and the presidency of a German Confederation, and gives Europe a concert of five great powers who meet, talk, balance one another and stop revolutions together, with Vienna setting the agenda. It is a peace built on conversations and dinner parties, and it holds, mostly, for forty years."
      ],
      core: [
        "You are the power broker. You think in maps and decades, you keep the balance, and you won the peace with a seating plan. For the next thirty years every great power in Europe checks with Vienna first, and you are elegant about it.",
        "You are the Keeper who founds things: a system, an order, a way of talking that stops wars. Your neutrality is never passive. You stay out just long enough for everyone to need you, and then you choose."
      ],
      best: "The strategist who turns a war into a system. You build the structure others live in, you keep five great powers in balance instead of at war, and you do it with music.",
      worst: "You balance so carefully that you can end up nobody's friend. You stay neutral one time too many, and both sides remember. You keep everyone strong enough to matter, including the neighbour who is quietly growing stronger than you. Pragmatism is your gift, until people start to wonder whether they mean anything to you at all.",
      love: "Protective, strategic and warm in private. You marry for the family and love for yourself, and you are capable of both. You want a partner who respects the house and the rules of the house.",
      work: "The one who runs the committee that runs everything, and never raises their voice. The agenda is yours. So is the seating plan.",
      next: "History's next move: 1848, revolutions in every capital including yours; 1866, Prussia in seven weeks; 1867, the Compromise. You become Austria-Hungary.",
      nowLine: "You have just hosted the peace and everyone owes you dinner. Enjoy the quiet; it is about thirty years long.",
      allies: [["russia", "The Holy Alliance. Holy, briefly."], ["byzantine", "Fellow keepers of a very old idea of order."]],
      rivals: [["france", "Took Europe with the sword. You took it back with a treaty."], ["german", "The nephew who will take the family business."]]
    },
    {
      id: "hre", t: "W", m: "M", state: "strain",
      name: "The Holy Roman Empire", full: "The Holy Roman Empire", moment: "The Holy Roman Empire in 1250", mapKey: "hre", flagKey: "hre",
      epithet: "Neither holy, nor Roman, nor an empire, and somehow a thousand years old.",
      dates: "800 to 1806", color: "#d4a63c", flagRatio: "3 / 2",
      capital: "Wherever the emperor was sleeping", peak: "1250, the year the last great emperor died and nobody replaced him", lasted: "1,006 years, mostly as a committee",
      resource: "Titles", patron: "Charlemagne, in theory", century: "The thirteenth",
      center: [11, 48], zoom: 1.45, num: "XXIII", card: "art/cards/hre.jpg",
      cities: [["Aachen", 6.1, 50.8], ["Frankfurt", 8.7, 50.1], ["Palermo", 13.4, 38.1], ["Prague", 14.4, 50.1], ["Milan", 9.2, 45.5]],
      stats: [["Ambition", 55, "To be Rome, on paper."], ["Patience", 70, "A thousand years of meetings."], ["Chaos", 95, "Three hundred states, seven electors, no capital."], ["Drama", 80, "Excommunicated regularly."]],
      situation: [
        "1250. Frederick II, the emperor they called the wonder of the world, speaker of six languages, keeper of a zoo and a harem in Sicily, excommunicated twice, has just died. No one can agree on a successor. For the next twenty-three years there will be no emperor at all, and the princes, bishops and free cities of Germany will each run their own affairs.",
        "The empire is the most prestigious title in Europe and the least effective government. It has no capital, no standing army and no common tax; it has seven electors, three hundred jurisdictions and a very good seal. It will carry on like this for five more centuries."
      ],
      core: [
        "You are the person who holds a grand, old, undefinable role that everyone respects and no one obeys. You adapt to every room by being a slightly different thing in each. You keep the tradition, the symbols and the seal, and you let the actual work happen somewhere else.",
        "You are kind, scattered, culturally rich, and allergic to a decision that would make you simply one thing."
      ],
      best: "You hold a vast, diverse, argumentative family together by refusing to pick a side. You are the keeper of an idea that outlives every government built on it, and you are generous with titles.",
      worst: "You cannot be defined, which is charming at parties and fatal in a crisis. You delegate until there is nothing left to delegate, and you call the committee a constitution.",
      love: "Romantic about the idea, vague about the arrangement. You want a shared history, a crest and a long story. You are loyal to the relationship as a concept and absent from it as a schedule.",
      work: "The chairman of a board where every member has a veto. Your title is magnificent, your calendar is a tragedy, and the company has been around for a thousand years anyway.",
      next: "History's next move: the Great Interregnum, then the Habsburgs collect the title and keep it in the family for five hundred years, until Napoleon tells them to stop.",
      nowLine: "You are many things to many people and no one thing to yourself. Pick one for a year and see what happens.",
      allies: [["austria", "The family that eventually bought the title."], ["byzantine", "The other Rome. You disputed the name for seven hundred years."]],
      rivals: [["france", "Abolished you in 1806 with a letter."], ["venice", "Took your Italian income and sent a postcard."]]
    },
    {
      id: "ottoman1900", t: "W", m: "X", state: "strain",
      name: "The Ottomans", full: "The Ottoman Empire", moment: "The Ottomans in 1900", mapKey: "ottoman1900", flagKey: "ottoman",
      epithet: "The sick man of Europe, as diagnosed by people waiting for the will.",
      dates: "1299 to 1922", color: "#9b2f3e", flagRatio: "3 / 2",
      capital: "Constantinople", peak: "1900, still six hundred years old, still here, still the capital of two continents", lasted: "623 years, and the last 22 of them on borrowed time",
      resource: "Debt", patron: "The telegraph office", century: "The twentieth, for twenty-two years",
      center: [33, 36], zoom: 1.2, num: "XXIV", card: "art/cards/ottoman1900.jpg",
      cities: [["Constantinople", 29.0, 41.0], ["Salonica", 22.9, 40.6], ["Damascus", 36.3, 33.5], ["Baghdad", 44.4, 33.3], ["Mecca", 39.8, 21.4]],
      stats: [["Ambition", 40, "To make it to next year, with dignity."], ["Patience", 95, "Six centuries of practice."], ["Chaos", 65, "Everyone in the family has a plan, and a telegraph."], ["Drama", 90, "The world's longest death scene."]],
      situation: [
        "1900. The empire has lost Greece, Serbia, Romania, Bulgaria, Egypt, Tunisia and Cyprus in a century and still runs from Albania to Yemen. Its debts are administered by a European commission that collects its taxes. The sultan, Abdul Hamid II, rules by telegraph and secret police from a palace he rarely leaves.",
        "The powers call it the sick man of Europe and hold meetings about the inheritance. Inside, a generation of officers and students is reading constitutions. Everyone has a plan for what comes after. The empire's own plan is to outlast them, which it has done before."
      ],
      core: [
        "You are the person everyone has written off who is still, inconveniently, here. You keep going on loyalty, memory and a kind of stubborn grace, and you watch the people around you discuss your future in the past tense.",
        "You are intense, secretive, deeply tired, and more alive than the diagnosis. The grudges are intact. So is the capital."
      ],
      best: "Endurance that embarrasses the doctors. You hold the household together through losses that would end anyone else, and you keep the courtesy, the cuisine and the memory of who you were.",
      worst: "You rule by suspicion and telegraph. You see betrayal in every late reply, and you are so busy outlasting the vultures that you do not notice your own officers reading pamphlets.",
      love: "Loyal past all reason, guarded past all comfort. You expect to be left and are hurt when you are. The partner who stays through the long decline gets a devotion six centuries deep.",
      work: "The veteran everyone assumes is leaving, who has outlasted four reorganizations and knows where every file is. They are already discussing your office. You are still in it.",
      next: "History's next move: the Young Turk revolution in 1908, the Balkan wars, the world war, and 1922. The empire ends; a republic begins in its capital's old shadow.",
      nowLine: "People are discussing you in the past tense. You have outlasted worse. Decide what the next chapter is before they decide for you.",
      allies: [["german", "The ally who will drag you into the war that ends you."], ["ottoman", "You, at 1650. Remember that."]],
      rivals: [["russia", "Thirteen wars. They are counting."], ["british", "Called you sick for a century, then took the provinces."]]
    },
    /* ---------- The expansion: twelve Crossroads cards, one per house ---------- */
    {"id": "norse", "flagRatio": "1463 / 1250", "t": "F", "m": "C", "state": "cross", "name": "The Norse", "full": "The Norse world, from Vinland to Kyiv", "moment": "The Norse in 1000", "mapKey": "norse", "flagKey": "norse", "epithet": "Raid in summer, farm in winter, write a saga about both.", "dates": "793 to 1066", "color": "#5b6b7a", "capital": "Wherever the ship is", "peak": "1000, from Newfoundland to the Caspian", "lasted": "Two hundred and seventy years of raiding, and the sagas", "resource": "Longships", "patron": "Odin, pending a vote", "century": "The tenth, loudly", "center": [-8, 58], "zoom": 0.85, "num": "XXV", "card": "art/cards/norse.jpg", "cities": [["Hedeby", 9.6, 54.5], ["Nidaros", 10.4, 63.4], ["Reykjavik", -21.9, 64.1], ["Brattahlid", -45.5, 61.2], ["L'Anse aux Meadows", -55.5, 51.6], ["Dublin", -6.3, 53.3], ["Kyiv", 30.5, 50.5]], "stats": [["Ambition", 85, "From Baghdad's markets to Newfoundland."], ["Patience", 30, "Left America after a few winters."], ["Chaos", 88, "Settled disputes at the Thing, then by axe."], ["Drama", 80, "Named a land of ice Greenland, for the marketing."]], "situation": ["It's the year 1000, and the Icelanders are standing in a field arguing about God. Out at the edge of the world, Leif Erikson has just come back from a coast with grapes, timber and no name, and he's calling it Vinland. In the east, your cousins run Kyiv. In the south, your other cousins are the emperor's bodyguard in Constantinople. You've never been bigger, and you've never been less sure what you are.", "The emperor in Constantinople is the big employer who pays you very well to do the job nobody else will, and his church has just converted your cousins in Kyiv, the way a big company swallows a startup. The English are the ex who pays you to stay away, which only makes you visit more. The kings at home are the parents who want you to settle down and have started insisting. Iceland is the friend who has finally decided to put their life to a vote. And in Vinland, the locals are the new city that never asked for you, and there are more of them."], "next": "History's next move: you stayed. Within a century you were Christian kings, Norman barons and Russian princes, and the raids had turned into kingdoms. Your Norman grandchildren took England in 1066, and the English still call it a French invasion. Vinland was abandoned after a few winters and forgotten for nearly a thousand years, until someone dug it up in Newfoundland.", "nowLine": "Every place that took you in wants you to settle down and pick a god. Decide for yourself before the vote.", "allies": [["british", "You raided them, then moved in. Half their towns still have your names."], ["byzantine", "Their emperor slept better with you at the door. It was called the Varangian Guard."]], "rivals": [["france", "They gave you Normandy so you'd stop. You took England from there."], ["abbasid", "Their envoy met you on the Volga and wrote home that you never washed."]]},
    {"id": "ussr", "flagRatio": "2 / 1", "t": "F", "m": "X", "state": "cross", "name": "The Soviet Union", "full": "The Union of Soviet Socialist Republics", "moment": "The Soviet Union in 1961", "mapKey": "ussr", "flagKey": "ussr", "epithet": "First into space, last in the bread queue.", "dates": "1922 to 1991", "color": "#b3261e", "capital": "Moscow", "peak": "1961, the first man in space", "lasted": "69 years, and a long hangover", "resource": "Rockets", "patron": "The Central Committee", "century": "The twentieth, ahead of schedule", "center": [80, 58], "zoom": 0.7, "num": "XXVI", "card": "art/cards/ussr.jpg", "cities": [["Moscow", 37.6, 55.8], ["Leningrad", 30.3, 59.9], ["Baikonur", 63.3, 45.9], ["Kyiv", 30.5, 50.5], ["Novosibirsk", 82.9, 55.0], ["Vladivostok", 131.9, 43.1]], "stats": [["Ambition", 92, "Put a man in orbit in April."], ["Patience", 70, "Queued for a fridge, uncomplaining."], ["Chaos", 60, "Built a wall in one night in August."], ["Drama", 85, "Allegedly banged a shoe at the UN."]], "situation": ["It's April 1961, and a 27-year-old pilot called Yuri Gagarin has just gone round the Earth and come back smiling. The Americans are three weeks behind and furious. In October, at the Party Congress, you'll promise that your citizens will be living under full communism by 1980. That same month you test the largest bomb ever built, just so everyone's clear. You're on top of the world, literally, and you're about to find out what that costs.", "America is the rival you measure everything against, the colleague whose promotion you check before your own, in rockets, chess and hockey. Cuba is the new friend who lives right next door to your rival, which you enjoy far too much. Berlin is the friend who keeps trying to leave the group, so you've changed the locks. China is the protégé who has just walked out and is telling everyone you've gone soft. Your half of Europe is the family at Christmas: quiet, polite and counting the minutes."], "next": "History's next move: the following year you put missiles in Cuba, and the world came within a few phone calls of ending. You sent the first woman into space in 1963, but the Americans walked on the Moon in 1969. Communism did not arrive in 1980. The shops stayed empty, the plan kept being fulfilled on paper, and in 1991 the whole thing was signed out of existence in a hunting lodge.", "nowLine": "You've just done the impossible in public. Now spend a year on the boring things people actually live in.", "allies": [["russia", "You inherited the house and painted it red."], ["chinanow", "Your star pupil. It learned the plan and kept the shops."]], "rivals": [["usa", "Same race, different track: rockets, chess and ice hockey."], ["commonwealth", "They sat in your Kremlin once. You've been returning the visit ever since."]]},
    {"id": "commonwealth", "flagRatio": "5 / 3", "t": "F", "m": "M", "state": "cross", "name": "The Commonwealth", "full": "The Polish-Lithuanian Commonwealth", "moment": "The Commonwealth in 1610", "mapKey": "commonwealth", "flagKey": "commonwealth", "epithet": "Two countries, one king, and every noble can say no.", "dates": "1569 to 1795", "color": "#9b1b30", "capital": "Kraków, moving to Warsaw", "peak": "1610, its soldiers in the Moscow Kremlin", "lasted": "226 years, and a constitution", "resource": "Grain", "patron": "The nobility, all of it", "century": "The seventeenth, on horseback", "center": [28, 53], "zoom": 2, "num": "XXVII", "card": "art/cards/commonwealth.jpg", "cities": [["Kraków", 19.9, 50.1], ["Warsaw", 21.0, 52.2], ["Vilnius", 25.3, 54.7], ["Gdańsk", 18.6, 54.4], ["Lviv", 24.0, 49.8], ["Smolensk", 32.0, 54.8], ["Moscow", 37.6, 55.8]], "stats": [["Ambition", 75, "Got a Polish prince elected tsar."], ["Patience", 40, "Charged with wings on."], ["Chaos", 80, "Elected its kings. All of them."], ["Drama", 85, "Cavalry with feathers, for the sound."]], "situation": ["It's the summer of 1610, and your hussars have just smashed an army four times their size at Klushino, outside Moscow. Within weeks the Russian nobles offer the crown of the tsars to your king's teenage son, and in the autumn your soldiers march into the Kremlin. For a moment the biggest country in Europe could become yours, almost by accident. Your king, back home, would rather have it himself, and he's thinking it over.", "Russia is the company in chaos that has just offered you the top job: no boss, two fake ones and nobody getting paid, which is exactly why they want you. Sweden is the relative who took your old job and resents you personally. The Ottomans and the Tatars are the neighbours who come round every summer and take things. The Habsburgs are the friendly in-laws. And your nobles at home are your family, watching you go for the big job with pride and suspicion, mostly suspicion."], "next": "History's next move: the king hesitated, the Russians rose up, and in 1612 your starving garrison in the Kremlin surrendered. Russia got a new dynasty, the Romanovs, and eventually a national holiday about throwing you out. The liberum veto took over your parliament in 1652, a Swedish invasion called the Deluge followed, and although your king Sobieski saved Vienna from the Ottomans in 1683, your three neighbours had divided you up by 1795. Your constitution of 1791 was the first in Europe.", "nowLine": "Something big is being offered to you, almost by accident. Take it on terms you can live with, and don't send your dad.", "allies": [["hre", "Another club of nobles who elect the boss and then ignore him."], ["austria", "You'll save their capital in 1683. Remind them."]], "rivals": [["russia", "You were in their Kremlin. They made it a public holiday when you left."], ["ottoman", "You fought them for a century, then saved Europe from them at Vienna."]]},
    {"id": "persia", "flagRatio": "1 / 1", "t": "E", "m": "C", "state": "cross", "name": "Persia", "full": "The Achaemenid Persian Empire", "moment": "Persia in 500 BC", "mapKey": "persia", "flagKey": "persia", "epithet": "Keep your gods, keep your language, keep the receipts.", "dates": "550 to 330 BC", "color": "#8c5a2b", "capital": "Four of them, by season", "peak": "500 BC, from the Indus to the Aegean", "lasted": "220 years, and the post", "resource": "Roads", "patron": "Ahura Mazda", "century": "The sixth BC, and most of the fifth", "center": [50, 33], "zoom": 1.1, "num": "XXVIII", "card": "art/cards/persia.jpg", "cities": [["Persepolis", 52.9, 29.9], ["Susa", 48.25, 32.2], ["Babylon", 44.4, 32.5], ["Sardis", 28.0, 38.5], ["Ecbatana", 48.5, 34.8], ["Memphis", 31.2, 29.8], ["Bactra", 66.9, 36.75]], "stats": [["Ambition", 88, "The first empire on three continents."], ["Patience", 80, "A road 2,700 km long."], ["Chaos", 35, "A governor for every province, a spy for every governor."], ["Drama", 70, "Ten thousand Immortals, never one fewer."]], "situation": ["It's 500 BC, and you rule from the Indus to the Aegean, the largest empire the world has ever seen. Your king, Darius, is building a new palace at Persepolis, where nations from all over the world bring him presents, and the walls show them doing it. A canal you dug is about to join the Nile to the Red Sea. Next year a few Greek cities on your western coast will rebel, and a small city called Athens will send ships to help them.", "Egypt, Babylon and Lydia are the people you've already brought on board, who mostly like the arrangement and occasionally test it. The Phoenician fleets are the freelancers who'll work for anyone and currently work for you. The Scythians are the wild friends at the edges you can never quite manage. The Greeks are the small, argumentative neighbours who hate each other more than they hate you. Athens is the one who asked to join and then pretended it hadn't, and Sparta is the one who sends you rude messages and doesn't care what you think."], "next": "History's next move: you sent an army. Athens beat it at Marathon in 490 BC. Your son Xerxes sent a much bigger one in 480, whipped the Hellespont for breaking his bridge, burned Athens, and lost at sea at Salamis. The Greeks built their whole identity out of beating you, and a century and a half later a young Macedonian came the other way and burned Persepolis after a party.", "nowLine": "Someone small is about to say no to you. Shrug, and go back to your garden.", "allies": [["abbasid", "They built Baghdad in your old neighbourhood and hired your accountants."], ["inca", "Another empire run on roads and runners."]], "rivals": [["athens", "Marathon. They still run it every year, to annoy you."], ["macedon", "He burned your palace after a party."]]},
    {"id": "chinanow", "flagRatio": "3 / 2", "t": "E", "m": "X", "state": "cross", "name": "China", "full": "The People's Republic of China", "moment": "China nowadays", "mapKey": "chinanow", "flagKey": "chinanow", "epithet": "The factory of the world wants to be the showroom.", "dates": "1949 to the present", "color": "#c8102e", "capital": "Beijing", "peak": "Now, according to the plan", "lasted": "77 years so far, and five thousand of backstory", "resource": "Rare earths", "patron": "The Party", "century": "The twenty-first, if the plan holds", "center": [105, 34], "zoom": 1.2, "num": "XXIX", "card": "art/cards/chinanow.jpg", "cities": [["Beijing", 116.4, 39.9], ["Shanghai", 121.5, 31.2], ["Shenzhen", 114.1, 22.5], ["Chongqing", 106.5, 29.6], ["Ürümqi", 87.6, 43.8], ["Lhasa", 91.1, 29.65]], "stats": [["Ambition", 90, "A belt, a road, and the far side of the moon."], ["Patience", 95, "Thinks in centuries, plans in fives."], ["Chaos", 30, "Nothing happens that wasn't in the plan."], ["Drama", 55, "An opening ceremony with 2,008 drummers."]], "situation": ["It's 2026, and your fifteenth five-year plan has just begun. You make most of the world's solar panels, most of its batteries and more electric cars than anyone else. At last year's New Year gala, a row of robots did a folk dance with handkerchiefs. You have your own space station and you've brought back rocks from the far side of the moon. Your population has fallen for the fourth year running, and many of your young people have decided to lie flat.", "America, with its tariffs and its chip bans, is your biggest client and your worst argument: the colleague you can't work without, who changes the terms every Friday afternoon. Russia, your partner \"with no limits\", is the friend who turns up with problems and sells you cheap petrol. Europe is the in-laws: they love your presents and then complain about how you made them, with tariffs. Your neighbours around the South China Sea are the people next door watching your new extension with alarm. India is the other big sibling, the one who has never trusted you. Taiwan is the subject you can't bring up at dinner. And half the Global South has borrowed money from you, which is lovely until you need it back."], "next": "History's next move: not written yet. This is the one card in the deck where nobody knows how it ends, including you. The historians will look back at the 2020s either as the moment you overtook everyone or as the moment you peaked. Both camps are very confident and one of them is wrong.", "nowLine": "The fast years are over. Decide whether to open the door or lock it, and don't pour concrete on the question.", "allies": [["ussr", "Your old teacher. You kept the plan and opened the shops."], ["qing", "Your great-great-grandparents. You've redone the kitchen."]], "rivals": [["usanow", "Your best customer and your worst argument, usually on the same day."], ["british", "They sold you opium and took Hong Kong. You took it back in 1997 and you remember the date."]], "nowYear": "2026"},
    {"id": "aztec", "flagRatio": "146 / 361", "hang": true, "t": "E", "m": "M", "state": "cross", "name": "The Aztecs", "full": "The Aztec Triple Alliance of Tenochtitlan, Texcoco and Tlacopan", "moment": "The Aztecs in 1519", "mapKey": "aztec", "flagKey": "aztec", "epithet": "Floating gardens, endless wars, and a visitor at the causeway.", "dates": "1428 to 1521", "color": "#2e7d6b", "capital": "Tenochtitlan", "peak": "1519, the biggest city in the Americas", "lasted": "93 years, and it's still on the Mexican flag", "resource": "Cacao", "patron": "Huitzilopochtli, the hummingbird of the south", "century": "The fifteenth, on a lake", "center": [-98.5, 19.3], "zoom": 3.2, "num": "XXX", "card": "art/cards/aztec.jpg", "cities": [["Tenochtitlan", -99.13, 19.43], ["Texcoco", -98.88, 19.51], ["Tlaxcala", -98.24, 19.31], ["Cempoala", -96.41, 19.44], ["Veracruz", -96.13, 19.2], ["Tzintzuntzan", -101.58, 19.63]], "stats": [["Ambition", 80, "From a swampy island to the biggest city in the Americas."], ["Patience", 55, "Scheduled its wars."], ["Chaos", 70, "Every neighbour pays tribute and hates you for it."], ["Drama", 90, "Even the calendar had opinions."]], "situation": ["It's the eighth of November 1519, and you are standing on the great causeway into Tenochtitlan, the city on the lake, to meet a stranger. He arrived on your coast in the spring with a few hundred men, sixteen horses, cannon, and a translator who speaks your language better than he does. You've sent him gold to go away. He came anyway. Now Moctezuma steps down from his litter, greets him with flowers, and gives him a palace to stay in.", "Tlaxcala is the rival you never beat, who has just made friends with the newcomer. The Totonacs are the people you took for granted, and they were the first to switch sides. The Tarascans are the old competitor who once beat you and won't help now. Texcoco, your oldest ally, is busy with its own family fight. And Cortés is the new hire, the new partner or the new neighbour who has worked out who resents you in about three months."], "next": "History's next move: within months the stranger took Moctezuma hostage in his own palace. Moctezuma died the next summer. The city rose up and drove the Spanish out on a night they called the Sad Night, but smallpox had already arrived, and it killed far more than any battle. With tens of thousands of Tlaxcalans and other former subjects at his side, Cortés came back and besieged the city for nearly three months. Tenochtitlan fell on 13 August 1521.", "nowLine": "A newcomer has an offer for the people you've been taking from. Make peace with them first.", "allies": [["inca", "The other one. You never met, and you went the same way, twelve years apart."], ["egypt", "Pyramids, priests and a sacred calendar. You'd have got on."]], "rivals": [["spain", "They came for gold and stayed three hundred years."], ["hre", "Their emperor, Charles V, was elected the same year Cortés landed. Your gold paid his debts."]]},
    {"id": "dutch", "flagRatio": "3 / 2", "t": "A", "m": "C", "state": "cross", "name": "The Dutch Republic", "full": "The Dutch Republic, the Republic of the Seven United Provinces", "moment": "The Dutch in 1637", "mapKey": "dutch", "flagKey": "dutch", "epithet": "Invented the stock market, then the crash.", "dates": "1588 to 1795", "color": "#e07a1f", "capital": "Amsterdam, with the government in The Hague", "peak": "1637, a flower for the price of a house", "lasted": "207 years, and the stock market", "resource": "Credit", "patron": "The shareholders", "century": "The seventeenth, which it calls Golden", "center": [30, 15], "zoom": 0.75, "num": "XXXI", "card": "art/cards/dutch.jpg", "cities": [["Amsterdam", 4.9, 52.4], ["Batavia", 106.8, -6.2], ["Recife", -34.9, -8.05], ["New Amsterdam", -74.0, 40.7], ["Zeelandia", 120.16, 23.0]], "stats": [["Ambition", 82, "A company with its own army and its own coins."], ["Patience", 70, "Took land from the sea, one dyke at a time."], ["Chaos", 75, "One bulb for the price of a canal house."], ["Drama", 40, "Painted the whole thing in browns."]], "situation": ["It's the first week of February 1637, in a tavern in Haarlem. A bulb of the Semper Augustus tulip has recently been sold for more than a canal house in Amsterdam. Today the auctioneer offers a lot, and for the first time, nobody bids. Within days, all over the country, the people who promised to buy bulbs in the spring are trying to find a way out. In June, a Frenchman in Leiden publishes a book that says \"I think, therefore I am.\"", "Spain is the old boss you walked out on seventy years ago and are still fighting in court, and you're winning by simply outlasting them. This autumn you even get your old office back, at Breda. France is the friend who takes your side because you hate the same person, which is a kind of loyalty. England is your cousin, your rival and your best customer, sometimes in the same afternoon. Portugal is the competitor having a bad decade, and you're quietly poaching its clients, including a large piece of Brazil. Germany is the neighbour whose house is on fire, the Thirty Years' War, and its best people and its money keep moving in with you."], "next": "History's next move: the courts more or less cancelled the tulip contracts, and life went on. Rembrandt painted <i>The Night Watch</i> in 1642. Spain finally recognised your independence in 1648. You became the only Europeans allowed to trade with Japan, for two hundred years. You lost New Amsterdam to the English in 1664, and they renamed it New York. In 1672, the year of disaster, you were invaded by almost everyone at once, and survived by opening the dykes.", "nowLine": "Everything you own has gone up, and so has everyone's. Sell the tulip and keep the company.", "allies": [["venice", "The original merchant republic. You took notes."], ["british", "Your rival at sea, until your William took their throne in 1688."]], "rivals": [["spain", "Eighty years of war, and you won by outlasting them."], ["portugal", "You took their spice islands one fort at a time."]]},
    {"id": "mali", "flagRatio": "3 / 2", "t": "A", "m": "X", "state": "cross", "name": "Mali", "full": "The Mali Empire", "moment": "Mali in 1324", "mapKey": "mali", "flagKey": "mali", "epithet": "Went to Mecca, and Cairo's gold price went with him.", "dates": "1235 to about 1600", "color": "#b8862b", "capital": "Niani, probably", "peak": "1324, on the road to Mecca", "lasted": "About 370 years, and a place on the Catalan Atlas", "resource": "Gold", "patron": "The griots", "century": "The fourteenth, in gold", "center": [-5, 15], "zoom": 1.8, "num": "XXXII", "card": "art/cards/mali.jpg", "cities": [["Niani", -8.4, 11.4], ["Timbuktu", -3.0, 16.77], ["Gao", 0.05, 16.27], ["Djenné", -4.55, 13.9], ["Walata", -7.03, 17.3], ["Taghaza", -4.9, 23.6]], "stats": [["Ambition", 70, "Gold, salt and the roads in between."], ["Patience", 75, "Libraries in Timbuktu before banks in London."], ["Chaos", 45, "Spent so freely he had to borrow on the way home."], ["Drama", 98, "Arrived in Cairo with a caravan of thousands."]], "situation": ["It's July 1324, and you're arriving in Cairo on the way to Mecca, with thousands of people and dozens of camels carrying gold. Your king, Mansa Musa, gives it away in the streets, to officials, to the poor, to anyone. Within weeks the price of gold in Cairo collapses, and a writer twelve years later says it still hasn't recovered. The sultan of Egypt invites you to bow to him. You refuse, politely, and then agree to bow to God instead.", "The sultan in Cairo is the most powerful person you know, who has just found out how rich you are and would like you to bow. The Saharan traders are the middlemen who run your logistics and take their cut. Gao is the junior you've just promoted, who'll want your job one day. Morocco is the acquaintance who has suddenly started sending invitations. And Europe is the whole crowd that has never heard of you and is about to start asking where the money came from."], "next": "History's next move: you brought the architect home. The Djinguereber mosque in Timbuktu, built of earth and wood after your return, is still standing, and Timbuktu became a city of scholars and manuscripts for centuries. In 1375 a Jewish mapmaker in Majorca drew your king on the Catalan Atlas, sitting on a throne holding a gold nugget, and Europe started looking for the way south. Your empire slowly gave way to Songhai, the city of Gao you'd taught to dream big.", "nowLine": "The whole world just found out you're rich. Spend it on something that lasts longer than the trip.", "allies": [["venice", "Your gold, their ledgers. Half the coins in Europe started as yours."], ["abbasid", "Their caliph was living in Cairo when you came through. You brought their books home and built a city of libraries."]], "rivals": [["portugal", "They sailed round your coast to skip your caravans."], ["egypt", "You walked into Cairo with more gold than the pharaohs had. They're still not over it."]]},
    {"id": "athens", "borderNote": "sketched from the coastlines for the Delian League in 431 BC.", "flagRatio": "1 / 1", "t": "A", "m": "M", "state": "cross", "name": "Athens", "full": "The Athenian Empire, which called itself the Delian League", "moment": "Athens in 431 BC", "mapKey": "athens", "flagKey": "athens", "epithet": "Philosophy in the morning, an empire by lunch, a war by dinner.", "dates": "478 to 404 BC", "color": "#2d4f8e", "capital": "Athens", "peak": "431 BC, the Parthenon just finished", "lasted": "74 years, and every democracy since", "resource": "Silver, from the mines at Laurion", "patron": "Athena", "century": "The fifth BC, the Golden one", "center": [25, 38.5], "zoom": 4, "num": "XXXIII", "card": "art/cards/athens.jpg", "cities": [["Athens", 23.73, 37.97], ["Sparta", 22.43, 37.07], ["Corinth", 22.93, 37.94], ["Delos", 25.27, 37.4], ["Miletus", 27.28, 37.53], ["Potidaea", 23.33, 40.19]], "stats": [["Ambition", 78, "Built the Parthenon with the allies' money."], ["Patience", 45, "Voted to destroy a city, then sent a faster ship to cancel."], ["Chaos", 80, "Exiled its own generals for being too popular."], ["Drama", 95, "Invented tragedy. Then lived one."]], "situation": ["It's the spring of 431 BC, and Sparta has just invaded. Pericles has told everyone in the countryside to move inside the city walls and watch the Spartans burn their farms, because the navy will win the war. The Parthenon is finished, gleaming, and paid for with the allies' money. This year Euripides puts on <i>Medea</i>, Socrates is in the market annoying people, and in the winter Pericles will give a funeral speech about how wonderful you are that people will still be quoting in 2,500 years.", "Sparta is the rival who works out every morning, doesn't read, and has finally decided you're too much. The allies in your league are the friends who chipped into a shared holiday fund that you've been spending on your own house. Corinth is the frenemy who's been stirring things up with Sparta behind your back. Persia is the ex you beat, now watching from a distance and ready to fund whoever's losing. And Pericles is your best friend, the calm, brilliant one with the plan, and his plan is about to meet a plague."], "next": "History's next move: the plague came the next year, in the crowded city, and killed perhaps a quarter of you, Pericles included. The war lasted twenty-seven years. You voted to wipe out Mytilene and changed your mind overnight, wiped out Melos for real, and sent a huge expedition to Sicily that never came back. You lost in 404 BC. Five years later your democracy put Socrates on trial and sentenced him to death.", "nowLine": "You're about to start a fight you think you can win from the sofa. Pay your friends back first.", "allies": [["usa", "Democracy, a navy and allies who pay for it. Sound familiar?"], ["venice", "Another sea republic that ran an empire and called it a league."]], "rivals": [["persia", "They burned your Acropolis. You built a better one with the allies' money."], ["macedon", "Philip ended your independence. His son was taught by Aristotle, your star pupil's star pupil."]]},
    {"id": "usanow", "flagRatio": "19 / 10", "t": "W", "m": "C", "state": "cross", "name": "The United States", "full": "The United States of America, at 250", "moment": "America nowadays", "mapKey": "usanow", "flagKey": "usa", "epithet": "Still the biggest house on the street. Now arguing about the fence.", "dates": "1776 to the present", "color": "#b22234", "capital": "Washington, in theory", "peak": "Depends who you ask", "lasted": "250 years this July", "resource": "Outrage", "patron": "The algorithm", "century": "The twenty-first, under protest", "center": [-98, 39], "zoom": 0.95, "num": "XXXIV", "card": "art/cards/usanow.jpg", "cities": [["Washington", -77.0, 38.9], ["New York", -74.0, 40.7], ["Los Angeles", -118.2, 34.1], ["Houston", -95.4, 29.8], ["Anchorage", -149.9, 61.2], ["Honolulu", -157.9, 21.3]], "stats": [["Ambition", 90, "Wants Greenland. Asked nicely, then less nicely."], ["Patience", 15, "Tariffs announced, paused and raised before lunch."], ["Chaos", 92, "Two halves, no shared facts."], ["Drama", 99, "Every day is the season finale."]], "situation": ["It's 2026, and on the Fourth of July you turn 250. You're co-hosting the World Cup with Canada and Mexico, the two neighbours you've spent the past year putting tariffs on. Your president is serving a second, non-consecutive term, which has happened only once before. Last autumn your government shut down for six weeks, the longest ever. In November everyone votes again, and both halves are sure that this time the country's survival depends on it.", "Europe is the group of old friends you've started charging for dinner, who are now reading the small print. Canada and Mexico are the neighbours whose rent you've just raised, and you're throwing a party with them this summer. China is your best customer and your worst argument. Russia is the ex everyone thinks you're too soft on, or too hard on, depending on which half you ask. Greenland is the house next door you keep offering to buy, which isn't for sale. And Britain is the friend who still texts \"are we OK?\" after every headline."], "next": "History's next move: not written yet, and you'll have opinions about it in November. Historians will look back at the 2020s either as the moment you lost your grip or as the moment you reinvented yourself, again. You've done it before, after the Civil War, after the Depression, after Vietnam, and each time somebody said it was over.", "nowLine": "You're turning 250 and not speaking to half the family. Have one dinner with the other half, and leave the phone in the car.", "allies": [["british", "The old friend who texts \"are we still OK?\" after every headline."], ["usa", "Your younger self. You'd have a lot to say to each other, mostly at volume."]], "rivals": [["chinanow", "Your best customer and your worst argument, usually on the same day."], ["eunow", "Your oldest friends, now reading the small print of the alliance."]], "nowYear": "2026"},
    {"id": "dacia", "flagRatio": "39 / 10", "t": "W", "m": "X", "state": "cross", "name": "Dacia", "full": "The Kingdom of Dacia, under Decebalus", "moment": "Dacia in 106", "mapKey": "dacia", "flagKey": "dacia", "epithet": "Gold in the mountains, a wolf on the banner, Rome at the door.", "dates": "82 BC to AD 106", "color": "#7a5a2a", "capital": "Sarmizegetusa, up a mountain", "peak": "89, when Rome paid it to stay home", "lasted": "187 years, and an argument in every Romanian school about who your ancestors were", "resource": "Gold, in the Apuseni mountains", "patron": "Zalmoxis", "century": "The first, uphill", "center": [24, 45.5], "zoom": 3, "num": "XXXV", "card": "art/cards/dacia.jpg", "cities": [["Sarmizegetusa", 23.31, 45.62], ["Drobeta", 22.66, 44.63], ["Apulum", 23.57, 46.07], ["Porolissum", 23.18, 47.18], ["Tomis", 28.65, 44.18]], "stats": [["Ambition", 60, "Made Rome pay you to stay home."], ["Patience", 85, "Held the Carpathians through two wars."], ["Chaos", 60, "Took Rome's money, then took offence."], ["Drama", 88, "A wolf-headed banner that howled in the wind."]], "situation": ["It's the summer of 106, in the mountains of Transylvania. Trajan's legions have crossed the Danube on the longest bridge in the world, built for the purpose, and your capital, Sarmizegetusa, is surrounded. Your king, Decebalus, has buried the royal treasure under a river he diverted and then put back. One of his nobles knows where. Decebalus rides off into the forest, and he won't be taken alive.", "Rome is the huge company that once paid you to go away and has now decided to buy you out, whatever you say. Trajan is its new CEO, who takes everything personally and builds bridges, literally, to get to you. Your noble Bicilis is the friend who knows where you've hidden everything and is about to tell. The Sarmatian horsemen and the free Dacians in the north are the friends who'll help, but from a distance. And Apollodorus, the bridge-builder, is the consultant your rival hired, who is much better than yours."], "next": "History's next move: Decebalus took his own life before the Roman cavalry reached him, and his head was carried to Rome. Trajan brought home so much gold that he paid for games lasting 123 days and built a new forum, with a column covered in your story. Rome held Dacia for about 165 years, then left. After that everyone came and went: Goths, Huns, Slavs, Hungarians, Ottomans. The language stayed.", "nowLine": "You can't win this one. Decide what you want to survive it, and protect that.", "allies": [["eunow", "Your descendants joined in 2007 and got full Schengen in 2025. It took a while."], ["carthage", "Another one Rome couldn't leave alone. Rome won, and wrote it all down."]], "rivals": [["rome", "They built a column about you. It's thirty metres tall, and you're on every level."], ["macedon", "Alexander crossed the Danube to frighten you, burned a town and left."]]},
    {"id": "eunow", "flagRatio": "3 / 2", "t": "W", "m": "M", "state": "cross", "name": "The European Union", "full": "The European Union, all twenty-seven of it", "moment": "The EU nowadays", "mapKey": "eunow", "flagKey": "eunow", "epithet": "Never again, in twenty-four official languages.", "dates": "1951 to the present", "color": "#003399", "capital": "Brussels, and Strasbourg once a month", "peak": "Under discussion", "lasted": "75 years, and several hundred summits", "resource": "Regulation", "patron": "The Commission", "century": "The twenty-first, pending approval", "center": [15, 52], "zoom": 1.5, "num": "XXXVI", "card": "art/cards/eunow.jpg", "cities": [["Brussels", 4.35, 50.85], ["Strasbourg", 7.75, 48.58], ["Frankfurt", 8.68, 50.11], ["Maastricht", 5.69, 50.85], ["Rome", 12.5, 41.9], ["Bucharest", 26.1, 44.43]], "stats": [["Ambition", 55, "A market of 450 million and a defence plan in draft."], ["Patience", 95, "Negotiates until 4 a.m., every time."], ["Chaos", 40, "Once regulated the curve of a cucumber."], ["Drama", 35, "Moves its parliament to Strasbourg once a month."]], "situation": ["It's 2026, and there are twenty-seven of you. Bulgaria has just joined the euro, the twenty-first country to do so. You've promised to spend hundreds of billions on defence, because your oldest ally has started sending invoices. Ukraine and Moldova are in the waiting room. Every bottle in your shops has its cap tethered on, every phone charges from the same cable, and every website asks about cookies. One member is vetoing something again, and the Commission is writing a strategy about it.", "America is your oldest friend, who has started sending you invoices and asking why you never pay for dinner. Russia is the neighbour you used to buy gas from and who is now the reason you check the locks. China is the shop that sells you everything cheaper and doesn't care about your rules. Britain is the ex who left the group chat in 2020 and still reads it. Ukraine and Moldova are the friends who've asked to move in. And inside the house, the frugal ones and the Mediterranean ones are arguing about who pays for the heating, while one member vetoes the thermostat."], "next": "History's next move: not written yet. You've survived every crisis so far with the same method: panic, a summit at 4 a.m., a compromise nobody likes, and a slightly bigger union afterwards. One of your founders, Jean Monnet, said that Europe would be forged in crises. You've had plenty of practice.", "nowLine": "Your oldest friend is sending invoices and the world wants answers by Friday. Decide one thing without waiting for unanimity.", "allies": [["hre", "Your great-grandparent: another club of princes where nothing gets decided."], ["austria", "The first summit with a dance floor. You took notes."]], "rivals": [["usanow", "Your oldest friend, now sending invoices."], ["ussr", "Half your eastern members used to be in its bloc. They joined you to get away."]], "nowYear": "2026"},
    {"id": "france1958", "borderNote": "from today's Natural Earth boundaries of France, Algeria and the French Community territories.", "flagRatio": "3 / 2", "t": "W", "m": "M", "state": "cross", "lean": "C", "name": "France", "full": "The Fifth Republic", "moment": "France in 1958", "mapKey": "france1958", "flagKey": "france1958", "epithet": "Lost the empire. Kept the posture.", "dates": "1958 to today", "color": "#2f4fa0", "capital": "Paris", "peak": "1958 to 1962: the new constitution, the new franc, the bomb, and an exit from Algeria", "lasted": "Still running. It is the system France is governed by today.", "resource": "Posture", "patron": "De Gaulle", "century": "The twentieth, second half", "center": [2.5, 42], "zoom": 2.4, "num": "XXXVII", "card": "art/cards/france1958.jpg", "cities": [["Paris", 2.35, 48.86], ["Algiers", 3.06, 36.75], ["Marseille", 5.37, 43.3], ["Strasbourg", 7.75, 48.58], ["Colombey", 4.88, 48.22]], "stats": [["Ambition", 95, "A seat at every top table, including the one with the bomb."], ["Patience", 40, "Twelve years of the Fourth Republic was plenty."], ["Chaos", 60, "A rebellion in May, a new constitution by October."], ["Drama", 98, "“Je vous ai compris.” Everyone thought he meant them."]], "situation": ["1958. The army in Algiers rebels and the Fourth Republic collapses. De Gaulle returns, writes a new constitution, and France votes for it by 79% in September. The Fifth Republic begins on 4 October.", "The empire is going, Algeria is at war and France has just been humiliated at Suez. The new republic answers with posture: a strong president, an independent bomb, and its own line inside the Western alliance."], "next": "History's next move: 1960, the new franc and France's first atomic test; 1960, most of French Africa independent; 1962, Algeria independent after the Évian Accords; 1966, France leaves NATO's integrated command; 1968, the students take to the streets.", "nowLine": "You have just written yourself a new constitution. Now you have to live in it.", "compat": {"allies": [["norse", "Another one who would rather leave and start again than stay and argue. You recognise the coat and the nerve, and neither of you looks back."], ["dutch", "They also had a spectacular bad year, settled it quietly and carried on as if nothing had happened. You admire their books, and they admire your nerve."]], "rivals": [["rome", "They want to keep every province, and you have just let half of yours go with a speech. They think you gave up. You think they will learn."], ["ottoman", "They hold on for a hundred and fifty years. You rewrote yourself in four months. Each of you finds the other exhausting to watch."]]}}
  ];

  return { SITUATION: SITUATION, NOW: NOW, ADD: ADD, NEW: NEW };
})();
