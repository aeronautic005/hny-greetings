// ============================================================
//  EASY CONFIGURATION FOR FIO'S HAPPY NEW YEAR 2027 WEBSITE
//  Update your message, wishes, and monthly photos right here!
// ============================================================

const SITE_DATA = {
  recipientName: "Fio",
  petName: "bebe",
  senderName: "Your Baby",
  // Target midnight in local time (+08:00)
  newYearTarget: "2027-01-01T00:00:00+08:00",

  letter: {
    salutation: "hi babyyyy, happy newww yearrrr!!!",
    paragraphs: [
      "this year for me is nothing and unfilled without you, i wouldn't even survive this year without you being by my side. i'm sorry sa lahat ng pagkukulang ko sa relationship natin throughout the year, i promise na mas magiging mabuti pa kong partner for you — i promise na baguhin lahat pa ng mga pagkakamali kong nagagawa sayo.",
      "kaya thank you talaga sa lahat, sa pag-intindi mo sa akin, sa walang sawang pagpapatawad mo sa akin, at kahit sa mga panahong hirap na hirap tayo — nandito ka pa rin sa tabi ko kasama ka. thank you sa pag stay, sa love na binibigay mo sa akin, sa care, sa lahat ng advise, at sa kung ano man na pinaparamdam mo sa akin na hindi ko na maiisa isa pa.",
      "you are really a blessing to me baby, palagi kong ipagpapasalamat kay Lord yung buhay mo, ibinigay ka Niya sa akin, at yung relationship na na-build natin throughout all the years na magkasama tayo. i pray na bigyan at buhusan ka pa ni Lord ng more blessings, even sa family mo. i pray na ingatan ka ni Lord palagi at i-guide kung ano mang mga gagawin mo pa sa life mo, surrender mo lang lahat kay Lord and let His will be done always.",
      "di ko na siguro papahabain to kasi late ko na to nagawa and aayusin ko pa itsura ng website na to hehehehe (halatang clutch e no). andami ko pang gustong sabihin sayo baby, pero ayonnnn. thankkk youuu for everythinggg, i'm really blessed na i will start again another year with you. more years to come with my babyyyy mwhehehe.",
      "happy newww yearrr againnn, mahal koooo. stay magandaaaa, stay with meeee (emeee HAHAHAHAHAHAHA), stay matalino, and stay being faithful to our God. I LOVEEE YOUUU ALWAYSSSS AND FOREVERRRRR, ENJOY NEW YEAR WITH YOUR FAM. MWAAA MWAAAA, MAHAL NA MAHAL KITAAA. 🩷🫶"
    ],
    signOff: "Forever yours,",
    signature: "Your Baby 💕"
  },

  wishes: [
    {
      frontTitle: "Wish #1",
      backTitle: "More Little Adventures",
      backText: "I hope we get to go on more random dates, try new food places, explore somewhere we've never been, and make even the simplest days feel special. I just want more little adventures with you this year."
    },
    {
      frontTitle: "Wish #2",
      backTitle: "More Reasons to Smile",
      backText: "I hope we never run out of reasons to laugh, even over the smallest and most random things. I want to keep cheering you on, making you smile, and reminding you that someone is always rooting for you."
    },
    {
      frontTitle: "Wish #3",
      backTitle: "More Simple Moments",
      backText: "I hope we get to enjoy more quiet days together, whether it's watching movies, talking about random things, or simply spending time doing nothing. Sometimes, the simplest moments are the ones I want to remember most."
    },
    {
      frontTitle: "Wish #4",
      backTitle: "Your Dreams Come True",
      backText: "More than anything, I hope 2027 becomes a good year for you. I hope you find happiness, stay healthy, have peace of mind, and get closer to everything you've been working and praying for. I'll always be cheering for you."
    },
    {
      frontTitle: "Wish #5",
      backTitle: "More Memories to Keep",
      backText: "I hope our camera rolls get even more chaotic this year. More pictures, silly selfies, random videos, and little moments that we'll look back on someday and smile about. Let's make more memories worth keeping!"
    },
    {
      frontTitle: "Wish #6",
      backTitle: "Still Choosing Us",
      backText: "I know we can't predict everything that 2027 will bring, but I hope we continue to understand each other, support one another, and grow together. Whatever this year looks like, I hope we keep making the effort to be there for each other."
    }
  ],

  // Add as many photos per month as you like!
  // When you send your pictures, we will place them in `images/` and set `src: "images/jan-1.jpg"` etc.
  // Leaving `src: ""` shows a cute Hello Kitty themed placeholder card until the photo is added.
  months: [
    {
      id: "jan",
      name: "January",
      subtitle: "Starting the year sweet with you",
      emoji: "❄️",
      photos: [
        { src: "images/jan-1.jpg", caption: "Starting 2026 with the biggest smiles & matching white fits ✌️💕", date: "Jan 2026" },
        { src: "images/jan-2.jpg", caption: "Our cutest photobooth strip together, bebe 📸🎀", date: "Jan 2026", fit: "contain" }
      ]
    },
    {
      id: "feb",
      name: "February",
      subtitle: "Love month with my favorite person",
      emoji: "💌",
      photos: [
        { src: "images/feb-1.jpg", caption: "That cute pout & our happiest smiles 💕", date: "Feb 2026" },
        { src: "images/feb-2.jpg", caption: "Valentine's dinner date with pink flowers for my bebe 💐🎀", date: "Feb 2026" },
        { src: "images/feb-3.jpg", caption: "Still obsessed with this silly wink, baby 😜💖", date: "Feb 2026" }
      ]
    },
    {
      id: "mar",
      name: "March",
      subtitle: "Blooming days & warm laughs",
      emoji: "🌸",
      photos: [
        { src: "images/mar-1.jpg", caption: "Under the pink blossoms with my favorite view 🌸💕", date: "Mar 2026" },
        { src: "images/mar-2.jpg", caption: "Tightest hugs for my bebe 🤍", date: "Mar 2026" },
        { src: "images/mar-3.jpg", caption: "Always protecting my baby ✨", date: "Mar 2026" },
        { src: "images/mar-4.jpg", caption: "Our cutest pink photobooth strip 🎀📸", date: "Mar 20, 2026", fit: "contain" }
      ]
    },
    {
      id: "apr",
      name: "April",
      subtitle: "Sweet adventures together",
      emoji: "🌷",
      photos: [
        { src: "images/apr-1.jpg", caption: "Always lookin' good with my bebe ☕✌️", date: "Apr 2026" },
        { src: "images/apr-2.jpg", caption: "My favorite pouty baby 💕", date: "Apr 2026" }
      ]
    },
    {
      id: "may",
      name: "May",
      subtitle: "Sunny days & happy hearts",
      emoji: "🍓",
      photos: [
        { src: "images/may-1.jpg", caption: "Another cute mirror selfie with my pretty bebe 🪞💕", date: "May 28, 2026" },
        { src: "images/may-2.jpg", caption: "Arcade date with the cutest thumbs-up 👍🎮", date: "May 28, 2026" },
        { src: "images/may-3.jpg", caption: "Silly & sweet photobooth round two! 📸💖", date: "May 28, 2026", fit: "contain" }
      ]
    },
    {
      id: "jun",
      name: "June",
      subtitle: "Halfway through the year, still falling for you",
      emoji: "☁️",
      photos: [
        { src: "images/jun-1.jpg", caption: "Japanese date night in our cute kimonos 🏮👘💕", date: "Jun 2026" },
        { src: "images/jun-2.jpg", caption: "The prettiest smile in floral pink, bebe 🌸💖", date: "Jun 2026" }
      ]
    },
    {
      id: "jul",
      name: "July",
      subtitle: "Rainy days made warm by you",
      emoji: "☔",
      photos: [
        { src: "images/jul-1.jpg", caption: "Hardest choice ever: picking our favorite photobooth shots 📸🎀", date: "Jul 2026" },
        { src: "images/jul-2.jpg", caption: "Caught in your web, bebe 🕸️💕", date: "Jul 2026" },
        { src: "images/jul-3.jpg", caption: "I love you sign with my favorite smile 🤟💖", date: "Jul 2026" },
        { src: "images/jul-4.jpg", caption: "Matching fits & mirror selfie magic 🖤✨", date: "Jul 2026" }
      ]
    },
    {
      id: "aug",
      name: "August",
      subtitle: "Little moments that mean everything",
      emoji: "🎀",
      photos: [
        { src: "images/aug-1.jpg", caption: "food nalang to hehe, wala tayo piccc e", date: "Aug 2026" }
      ]
    },
    {
      id: "sep",
      name: "September",
      subtitle: "Sweet memories & silly selfies",
      emoji: "🧸",
      photos: [
        { src: "images/sep-1.jpg", caption: "Cozy vintage vibes & silly tongue-out selfie 😜💕", date: "Sep 2026" },
        { src: "images/sep-2.jpg", caption: "Egg drop & fries date — always having a good time with you 🥪🍟", date: "Sep 2026" },
        { src: "images/sep-3.jpg", caption: "Laptop Quad Cam goofiness with my bebe 💻🎀", date: "Sep 2026" }
      ]
    },
    {
      id: "oct",
      name: "October",
      subtitle: "Spooky cute & extra sweet",
      emoji: "🍬",
      photos: [
        { src: "images/oct-1.jpg", caption: "Cheesiest grins with my baby 😁💕", date: "Oct 2026" },
        { src: "images/oct-2.jpg", caption: "Cute pouty kisses in warm lighting 💋✨", date: "Oct 2026" },
        { src: "images/oct-3.jpg", caption: "Twin glasses, mustache & a pink bow filter 🎀🥸", date: "Oct 2026" },
        { src: "images/oct-4.jpg", caption: "Abelardo's Café mirror date with my pretty bebe ☕💖", date: "Oct 2026" },
        { src: "images/oct-5.jpg", caption: "Official lippie swatch tester for my baby 💄💅💕", date: "Oct 2026" },
        { src: "images/oct-6.jpg", caption: "Cute cap & the brightest smiles together 🧢✨", date: "Oct 2026" }
      ]
    },
    {
      id: "nov",
      name: "November",
      subtitle: "Thankful for you every single day",
      emoji: "🍰",
      photos: [
        { src: "images/nov-1.jpg", caption: "Yummy café & dinner date with my baby 🍽️💕", date: "Nov 2026" },
        { src: "images/nov-2.jpg", caption: "Matching white fits & the prettiest polka-dot top 🤍🎀", date: "Nov 2026" },
        { src: "images/nov-3.jpg", caption: "Back at Oldmoon Studio picking our faves 📸✨", date: "Nov 2026" },
        { src: "images/nov-4.jpg", caption: "Always holding you close, Fio 💖", date: "Nov 2026" }
      ]
    },
    {
      id: "dec",
      name: "December",
      subtitle: "Ending 2026 with my favorite gift",
      emoji: "🎄",
      photos: [
        { src: "images/dec-1.jpg", caption: "That cute grumpy look still melts my heart 🥰💕", date: "Dec 2026" },
        { src: "images/dec-2.jpg", caption: "Holiday mall date & convex mirror selfie 🎄✨", date: "Dec 2026" },
        { src: "images/dec-3.jpg", caption: "Still looking at you the exact same way, bebe 🥹💖", date: "Dec 2026" },
        { src: "images/dec-4.jpg", caption: "Matching sage green & cute ride-home selfies 🌿💋", date: "Dec 2026" },
        { src: "images/dec-5.jpg", caption: "Merry Christmas! You're still my favorite gift 🎁🎄", date: "Dec 25, 2026" },
        { src: "images/dec-6.jpg", caption: "Ending 2026 with cool shades & ready for 2027 with you! 🕶️🎆", date: "Dec 2026" }
      ]
    }
  ],

  // Bonus uncategorized memories displayed around the Love Letter!
  bonusPhotos: [
    { src: "images/extra-1.jpg", caption: "Silly sunglasses & sweetest smile 😎💕" },
    { src: "images/extra-2.jpg", caption: "Phone-in-a-phone cute lunch date 📸🍽️" },
    { src: "images/extra-3.jpg", caption: "Always my favorite person across the table 🌼💖" },
    { src: "images/extra-4.jpg", caption: "Matching white & big happy grins 🤍✨" },
    { src: "images/extra-5.jpg", caption: "My pretty bebe & my silly pout 🎀" },
    { src: "images/extra-6.jpg", caption: "Movie date cuddles with you 🎬💕" },
    { src: "images/extra-7.jpg", caption: "Shopping strolls & cute pouts 🛍️💖" },
    { src: "images/extra-8.jpg", caption: "Picking you up & carrying your bags forever 🧳💕" },
    { src: "images/extra-9.jpg", caption: "Kissies & dimples — our signature combo 💋✨" },
    { src: "images/extra-10.jpg", caption: "Chin-rest twin pose with my baby 🥹🎀" },
    { src: "images/extra-11.jpg", caption: "Sanrio & plushie store mirror selfie 🧸💖" },
    { src: "images/extra-12.jpg", caption: "Head pats for my cute grumpy bebe 🤍" },
    { src: "images/extra-13.jpg", caption: "Sweet night-out kisses under the fairy lights ✨💋" },
    { src: "images/extra-14.jpg", caption: "Forever smiling right beside you, Fio 💕🎀" }
  ]
};
