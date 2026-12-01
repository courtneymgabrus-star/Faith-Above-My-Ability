/*
 * Site copy and data, carried over word for word from the Teachergram design.
 * Items marked "CHECK" were written by the design assistant and still need Jessica's review
 * (see the handoff notes in the README).
 */

export const FORMS = {
  stipend: "https://docs.google.com/forms/d/e/1FAIpQLSeDt12VHVqCg9cUCRaIcUWpb58_RNoG3Yjo8tYJwDYfNDEuQw/viewform",
  equipment: "https://docs.google.com/forms/d/16SwScd_pzBssN0UHwCRpCSwqTkXfsJc5fRpjmBQ9LZE/viewform",
  training: "https://docs.google.com/forms/d/e/1FAIpQLSfxyOltPjT3aXvXfZlhwcrH5HlRj6cstWmHpmwvfUba_9Bk2Q/viewform",
  group: "https://forms.gle/8iRLp9ZqdDtg3gfD6",
  mens: "https://forms.gle/fqzLc4ApRCsdEHNC6",
};

/** CHECK: her 2019 PayPal.me link; swap once she picks PayPal or a Facebook fundraiser. */
export const DONATE_URL = "https://paypal.me/faithabovemyability";
export const EMAIL = "faithaboveability@gmail.com";
export const INSTAGRAM = "https://instagram.com/faithabovemyability";

export const NAV_LINKS = ["About", "Programs", "Supply Closet", "Community"];

export const PHRASES = ["Love always wins", "Together we can", "Community is everything", "Let's roll ♿", "Make your own seat at the table"];

export type Highlight = { label: string; src: string; page: string; ring: string; caption: string; cta: string; alt: string };
export const HIGHLIGHTS: Highlight[] = (
  [
    ["Meet Jess", "assets/photos/jessica-selfie.jpg", "About", "var(--pink-500)", "I'm basically a unicorn, and unicorns are amazing!", "Meet Jessica", "Close-up selfie of Jessica smiling big in green glasses, sitting in her car"],
    ["Act 69", "assets/photos/capitol-sb156-2021.jpg", "Programs", "var(--teal-500)", "SB 156 passed the House unanimously and was signed into law as Act 69.", "Read about the law", "Jessica and a friend in the PA Capitol rotunda holding handmade signs for SB 156"],
    ["Picnic", "assets/photos/picnic-group-2022.jpg", "Community", "var(--pink-500)", "About 40 people came to our first summer picnic in 2022!", "See events", "A big group gathered under a park pavilion at the 2022 summer picnic"],
    ["Ms. WPA", "assets/photos/ms-wheelchair-pa-ambassador-2021.jpg", "About", "var(--forest-800)", "Ms. Wheelchair Pennsylvania 2021 ambassador.", "Her story", "Jessica smiling in her Ms. Wheelchair Pennsylvania 2021 Ambassador sash"],
    ["Advocacy", "assets/photos/harrisburg-fountain-2021.jpg", "Programs", "var(--pink-500)", "Make your own seat at the table.", "Book a training", "Jessica and a friend flexing at the fountain outside the PA Capitol"],
    ["Friends", "assets/photos/picnic-friends-2022.jpg", "Community", "var(--teal-500)", "At Faith Above my Ability we believe community is everything!", "Join a group", "Two women in power wheelchairs smiling together at the summer picnic"],
    ["Merry Keogh", "assets/photos/wheelchair-sleigh-2021.jpg", "Donate", "var(--pink-500)", "Am I lucky? I'm not sure. Blessed? Absolutely!", "Donate", "Jessica's power wheelchair decked out as a red Merry Keogh sleigh, with a friend in a reindeer costume"],
    ["Trainings", "assets/photos/jessica-portrait-2022.jpg", "Programs", "var(--forest-800)", "Organizations can book a disability awareness training.", "Book a training", "Jessica in her power wheelchair wearing a navy windowpane suit"],
  ] as const
).map(([label, src, page, ring, caption, cta, alt]) => ({ label, src, page, ring, caption, cta, alt }));

export const PROGRAMS = [
  { n: "01", title: "Resources", text: "One-on-one help finding services and support.", page: "Programs" },
  { n: "02", title: "Life Coaching Stipend", text: "Stipends to work with certified disability life coaches, matched to the best fit.", page: "Programs" },
  { n: "03", title: "Medical Supply Closet", text: "Donated equipment from local donors goes to people who need it, US only.", page: "Supply Closet" },
  { n: "04", title: "Advocacy & Education", text: "Legislative campaigns, webinars, panels and trainings for your group.", page: "Programs" },
  { n: "05", title: "Community Events", text: "An annual summer picnic, movie nights and community groups.", page: "Community" },
];

/** CHECK: card captions were written from brand-kit facts. */
export const STORY = [
  { tilt: -1, when: "Since birth", title: "Basically a unicorn", src: "assets/photos/jessica-selfie.jpg", alt: "Close-up selfie of Jessica smiling big in green glasses, sitting in her car", text: "Jessica has an undiagnosed variant of muscular dystrophy. Doctors and two rounds of genetic testing never found an answer.", quote: "I'm basically a unicorn, and unicorns are amazing!" },
  { tilt: 0.75, when: "2012", title: "Teacher first", src: "assets/photos/jessica-portrait-2022.jpg", alt: "Jessica in her power wheelchair wearing a navy windowpane suit, smiling at home", text: "She started teaching special education in Reading, PA, earned her M.Ed and made post-secondary transition her specialty.", quote: "" },
  { tilt: -0.5, when: "2017", title: "Finding her purpose", src: "assets/photos/ms-wheelchair-pa-ambassador-2021.jpg", alt: "Jessica smiling in her Ms. Wheelchair Pennsylvania 2021 Ambassador sash", text: "On her first trip to an orphanage in Transnistria, her purpose became clear: advocate for people with disabilities and their families.", quote: "" },
  { tilt: 1, when: "2018", title: "The blog that started it", src: "assets/photos/jessica-headshot-chair.jpg", alt: "Jessica Keogh smiling in her power wheelchair, wearing a pink floral top, in a bright closet", text: "On March 5, 2018 she launched her blog, and Faith Above My Ability came to life.", quote: "My faith is truly above my ability!" },
  { tilt: -0.75, when: "2021", title: "Taking it to Harrisburg", src: "assets/photos/capitol-sb156-2021.jpg", alt: "Jessica and a friend in the PA Capitol rotunda holding handmade signs for SB 156", text: "She and a friend pushed for SB 156 at the Capitol. It was signed into law as Act 69 that July.", quote: "" },
  { tilt: 0.5, when: "2022–23", title: "Building community", src: "assets/photos/picnic-group-2022.jpg", alt: "A big group gathered under a park pavilion at the 2022 summer picnic", text: "The first summer picnic, the Medical Supply Closet and the Life Coaching Stipend Program all launched.", quote: "" },
  { tilt: -1, when: "2026", title: "We're back", src: "assets/photos/wheelchair-sleigh-2021.jpg", alt: "Jessica's power wheelchair decked out as a red Merry Keogh sleigh, with a friend in a reindeer costume", text: "Faith Above My Ability is restarting with a new website and the same big heart.", quote: "Together we can" },
];

/** CHECK: captions are her quotes from the brand kit, not the real captions on these posts. */
export const POSTS = [
  { src: "assets/photos/capitol-sb156-2021.jpg", place: "PA State Capitol, Harrisburg", alt: "Jessica and a friend smiling in the PA Capitol rotunda, holding handmade signs for SB 156", caption: "We can't do much alone, but together we can!" },
  { src: "assets/photos/picnic-group-2022.jpg", place: "Chester County, PA", alt: "A big group gathered at picnic tables under a park pavilion at the 2022 summer picnic", caption: "At Faith Above my Ability we believe community is everything!" },
  { src: "assets/photos/wheelchair-sleigh-2021.jpg", place: "School hallway", alt: "Jessica's power wheelchair decked out as a red Merry Keogh sleigh, with a friend in a reindeer costume", caption: "Am I lucky? I'm not sure. Blessed? Absolutely!" },
  { src: "assets/photos/ms-wheelchair-pa-ambassador-2021.jpg", place: "Ms. Wheelchair Pennsylvania", alt: "Jessica smiling in her Ms. Wheelchair Pennsylvania 2021 Ambassador sash", caption: "Disability, just like anything else, is a journey." },
];

/** Facebook reviews, word for word (typos included). CHECK: ask reviewers before publishing their names. */
export const REVIEWS: { name: string; date: string; text: string; big?: boolean }[] = [
  { name: "Nani Shin", date: "Apr 2, 2020", text: "A great resource!  Both empowering and inspiring!", big: true },
  { name: "Kevin Welker", date: "Aug 24, 2021", text: "Faith Above My Ability has been a blessing in my life on many levels! They are a phenomenal group of Faith based activists! Making real inclusive change in their community and beyond. Also, as a disability advocate and activist myself. They have a great resource and sounding board in answering questions about starting my OWN organization! Jess and her amazing organization graciously invited me to speak at their Professional Development Series for August. This was my first \"Official\" speaking engagement with my up and coming brand \"Set Your Wheels In Motion\" I cannot say enough good things about this organization! Glad to be blessed enough to know them and collaborate with them on many levels! 🙏" },
  { name: "Rama Wedel", date: "Sep 4, 2021", text: "Such inspiring and much needed information!! Love your servants heart as you educate and help advocate for others!!" },
  { name: "Sam Buffington", date: "Apr 20, 2019", text: "this beautiful soul of a woman.  has such a wonderful thing here.  not only helping those with disabilities through scripture and positivity.  but also teaching those without." },
  { name: "Stephanie Milas", date: "Apr 7, 2019", text: "The two women that created this Facebook page are very strong and inspirational. I am thankful to know them. As a person with a disability, it is great to know that you are not the only one who faces obstacles daily. If we can stay united with the Lord on our side, nothing is impossible! Faith Above Ability My rocks!" },
  { name: "John Keogh", date: "Feb 23, 2019", text: "While we don't get to choose the cards we are dealt, we choose how play them.  Valuable insights to playing your cards...." },
  { name: "Laura Mazzagatti", date: "Feb 21, 2019", text: "Great insight on keeping your h as in the right space...well written and worth reading!" },
];
/** Indexes shown before "See all 7 reviews" is pressed. */
export const FEATURED_REVIEWS = [0, 2, 3];

export const TIMELINE = [
  ["Mar 2018", "Jessica starts her blog, and Faith Above My Ability comes to life"],
  ["2019", "Support groups, workplace inclusion trainings and 35 home-cooked meals for 11 families"],
  ["July 2021", "SB 156 signed into law as Act 69"],
  ["Aug 2022", "Our first annual summer picnic"],
  ["Dec 2022", "First movie night and the Medical Supply Closet launch"],
  ["Jan 2023", "Life Coaching Stipend Program launched"],
  ["2026", "Faith Above My Ability restarts"],
] as const;

/** CHECK: answers written from brand-kit facts plus general MD information. */
export const MD_FAQ = [
  ["Is MD contagious?", "Nope. Muscular dystrophy is genetic. You can't catch it."],
  ["Does everyone with MD use a wheelchair?", "Not always. Jess walks some and uses a power wheelchair to save her energy for what matters."],
  ["What's fatigue management?", "Planning your energy so you have it for the things you care about. Jess wrote a whole blog post about it: \"Fatigue management is self care.\" Mobility aids are part of that."],
  ["Why doesn't Jess have a diagnosis?", "Some types of MD are rare and hard to pin down. Two rounds of genetic testing never found Jess's variant, which is why she calls herself a unicorn."],
  ["Can people with MD work, date and get married?", "Absolutely. Jess is a special education teacher, and she pushed for Act 69, which was passed to let workers with disabilities earn more, save and marry without losing medical assistance."],
] as const;

export const LAW_STEPS = [
  { when: "June 2021", title: "Road trip to Harrisburg", text: "Jessica and a friend drove to the PA Capitol with handmade signs to push for SB 156." },
  { when: "2021", title: "A unanimous vote", text: "SB 156 passed the Pennsylvania House unanimously." },
  { when: "July 2021", title: "Signed into law", text: "SB 156 was signed into law as Act 69." },
  { when: "Jan 2022", title: "An update from Jess", text: "On her blog, Jessica shared that full implementation was on hold during the federal public health emergency." },
];

/** CHECK: the three steps were written by the design assistant. */
export const CLOSET_STEPS = [
  { n: "1", title: "Tell us what you need", text: "Fill out the equipment request form." },
  { n: "2", title: "We check the closet", text: "We look for a match from what local donors have given." },
  { n: "3", title: "We get it to you", text: "We'll be in touch to get it to you, anywhere in the US." },
];

export const EVENTS = [
  { icon: "sun", title: "Summer picnic", text: "Our annual picnic in Chester County. About 40 people came in 2022!", link: "Email us", href: `mailto:${EMAIL}` },
  { icon: "clapperboard", title: "Movie nights", text: "Quarterly movie nights. Our first one showed Crip Camp.", link: "Email us", href: `mailto:${EMAIL}` },
  { icon: "users", title: "Community groups", text: "Connect with people who get it, including our men's group.", link: "Sign up", href: FORMS.group },
];

/** CHECK: the reader's questions (me: true) were written by the design assistant; Jess's replies are her own lines. */
export const CHAT = [
  { me: true, text: "ok so what is Faith Above My Ability?" },
  { me: false, text: "We connect people with disabilities to resources, coaching, equipment and community!" },
  { me: true, text: "and where does the name come from?" },
  { me: false, text: "My faith is truly above my ability!" },
  { me: true, text: "love that" },
  { me: false, text: "We can't do much alone, but together we can!" },
];
