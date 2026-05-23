/* ============================================================
   LEGENDARY READS — MAIN SCRIPT
   Fixes: half-star gradient ID collision, nav aria-expanded,
          tab hidden attr, navbar scroll, scroll-reveal,
          updated star colors for light theme.
   ============================================================ */

/* ===================== DATA ===================== */
const books = [
  {
    id: 'a-game-of-thrones',
    title: 'A Game of Thrones',
    author: 'George R.R. Martin',
    authorBio: 'George R.R. Martin is an American novelist and short story writer in the fantasy, horror, and science fiction genres. He is best known for A Song of Ice and Fire, which was adapted into the HBO series Game of Thrones.',
    genre: ['Fantasy', 'Epic Fantasy', 'Political Intrigue'],
    rating: 4.8,
    reviewCount: 12543,
    description: 'The first volume in the groundbreaking series that redefined fantasy. Noble houses clash over the Iron Throne as an ancient evil awakens in the frozen north.',
    synopsis: `In a land where summers can last decades and winters a lifetime, trouble is brewing. The cold is returning, and in the frozen wastes to the north of Winterfell, sinister forces are massing beyond the kingdom's protective Wall.

At the center of the conflict lie the Starks of Winterfell, a family as harsh and unyielding as the land they were born to. Forced to leave their home by an invitation from the king, Eddard Stark reluctantly assumes the role of Hand of the King. His honorable nature draws him into a web of political intrigue where betrayal lurks at every corner.

Meanwhile, across the Narrow Sea, the exiled Prince Viserys Targaryen forges a dangerous alliance to reclaim his father's throne, using his sister Daenerys as a bargaining chip. But Daenerys has gifts of her own that no one could have imagined.

As betrayal, war, and magic engulf the continent, the fate of the Seven Kingdoms hangs in the balance.`,
    impact: 'A Song of Ice and Fire revolutionized the fantasy genre by introducing gritty realism, moral ambiguity, and complex political intrigue. The HBO adaptation became a global cultural phenomenon, cementing fantasy as mainstream entertainment.',
    difficulty: 'Hard',
    difficultyLevel: 3,
    recommendedFor: ['Complex political narratives', 'Multi-POV storytelling', 'Moral ambiguity', 'Adult fantasy'],
    similarBookIds: ['the-eye-of-the-world', 'the-blade-itself', 'mistborn'],
    reviews: [
      { id: '1', author: 'Elena K.', rating: 5, text: 'A brutal, brilliant masterpiece. Martin kills his darlings and keeps you permanently on edge.', date: '2023-12-01' },
      { id: '2', author: 'Marcus T.', rating: 5, text: 'The political intrigue rivals anything in historical fiction. Simply unmatched worldbuilding.', date: '2023-10-15' },
      { id: '3', author: 'Sarah J.', rating: 4, text: 'Incredible but incredibly dense. Not a light read by any means.', date: '2023-08-22' },
    ],
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780553593716-L.jpg',
    amazonUrl: 'https://www.amazon.com/s?k=A+Game+of+Thrones+George+R.R.+Martin',
    aliexpressUrl: 'https://www.aliexpress.com/wholesale?SearchText=A+Game+of+Thrones+book',
    pdfUrl: null,
    year: 1996,
    pages: 835,
    isPopular: true,
  },
  {
    id: 'the-fellowship-of-the-ring',
    title: 'The Fellowship of the Ring',
    author: 'J.R.R. Tolkien',
    authorBio: 'John Ronald Reuel Tolkien was an English writer, poet, philologist, and academic. He is best known as the author of The Hobbit and The Lord of the Rings. He served as the Rawlinson and Bosworth Professor of Anglo-Saxon at Oxford.',
    genre: ['Fantasy', 'Epic Fantasy', 'Classics'],
    rating: 4.9,
    reviewCount: 28750,
    description: 'The epic journey begins. Frodo Baggins inherits a ring of immense power and must leave the Shire to prevent the Dark Lord Sauron from enslaving all of Middle-earth.',
    synopsis: `In ancient times the Rings of Power were crafted by the Elven-smiths, and Sauron, the Dark Lord, forged the One Ring, filling it with his own power so that he could rule all others. But the One Ring was taken from him, and though he sought it throughout Middle-earth, it remained lost to him.

After many ages it fell into the hands of Bilbo Baggins, a hobbit of the Shire. In his eleventy-first year, Bilbo disappeared from his own birthday party, bequeathing to his young cousin Frodo both his home and the Ring.

Frodo soon learns that the Ring is the One Ring, the instrument of Sauron's power and the object of his search. To prevent Sauron from reclaiming it and enslaving Middle-earth, Frodo must leave the Shire and journey to the fires of Mount Doom, where the Ring was forged and the only place it can be destroyed.

Accompanied by a fellowship of hobbits, men, an elf, a dwarf, and a wizard, Frodo sets out on a perilous quest that will test the limits of courage and friendship.`,
    impact: "The Lord of the Rings is the foundational text of modern fantasy, establishing the genre as we know it today. Tolkien's deep worldbuilding, constructed languages, and mythological scope influenced virtually every fantasy author who followed. The Peter Jackson film trilogy won 17 Academy Awards and brought epic fantasy to unprecedented global audiences.",
    difficulty: 'Medium',
    difficultyLevel: 2,
    recommendedFor: ['Epic quests', 'Rich worldbuilding', 'Mythology lovers', 'Classic literature'],
    similarBookIds: ['the-eye-of-the-world', 'mistborn', 'a-game-of-thrones'],
    reviews: [
      { id: '1', author: 'David R.', rating: 5, text: 'The father of all fantasy. Reading this is a rite of passage.', date: '2023-11-20' },
      { id: '2', author: 'Lisa M.', rating: 5, text: "Tolkien's prose is like ancient poetry. Every sentence is crafted with care.", date: '2023-09-05' },
    ],
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780547928210-L.jpg',
    amazonUrl: 'https://www.amazon.com/s?k=The+Fellowship+of+the+Ring+Tolkien',
    aliexpressUrl: 'https://www.aliexpress.com/wholesale?SearchText=Lord+of+the+Rings+book',
    pdfUrl: null,
    year: 1954,
    pages: 423,
    isPopular: true,
  },
  {
    id: 'dune',
    title: 'Dune',
    author: 'Frank Herbert',
    authorBio: 'Frank Herbert was an American science fiction author best known for the 1965 novel Dune and its five sequels. Before becoming a novelist, he worked as a journalist and photographer.',
    genre: ['Sci-Fi', 'Space Opera', 'Political'],
    rating: 4.7,
    reviewCount: 19800,
    description: 'Set on the desert planet Arrakis, Dune is the story of Paul Atreides, a brilliant young man born into a destiny beyond his understanding who must travel to the most dangerous planet in the universe.',
    synopsis: `The Duke of House Atreides has been ordered by the Padishah Emperor to take control of Arrakis, the only source of the spice melange—the most valuable substance in the universe. It extends life, expands consciousness, and makes interstellar travel possible.

But House Atreides is walking into a trap set by their sworn enemies, House Harkonnen, with the secret backing of the Emperor himself. When Duke Leto is betrayed and killed, his son Paul and concubine Jessica flee into the deep desert, where they encounter the Fremen—the fierce native people who have learned to survive in the harsh conditions of Arrakis.

Paul, trained in advanced mental and physical disciplines, begins to fulfill an ancient prophecy. He becomes the leader the Fremen have been waiting for, and launches a war of liberation that will shake the foundations of the Imperium.

Dune is a stunning blend of adventure, mysticism, political intrigue, and ecology.`,
    impact: "Dune is the best-selling science fiction novel of all time. It pioneered the ecological science fiction subgenre and influenced countless works including Star Wars. The 2021 film adaptation by Denis Villeneuve introduced the novel to a new generation and won six Academy Awards.",
    difficulty: 'Hard',
    difficultyLevel: 3,
    recommendedFor: ['Political sci-fi', 'Complex worldbuilding', 'Ecological themes', 'Messiah narratives'],
    similarBookIds: ['foundation', '1984', 'mistborn'],
    reviews: [
      { id: '1', author: 'James P.', rating: 5, text: 'The depth of worldbuilding is staggering. Every reread reveals new layers.', date: '2023-10-30' },
      { id: '2', author: 'Nadia S.', rating: 4, text: 'Demanding but absolutely worth it. The ecology of Arrakis feels incredibly real.', date: '2023-07-14' },
    ],
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780441172719-L.jpg',
    amazonUrl: 'https://www.amazon.com/s?k=Dune+Frank+Herbert',
    aliexpressUrl: 'https://www.aliexpress.com/wholesale?SearchText=Dune+book+Frank+Herbert',
    pdfUrl: null,
    year: 1965,
    pages: 688,
    isPopular: true,
  },
  {
    id: 'harry-potter-1',
    title: "Harry Potter and the Sorcerer's Stone",
    author: 'J.K. Rowling',
    authorBio: 'J.K. Rowling is a British author best known as the creator of the Harry Potter fantasy series. The books have gained worldwide attention, won multiple awards, and sold more than 500 million copies.',
    genre: ['Fantasy', 'Young Adult', 'Magic'],
    rating: 4.9,
    reviewCount: 45200,
    description: "Harry Potter has never played sports while flying on a broomstick. He's never worn a cloak of invisibility, befriended a giant, or helped hatch a dragon. All that changes when he receives a mysterious letter inviting him to attend Hogwarts School of Witchcraft and Wizardry.",
    synopsis: `Harry Potter has never been the star of a Quidditch team, scoring points while riding a broom far above the ground. He knows no spells, has never helped to hatch a dragon, and has never worn a cloak of invisibility.

All he knows is a miserable life with the Dursleys, his horrible aunt and uncle, and their abominable son, Dudley. Harry's room is a tiny closet at the foot of the stairs, and he hasn't had a birthday party in eleven years.

But all that is about to change when a mysterious letter arrives by owl messenger: a letter with an invitation to an incredible place called Hogwarts School of Witchcraft and Wizardry. There he finds not only friends, aerial sports, and magic around every corner, but a great destiny that's been waiting for him.

If Harry can survive the encounter with the Dark Lord Voldemort, who killed his parents but mysteriously couldn't kill him.`,
    impact: "The Harry Potter series is the best-selling book series in history, translated into over 80 languages. It defined a generation of readers, created a global fandom, and established the young adult fantasy market as a dominant commercial force. The franchise expanded into films, theme parks, and a lasting cultural legacy.",
    difficulty: 'Easy',
    difficultyLevel: 1,
    recommendedFor: ['Young readers', 'Magic school settings', 'Coming-of-age stories', 'Accessible fantasy'],
    similarBookIds: ['mistborn', 'the-fellowship-of-the-ring'],
    reviews: [
      { id: '1', author: 'Emily W.', rating: 5, text: 'The book that made me fall in love with reading. Pure magic.', date: '2023-12-10' },
      { id: '2', author: 'Tom H.', rating: 5, text: 'A perfect introduction to fantasy. Timeless and enchanting.', date: '2023-11-01' },
    ],
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780590353427-L.jpg',
    amazonUrl: "https://www.amazon.com/s?k=Harry+Potter+Sorcerer%27s+Stone",
    aliexpressUrl: 'https://www.aliexpress.com/wholesale?SearchText=Harry+Potter+book',
    pdfUrl: null,
    year: 1997,
    pages: 309,
    isPopular: true,
  },
  {
    id: 'foundation',
    title: 'Foundation',
    author: 'Isaac Asimov',
    authorBio: 'Isaac Asimov was an American writer and professor of biochemistry at Boston University. He was known for his works of science fiction and popular science. Asimov was a prolific writer who wrote or edited more than 500 books.',
    genre: ['Sci-Fi', 'Classics', 'Space Opera'],
    rating: 4.6,
    reviewCount: 15400,
    description: "For twelve thousand years the Galactic Empire has ruled supreme. Now it is dying. Hari Seldon, creator of the revolutionary science of psychohistory, has predicted the Empire's fall and established the Foundation to preserve knowledge and shorten the coming dark age.",
    synopsis: `For nearly twelve thousand years, the Galactic Empire has ruled supreme. Throughout the galaxy, thirty million settled planets, knit together by hyperspatial travel, communicate, trade, and govern under the direction of the centralized power of Trantor.

But only Hari Seldon, creator of the revolutionary science of psychohistory, can see into the future—to a dark age of ignorance, barbarism, and warfare that will last thirty thousand years. To preserve knowledge and save mankind, Seldon gathers the best minds in the Empire and brings them to a bleak planet at the edge of the Galaxy to serve as a beacon of hope for future generations.

He calls his sanctuary the Foundation. But soon the fledgling Foundation finds itself at the mercy of corrupt warlords rising in the wake of the receding Empire. Mankind's last best hope is faced with an agonizing choice: submit to the barbarians and be overrun—or fight them and be destroyed.`,
    impact: "Foundation is one of the most influential science fiction series ever written. It introduced the concept of psychohistory and inspired generations of scientists, economists, and writers. The recent Apple TV+ adaptation brought Asimov's vision to a new generation of viewers.",
    difficulty: 'Medium',
    difficultyLevel: 2,
    recommendedFor: ['Hard sci-fi', 'Political science fiction', 'Epic scope', 'Classic literature'],
    similarBookIds: ['dune', '1984'],
    reviews: [
      { id: '1', author: 'Robert C.', rating: 5, text: "Asimov's vision of a falling empire feels eerily prescient. A masterpiece of ideas.", date: '2023-09-18' },
      { id: '2', author: 'Anna L.', rating: 4, text: 'Brilliant concepts, though the character work is thin. Asimov writes ideas, not people.', date: '2023-06-30' },
    ],
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780553803717-L.jpg',
    amazonUrl: 'https://www.amazon.com/s?k=Foundation+Isaac+Asimov',
    aliexpressUrl: 'https://www.aliexpress.com/wholesale?SearchText=Foundation+Asimov+book',
    pdfUrl: null,
    year: 1951,
    pages: 244,
    isPopular: false,
  },
  {
    id: 'the-eye-of-the-world',
    title: 'The Eye of the World',
    author: 'Robert Jordan',
    authorBio: 'Robert Jordan was the pen name of James Oliver Rigney Jr., an American author of epic fantasy. He is best known for The Wheel of Time series, which comprises 14 volumes and a prequel novel.',
    genre: ['Fantasy', 'Epic Fantasy'],
    rating: 4.5,
    reviewCount: 11200,
    description: "The Wheel of Time turns and Ages come and pass. When a vicious band of half-men, half-beasts invade the Two Rivers seeking their master's enemy, five young people flee their home into a world perilous beyond belief.",
    synopsis: `The Wheel of Time turns and Ages come and go, leaving memories that become legend. Legend fades to myth, and even myth is long forgotten when the Age that gave it birth returns again.

In the Third Age, an Age of Prophecy, the World and Time themselves hang in the balance. What was, what will be, and what is, may yet fall under the Shadow.

When Moiraine Damodred, an Aes Sedai of the Blue Ajah, arrives in the village of Emond's Field in the Two Rivers, she brings warnings of a terrible doom. Trollocs—savage, bestial creatures—have invaded the region hunting for a specific target: one of three young farmers.

Rand al'Thor, Mat Cauthon, and Perrin Aybara are forced to flee their home with Moiraine and her Warder Lan, accompanied by the village Wisdom Nynaeve and Rand's love Egwene. Their journey will take them across vast continents, through ancient cities, and into the very heart of a battle between Light and Shadow that has been waged since the Breaking of the World.`,
    impact: 'The Wheel of Time is one of the longest and most ambitious fantasy series ever written, often mentioned alongside The Lord of the Rings. It defined the "chosen one" epic fantasy template for the 1990s and 2000s. The Amazon Prime adaptation introduced the series to millions of new fans.',
    difficulty: 'Medium',
    difficultyLevel: 2,
    recommendedFor: ['Epic scope', 'Magic systems', 'Chosen one narratives', 'Long series commitment'],
    similarBookIds: ['a-game-of-thrones', 'the-fellowship-of-the-ring', 'mistborn'],
    reviews: [
      { id: '1', author: 'Chris B.', rating: 5, text: "The start of the greatest fantasy epic ever written. Jordan's world is bottomless.", date: '2023-08-12' },
      { id: '2', author: 'Laura F.', rating: 4, text: "A bit slow to start, but once it gets moving, you're hooked for life.", date: '2023-05-20' },
    ],
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780812511819-L.jpg',
    amazonUrl: 'https://www.amazon.com/s?k=The+Eye+of+the+World+Robert+Jordan',
    aliexpressUrl: 'https://www.aliexpress.com/wholesale?SearchText=Wheel+of+Time+Eye+of+the+World',
    pdfUrl: null,
    year: 1990,
    pages: 784,
    isPopular: true,
  },
  {
    id: 'mistborn',
    title: 'Mistborn: The Final Empire',
    author: 'Brandon Sanderson',
    authorBio: "Brandon Sanderson is an American author of epic fantasy and science fiction. He is best known for the Cosmere universe, in which most of his adult fantasy books are set. He completed Robert Jordan's Wheel of Time series.",
    genre: ['Fantasy', 'Epic Fantasy', 'Magic'],
    rating: 4.7,
    reviewCount: 9800,
    description: "For a thousand years, the Lord Ruler has reigned with absolute power and ultimate terror. But a brilliant thief and a young street urchin discover a plot to overthrow the empire using the most powerful magic of all.",
    synopsis: `In a world where ash falls from the sky, and mist dominates the night, an evil cloaks the land and stifles all life. The future of the empire hangs on the edge of a knife as the Lord Ruler, an immortal tyrant who has ruled for a thousand years, maintains absolute control through fear and the elite nobility.

Kelsier, a brilliant thief and natural leader, has survived the Lord Ruler's most horrific prison and returned with new powers and a dream: to overthrow the Final Empire. He recruits a team of talented criminals and a young street urchin named Vin who has hidden powers of her own.

Vin was taught by her abusive brother that no one could be trusted. But Kelsier shows her another way. As Vin learns the art of Allomancy—ingesting metals to gain supernatural abilities—she begins to believe in something larger than herself.

The rebellion will fail without the city's elite, but the elite won't help without a sign from the ancient prophecies. Kelsier must become the hero the people need, even if he doesn't believe in heroes anymore.`,
    impact: "Mistborn established Brandon Sanderson as one of the leading voices in modern fantasy. His innovative 'hard magic' system of Allomancy set a new standard for logical, rule-based magic in fantasy. Sanderson's prolific output and engagement with fans have redefined author-reader relationships in the 21st century.",
    difficulty: 'Medium',
    difficultyLevel: 2,
    recommendedFor: ['Innovative magic systems', 'Heist narratives', 'Underdog stories', 'Modern fantasy'],
    similarBookIds: ['the-eye-of-the-world', 'harry-potter-1', 'a-game-of-thrones'],
    reviews: [
      { id: '1', author: 'Kevin M.', rating: 5, text: 'The magic system is the best in fantasy. Logical, thrilling, and endlessly creative.', date: '2023-11-05' },
      { id: '2', author: 'Rachel D.', rating: 5, text: 'A heist story wrapped in epic fantasy. Absolutely unputdownable.', date: '2023-07-08' },
    ],
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780765311788-L.jpg',
    amazonUrl: 'https://www.amazon.com/s?k=Mistborn+Brandon+Sanderson',
    aliexpressUrl: 'https://www.aliexpress.com/wholesale?SearchText=Mistborn+book',
    pdfUrl: null,
    year: 2006,
    pages: 541,
    isPopular: true,
  },
  {
    id: 'the-blade-itself',
    title: 'The Blade Itself',
    author: 'Joe Abercrombie',
    authorBio: 'Joe Abercrombie is a British fantasy writer and film editor. He is the author of The First Law trilogy and several standalone novels set in the same world. His work is known for its dark tone and gritty realism.',
    genre: ['Fantasy', 'Grimdark', 'Political'],
    rating: 4.6,
    reviewCount: 7600,
    description: "Logen Ninefingers, infamous barbarian, has finally run out of luck. Caught up in ancient feuds and grand schemes for power, he and a cast of unforgettable characters are about to change the world.",
    synopsis: `Logen Ninefingers, infamous barbarian, has finally run out of luck. Caught in one feud too many, he's on the verge of becoming a dead barbarian, leaving nothing behind but some bad songs, a few dead friends, and a lot of happy enemies.

Nobleman Captain Jezal dan Luthar is living a life of luxury, if not satisfaction, training for the fencing contest and drinking with his friends. He has grand ambitions, but no idea how to realize them.

Inquisitor Glokta, a crippled torturer with a sense of humor as sharp as his instruments, is doing what he does best: cutting answers out of people. But his latest assignment might be his most dangerous yet.

And Bayaz, the First of the Magi, is gathering a group of unlikely allies for a dangerous journey into the frozen wastes. Ancient secrets and modern politics collide in a world where the only certainty is that things will get worse before they get better.

The blade itself incites to deeds of violence.`,
    impact: "The First Law trilogy helped define the 'grimdark' fantasy subgenre alongside A Song of Ice and Fire. Abercrombie's cynical, character-driven approach and subversion of fantasy tropes influenced a generation of writers seeking mature, complex fantasy.",
    difficulty: 'Medium',
    difficultyLevel: 2,
    recommendedFor: ['Grimdark fantasy', 'Character-driven stories', 'Trope subversion', 'Dark humor'],
    similarBookIds: ['a-game-of-thrones', 'dune'],
    reviews: [
      { id: '1', author: 'Mark S.', rating: 5, text: 'Abercrombie writes characters that feel disturbingly real. Glokta is unforgettable.', date: '2023-10-02' },
      { id: '2', author: 'Jenny T.', rating: 4, text: 'Dark, funny, and brutally honest. Not your typical heroic fantasy.', date: '2023-06-15' },
    ],
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780575079793-L.jpg',
    amazonUrl: 'https://www.amazon.com/s?k=The+Blade+Itself+Joe+Abercrombie',
    aliexpressUrl: 'https://www.aliexpress.com/wholesale?SearchText=The+Blade+Itself+book',
    pdfUrl: null,
    year: 2006,
    pages: 515,
    isPopular: false,
  },
  {
    id: '1984',
    title: '1984',
    author: 'George Orwell',
    authorBio: 'Eric Arthur Blair, known by his pen name George Orwell, was an English novelist, essayist, journalist and critic. His work is characterized by lucid prose, social criticism, opposition to totalitarianism, and support of democratic socialism.',
    genre: ['Classics', 'Dystopian', 'Political', 'Sci-Fi'],
    rating: 4.8,
    reviewCount: 32100,
    description: "Among the seminal texts of the 20th century, Nineteen Eighty-Four is a rare work that grows more haunting as its futuristic purgatory becomes more real. Big Brother is watching you.",
    synopsis: `Winston Smith toes the Party line, rewriting history to satisfy the demands of the Ministry of Truth. With each lie he writes, Winston grows to hate the Party that seeks power for its own sake and persecutes those who dare commit thoughtcrimes.

But as he starts to think for himself, Winston can't escape the fact that Big Brother is always watching. The Party watches Winston through the telescreen in his apartment, through his work, and through his fearful fellow citizens.

A startling and haunting vision of the world, 1984 is so powerful that it is completely convincing from start to finish. No one can deny the power of its novel's message, nor the enduring truth of its warnings about totalitarianism, surveillance, and the destruction of truth.

Winston's desperate rebellion and forbidden love affair unfold in a world where hope is the most dangerous thing of all.`,
    impact: '1984 gave the modern world its vocabulary for totalitarianism: Big Brother, doublethink, thoughtcrime, and the Ministry of Truth. The novel has never been out of print and remains startlingly relevant in the age of mass surveillance and misinformation. It is widely considered the most influential political novel of the 20th century.',
    difficulty: 'Medium',
    difficultyLevel: 2,
    recommendedFor: ['Political fiction', 'Dystopian worlds', 'Social commentary', 'Classic literature'],
    similarBookIds: ['foundation', 'dune'],
    reviews: [
      { id: '1', author: 'Alex H.', rating: 5, text: 'More relevant today than when it was written. Essential reading for everyone.', date: '2023-12-20' },
      { id: '2', author: 'Maria G.', rating: 5, text: 'Chilling, prophetic, and impossible to forget. Orwell was a genius.', date: '2023-08-01' },
    ],
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg',
    amazonUrl: 'https://www.amazon.com/s?k=1984+George+Orwell',
    aliexpressUrl: 'https://www.aliexpress.com/wholesale?SearchText=1984+George+Orwell+book',
    pdfUrl: null,
    year: 1949,
    pages: 328,
    isPopular: true,
  },
  {
    id: 'the-count-of-monte-cristo',
    title: 'The Count of Monte Cristo',
    author: 'Alexandre Dumas',
    authorBio: 'Alexandre Dumas was a French writer. His works have been translated into nearly 100 languages and he is one of the most widely read French authors. Many of his historical novels of high adventure were originally published as serials.',
    genre: ['Classics', 'Adventure', 'Historical'],
    rating: 4.9,
    reviewCount: 18500,
    description: 'A tale of wrongful imprisonment, hidden treasure, and calculated revenge. Edmond Dantès is betrayed by his friends and sentenced to life in prison, but he escapes to reinvent himself as the wealthy Count of Monte Cristo.',
    synopsis: `On the day of his wedding to the beautiful Mercedes, young sailor Edmond Dantès is arrested on trumped-up charges of treason and sentenced to life imprisonment in the notorious Château d'If.

Abandoned by his friends and loved ones, Edmond nearly loses hope—until he meets a fellow prisoner, the Abbé Faria, who tells him of a secret treasure hidden on the Isle of Monte Cristo. After a daring escape, Edmond discovers the treasure and reinvents himself as the Count of Monte Cristo, a mysterious and immensely wealthy nobleman.

Returning to Parisian society, the Count carefully orchestrates the destruction of the three men who betrayed him: the jealous Fernand, the treacherous Danglars, and the corrupt Villefort. But as his revenge unfolds, Edmond begins to question whether vengeance will truly bring him peace, or whether it will consume him entirely.

A sweeping adventure of love, betrayal, intrigue, and redemption.`,
    impact: "The Count of Monte Cristo is the ultimate revenge story and one of the most popular novels ever written. It has inspired countless adaptations across film, television, and literature. The novel's themes of justice, mercy, and transformation resonate across cultures and centuries.",
    difficulty: 'Medium',
    difficultyLevel: 2,
    recommendedFor: ['Revenge stories', 'Historical adventure', 'Classic literature', 'Epic scope'],
    similarBookIds: ['1984', 'foundation'],
    reviews: [
      { id: '1', author: 'Sophie L.', rating: 5, text: 'The ultimate revenge fantasy. Dumas keeps you hooked for 1000+ pages.', date: '2023-11-12' },
      { id: '2', author: 'Daniel K.', rating: 5, text: 'A masterpiece of plotting. Every twist is perfectly earned.', date: '2023-04-18' },
    ],
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780140449266-L.jpg',
    amazonUrl: 'https://www.amazon.com/s?k=The+Count+of+Monte+Cristo+Dumas',
    aliexpressUrl: 'https://www.aliexpress.com/wholesale?SearchText=Count+of+Monte+Cristo+book',
    pdfUrl: null,
    year: 1844,
    pages: 1276,
    isPopular: true,
  },
];

/* ===================== HELPERS ===================== */

function getBookById(id) { return books.find(b => b.id === id) || null; }
function getSimilarBooks(ids) { return books.filter(b => ids.includes(b.id)); }

/**
 * Renders a star rating as accessible SVG icons.
 * FIX: uses a globally-defined SVG gradient (#halfStarGrad in HTML)
 *      instead of creating duplicate inline gradient IDs.
 *
 * @param {number} rating - e.g. 4.7
 * @param {number} size   - icon size in px
 * @returns {string} HTML string
 */
function renderStars(rating, size = 15) {
  const full    = Math.floor(rating);
  const hasHalf = (rating % 1) >= 0.5;

  // Light-theme colours
  const FULL_COLOR  = '#D97706'; // amber-600
  const EMPTY_COLOR = '#DFD8CE'; // warm grey (visible on white)

  const starPoly = 'points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"';

  let html = `<span class="stars" aria-hidden="true">`;
  for (let i = 0; i < 5; i++) {
    if (i < full) {
      // Full star
      html += `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><polygon fill="${FULL_COLOR}" ${starPoly}/></svg>`;
    } else if (i === full && hasHalf) {
      // Half star — references the gradient defined once in the HTML <defs>
      html += `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><polygon fill="url(#halfStarGrad)" ${starPoly}/></svg>`;
    } else {
      // Empty star
      html += `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><polygon fill="${EMPTY_COLOR}" ${starPoly}/></svg>`;
    }
  }
  html += `</span>`;
  return html;
}

/* ===================== SHARED UI ===================== */

/** Navbar scroll effect */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 12);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  // Mobile menu toggle (FIX: uses aria-expanded properly)
  const toggle   = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Footer year
  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
}

/** Scroll-triggered reveal animation */
function initReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } }),
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  targets.forEach(el => observer.observe(el));
}

/* ===================== HOMEPAGE ===================== */
function initHome() {
  const grid        = document.getElementById('bookGrid');
  const empty       = document.getElementById('emptyState');
  const searchInput = document.getElementById('searchInput');
  const sortSelect  = document.getElementById('sortSelect');
  const genreBtns   = document.querySelectorAll('.genre-btn');
  let currentGenre  = 'All';

  function filterAndRender() {
    let result = [...books];
    const q = searchInput.value.toLowerCase().trim();

    if (q) {
      result = result.filter(b =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.genre.some(g => g.toLowerCase().includes(q))
      );
    }

    if (currentGenre !== 'All') {
      result = result.filter(b =>
        b.genre.some(g => g.toLowerCase().includes(currentGenre.toLowerCase()))
      );
    }

    const sort = sortSelect.value;
    if (sort === 'popularity') result.sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0));
    else if (sort === 'rating')  result.sort((a, b) => b.rating - a.rating);
    else if (sort === 'newest')  result.sort((a, b) => b.year - a.year);
    else if (sort === 'title')   result.sort((a, b) => a.title.localeCompare(b.title));

    grid.innerHTML = '';

    if (result.length === 0) {
      grid.style.display = 'none';
      empty.style.display = 'block';
      return;
    }
    grid.style.display  = 'grid';
    empty.style.display = 'none';

    const fragment = document.createDocumentFragment();
    result.forEach((book, idx) => {
      const card = document.createElement('div');
      card.className = 'book-card';
      card.style.animationDelay = `${idx * 0.05}s`;
      card.innerHTML = `
        <a href="./book.html?id=${book.id}" class="card-media" aria-label="View ${book.title}">
          <img
            src="${book.coverImage}"
            alt="${book.title} cover"
            loading="lazy"
            onerror="this.style.opacity='0.25'"
          />
          <div class="card-overlay" aria-hidden="true"></div>
          ${book.isPopular ? '<span class="card-badge" aria-label="Popular">POPULAR</span>' : ''}
        </a>
        <div class="card-body">
          <div class="card-genres" aria-label="Genres">
            ${book.genre.slice(0, 2).map(g => `<span class="card-genre">${g}</span>`).join('')}
          </div>
          <h3 class="card-title">${book.title}</h3>
          <p class="card-author">${book.author}</p>
          <div class="card-rating" aria-label="Rating ${book.rating} out of 5">
            ${renderStars(book.rating)}
            <span>${book.rating.toFixed(1)}</span>
            <small>(${book.reviewCount.toLocaleString()} reviews)</small>
          </div>
          <p class="card-desc">${book.description}</p>
          <a href="./book.html?id=${book.id}" class="card-btn">Learn More</a>
        </div>
      `;
      fragment.appendChild(card);
    });
    grid.appendChild(fragment);
  }

  // Event listeners
  searchInput.addEventListener('input', filterAndRender);
  sortSelect.addEventListener('change', filterAndRender);
  genreBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      genreBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      currentGenre = btn.dataset.genre;
      filterAndRender();
    });
  });

  filterAndRender();
}

/* ===================== DETAIL PAGE ===================== */
function initDetail() {
  const params = new URLSearchParams(window.location.search);
  const id     = params.get('id');
  const book   = getBookById(id);

  if (!book) {
    // Graceful 404 state
    document.body.innerHTML = `
      <div style="min-height:80vh;display:flex;flex-direction:column;
                  align-items:center;justify-content:center;padding:24px;text-align:center;">
        <h2 style="font-family:'Playfair Display',serif;font-size:2rem;
                   font-weight:700;margin-bottom:12px;color:#211D19;">Book Not Found</h2>
        <p style="color:#79746E;margin-bottom:28px;">
          The legendary read you're looking for doesn't exist in our collection.
        </p>
        <a href="./index.html" class="btn btn-primary"
           style="display:inline-flex;align-items:center;gap:8px;padding:12px 26px;
                  background:#B85E0C;color:#fff;border-radius:10px;font-weight:700;
                  text-decoration:none;">
          Return to Collection
        </a>
      </div>`;
    return;
  }

  // ── Page title ───────────────────────────────────────────────────────────
  document.title = `${book.title} by ${book.author} | Legendary Reads`;

  // ── Cover ────────────────────────────────────────────────────────────────
  const cover = document.getElementById('detailCover');
  cover.src = book.coverImage;
  cover.alt = `${book.title} cover`;
  cover.onerror = () => { cover.style.opacity = '0.25'; };

  // ── Genres ───────────────────────────────────────────────────────────────
  document.getElementById('detailGenres').innerHTML =
    book.genre.map(g => `<span class="detail-genre" role="listitem">${g}</span>`).join('');

  // ── Title / Author / Rating ──────────────────────────────────────────────
  document.getElementById('detailTitle').textContent  = book.title;
  document.getElementById('detailAuthor').textContent = `by ${book.author}`;
  document.getElementById('detailRating').innerHTML   =
    `${renderStars(book.rating, 20)}
     <span style="margin-left:8px;font-weight:700;color:#44403A;">${book.rating.toFixed(1)}</span>
     <small style="color:#A9A29A;margin-left:6px;">(${book.reviewCount.toLocaleString()} reviews)</small>`;

  // ── Meta ─────────────────────────────────────────────────────────────────
  document.getElementById('detailYear').textContent  = book.year;
  document.getElementById('detailPages').textContent = `${book.pages} pages`;

  const diffEl = document.getElementById('detailDifficulty');
  const diffClass = {
    Easy:   'difficulty-easy',
    Medium: 'difficulty-medium',
    Hard:   'difficulty-hard',
    Epic:   'difficulty-epic',
  }[book.difficulty] || 'difficulty-medium';
  diffEl.className = `meta-badge ${diffClass}`;
  diffEl.setAttribute('aria-label', `Difficulty: ${book.difficulty}`);
  diffEl.innerHTML = `
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="2.5" aria-hidden="true">
      <line x1="18" y1="20" x2="18" y2="10"/>
      <line x1="12" y1="20" x2="12" y2="4"/>
      <line x1="6"  y1="20" x2="6"  y2="14"/>
    </svg>
    ${book.difficulty}`;

  // ── Description ──────────────────────────────────────────────────────────
  document.getElementById('detailDesc').textContent = book.description;

  // ── Buttons ──────────────────────────────────────────────────────────────
  document.getElementById('btnAmazon').href = book.amazonUrl;

  const btnAli = document.getElementById('btnAli');
  if (book.aliexpressUrl) {
    btnAli.href = book.aliexpressUrl;
  } else {
    btnAli.classList.add('btn-disabled');
    btnAli.removeAttribute('href');
    btnAli.textContent = 'AliExpress Unavailable';
  }

  const btnPdf = document.getElementById('btnPdf');
  if (book.pdfUrl) {
    btnPdf.href = book.pdfUrl;
  } else {
    btnPdf.classList.add('btn-disabled');
    btnPdf.removeAttribute('href');
    btnPdf.textContent = 'PDF Unavailable';
  }

  // ── Recommended for ──────────────────────────────────────────────────────
  document.getElementById('detailRecs').innerHTML =
    book.recommendedFor.map(r => `<span class="rec-tag" role="listitem">${r}</span>`).join('');

  // ── Tab content ──────────────────────────────────────────────────────────
  document.querySelector('#tabSynopsis p').textContent = book.synopsis;
  document.querySelector('#tabAuthor  p').textContent = book.authorBio;
  document.querySelector('#tabImpact  p').textContent = book.impact;

  // ── Difficulty meter ─────────────────────────────────────────────────────
  const diffMap = {
    Easy:   'Accessible to all readers.',
    Medium: 'Requires some reading experience.',
    Hard:   'Complex narrative and vocabulary.',
    Epic:   'Massive scope—demanding but rewarding.',
  };
  document.getElementById('diffMeter').innerHTML =
    [1, 2, 3, 4].map(l =>
      `<div class="diff-bar${l <= book.difficultyLevel ? ' active' : ''}"></div>`
    ).join('');
  document.getElementById('diffHint').textContent  = diffMap[book.difficulty] || '';
  document.getElementById('impactYear').textContent = `First published ${book.year}`;
  document.getElementById('impactPages').textContent = `${book.pages.toLocaleString()} pages`;

  // ── Reviews ──────────────────────────────────────────────────────────────
  document.getElementById('reviewsList').innerHTML = book.reviews.map(r => `
    <article class="review-item">
      <div class="review-header">
        <div class="review-author">
          <div class="review-avatar" aria-hidden="true">${r.author[0]}</div>
          <span>${r.author}</span>
        </div>
        <time class="review-date" datetime="${r.date}">${r.date}</time>
      </div>
      <div aria-label="Rating ${r.rating} out of 5">${renderStars(r.rating, 13)}</div>
      <p class="review-text">${r.text}</p>
    </article>
  `).join('');

  // ── Similar books ────────────────────────────────────────────────────────
  const similar     = getSimilarBooks(book.similarBookIds);
  const simContainer = document.getElementById('similarBooks');
  if (similar.length) {
    simContainer.innerHTML = similar.map(b => `
      <a href="./book.html?id=${b.id}" class="similar-item"
         aria-label="${b.title} by ${b.author}">
        <div class="similar-thumb">
          <img src="${b.coverImage}" alt="${b.title} cover" loading="lazy"
               onerror="this.style.opacity='0.25'" />
        </div>
        <div class="similar-info">
          <div class="similar-title">${b.title}</div>
          <div class="similar-author">${b.author}</div>
          <div class="similar-meta">
            ${renderStars(b.rating, 12)}
            <span style="font-size:0.75rem;color:#A9A29A;margin-left:4px;">${b.rating}</span>
          </div>
        </div>
      </a>
    `).join('');
  } else {
    simContainer.innerHTML = '<p style="color:#79746E;font-size:0.875rem;">No similar books found.</p>';
  }

  // ── Tab switching (FIX: updates aria-selected + hidden attribute) ─────────
  const tabBtns     = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      tabContents.forEach(c => { c.classList.remove('active'); c.hidden = true; });

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const panel = document.getElementById(btn.dataset.tab);
      if (panel) { panel.classList.add('active'); panel.hidden = false; }
    });
  });

  // Ensure first panel is visible on load
  const firstPanel = document.getElementById('tabSynopsis');
  if (firstPanel) firstPanel.hidden = false;
}

/* ===================== ROUTING ===================== */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initReveal();

  if (document.getElementById('bookGrid'))  initHome();
  if (document.getElementById('bookDetail')) initDetail();
});
