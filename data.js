/* ==========================================================================
   YOUR WEBSITE CONTENT: edit this one file and your whole site updates.
   ==========================================================================
   How to edit
   - Change only the text between the quote marks. Keep the quotes, commas and brackets.
   - Inside text you can use *italic*, **bold** and [link text](https://address).
   - To add a paper, copy a whole { ... }, block in "publications" and edit it.
   - To remove something, delete its whole { ... }, block.
   - Your Google Scholar numbers are in "metrics" below. Change the numbers and the date.
   - Save the file and refresh the page.
   ========================================================================== */

window.SITE = {

  /* ----- Names ----- */
  name: {
    full: "Riya Kumbukattu Alex",
    short: "Riya K. Alex",
    prefix: "Dr",
    display: "Dr Riya Kumbukattu Alex",   /* shown in the bar at the top of every screen */
    first: "Riya"
  },

  /* The playful "also known as" tag. */
  aka: {
    title: "Also known as",
    rows: [
      { name: "Riya Kumbukattu Alex", note: "on my papers" },
      { name: "Riya K. Alex", note: "on my certificates" },
      { name: "R K Alex", note: "the short form" },
      { name: "Alex, R. K.", note: "in your reference manager" }
    ],
    foot: "One researcher, a few spellings. If a search engine splits me in two, my ORCID puts me back together."
  },

  /* ----- First screen ----- */
  hero: {
    headline: "Hello, I’m Riya. I follow tiny plastics from the bathroom shelf to the law books.",
    lead: "I’m an environmental researcher in Kerala. My PhD looked at microplastics in personal care products, and at the people, policies and materials that decide whether they end up in our water. Alongside it, I study the microfibres that shed from our laundry.",
    badge: "PhD in Environmental Studies, CUSAT, 2026",
    greeting: { script: "നമസ്കാരം", say: "Namaskaram" }
  },

  email: "riyakumbukattu@gmail.com",
  location: "Kerala, India",

  /* ----- Your profiles (order here = order on the page) ----- */
  links: [
    { key: "orcid",        label: "ORCID",          note: "0000-0003-0722-9169",   url: "https://orcid.org/0000-0003-0722-9169" },
    { key: "scholar",      label: "Google Scholar", note: "Papers and citations",  url: "https://scholar.google.com/citations?user=dg0idVEAAAAJ" },
    { key: "researchgate", label: "ResearchGate",   note: "Research profile",      url: "https://www.researchgate.net/profile/Riya-Alex-2" },
    { key: "linkedin",     label: "LinkedIn",       note: "Professional profile",  url: "https://www.linkedin.com/in/dr-riya-k-alex-441b33219/" },
    { key: "youtube",      label: "YouTube",        note: "Research with Riya",    url: "https://www.youtube.com/@riya_k_alex" }
  ],

  /* ----- Numbers that change over time -----
     papers, first-author papers and patents are counted automatically from the lists below.
     Update citations, hIndex and updated by hand from your Google Scholar page.
     Optional: set live.enabled to true to pull citations and h-index automatically from OpenAlex
     (a free scholarly database). Its numbers can differ slightly from Google Scholar. */
  metrics: {
    citations: 234,
    hIndex: 5,
    source: "Google Scholar",
    updated: "December 2026",
    live: { enabled: false, orcid: "0000-0003-0722-9169" }
  },

  /* ----- Photos (the picture files sit next to index.html, there are no folders) -----
     To change a photo: upload the new picture with the other files and change the file name here. */
  images: {
    hero:   { src: "riya-hero.jpg",   alt: "Dr Riya Kumbukattu Alex, smiling, in a blue and grey patterned kurta against a white wall", caption: "Hello from Kerala" },
    about:  { src: "riya-forest.jpg", alt: "Riya smiling as she sits among tree roots on a forest floor", caption: "Somewhere among the roots" },
    hello:  { src: "riya-hello.jpg",  alt: "Riya smiling in a pink printed blouse", caption: "Come and say hi" }
  },

  /* ----- About ----- */
  about: {
    heading: "A little about me",
    paragraphs: [
      "I’m happiest with problems that sit between the lab, people’s choices and the law, and microplastics turned out to have all three.",
      "My thesis started with something very ordinary: the face wash, scrub and shower gel on a bathroom shelf. Some of them contain microbeads, tiny pieces of plastic that rinse straight down the drain. I wanted to know how much plastic that adds up to, why people keep buying these products, why the rules meant to stop it fall short, and what could take its place. Those four questions became one thesis, and answering them took lab work, a survey and a close read of the law.",
      "I finished that PhD at the School of Environmental Studies, Cochin University of Science and Technology, in July 2026, after a BSc in Zoology and an MSc in Environmental Technology.",
      "Outside the lab, I like explaining things. I’ve written for *Down to Earth*, spoken on All India Radio, joined Kerala’s first science slam, and I run a YouTube channel for early-career researchers. I also run a small online thrift store, because clothes deserve a second life.",
      "What pulls me forward is the point where evidence turns into rules. I love evidence-based, data-driven policy research, and these days I’m happiest working on:"
    ],
    /* Short topic tags shown under the last paragraph. One per line; add or remove freely. */
    topics: [
      "Chemicals and plastics governance",
      "Microplastics and microbeads",
      "Microfibres from textile laundering",
      "Circular economy",
      "Solid waste management",
      "Behavioural intention studies, using psychology theories"
    ],
    /* The closing line. [text](#contact) makes a link that jumps to the Contact section. */
    closing: "I’m open to postdoctoral, policy and collaborative work. If that sounds like your team, [I’d love to hear from you](#contact)."
  },

  /* ----- Research ----- */
  research: {
    heading: "One problem, four ways in",
    lead: "A microbead in a face scrub is a lab question, a shopping choice, a legal gap and a materials challenge, all at once. My thesis treats it that way.",
    pillars: [
      {
        title: "What’s in the bottle",
        question: "How much plastic is in it, and where does it go?",
        text: "I extract and identify microplastics from personal care products, soil, water, sediment and living things, using digestion, density separation, microscopy and spectroscopy. I then model how much reaches the environment: forecasts for microbeads from face washes and scrubs, and for microfibres shed by washing machines.",
        read: [
          { label: "Clean, but not green", url: "https://doi.org/10.1016/j.emcon.2024.100326" },
          { label: "the laundry microfibre study", url: "https://doi.org/10.1002/ieam.4985" }
        ]
      },
      {
        title: "Why people choose it",
        question: "Why do people buy it, and what would change that?",
        text: "Rules only work if people go along with them. I design and test surveys using the Theory of Planned Behaviour, Value-Belief-Norm theory and Social Cognitive Theory, then use structural equation modelling to see what drives people to choose microplastic-free products and to wash their clothes differently.",
        read: [
          { label: "Choosing clean", url: "https://doi.org/10.1016/j.clrc.2025.100312" },
          { label: "the laundry practices study", url: "https://doi.org/10.1007/s44274-025-00510-5" }
        ]
      },
      {
        title: "What the rules say",
        question: "Do the rules meant to stop it actually work?",
        text: "I scored 20 microbead policy instruments from around the world with a Policy Modeling Consistency (PMC) Index, and mapped a legal route to a microbead ban under India’s Environment Protection Act, 1986. I also contributed to policy dialogue in the EU-funded SWITCH-Asia PROMISE project on preventing marine litter in the Lakshadweep Sea.",
        read: [
          { label: "the PMC Index paper", url: "https://doi.org/10.1007/s11077-025-09597-2" },
          { label: "Plastic microbeads in India", url: "https://doi.org/10.1017/plc.2026.10069" }
        ]
      },
      {
        title: "What could replace it",
        question: "What could take its place?",
        text: "I developed a green way to extract high-purity cellulose from agricultural waste, and used banana pseudostem cellulose with orange peel powder to make a biopolymer tricomposite microbead for cosmetics. The extraction process has a granted Indian patent, and the microbead formulation is under examination.",
        read: [
          { label: "my patents", url: "#patents" }
        ]
      }
    ]
  },

  /* ----- Publications -----
     kind: "first" (you are first author), "co" (co-author) or "writing" (public article).
     Wrap your own name in ** ** to make it bold. "plain" is an optional one-line summary. */
  publications: {
    heading: "Papers and writing",
    lead: "So far, {papers} peer-reviewed papers, {first} as first author, plus {writing} pieces for a wider audience. The full record lives on [Google Scholar](https://scholar.google.com/citations?user=dg0idVEAAAAJ) and [ORCID](https://orcid.org/0000-0003-0722-9169).",
    items: [
      { year: 2026, kind: "first", title: "Plastic microbeads in India: Regulatory gaps, enforcement challenges and legislative pathways to solutions", url: "https://doi.org/10.1017/plc.2026.10069", authors: "**Alex, R. K.**, Sadasivan, P., & Devipriya, S. P.", venue: "*Cambridge Prisms: Plastics*, 4, e32", plain: "Maps the gaps in how India regulates plastic microbeads and sets out legal routes, including under the Environment Protection Act, 1986, towards a ban." },
      { year: 2026, kind: "first", title: "Quantitative evaluation of global microbead policies: A PMC index approach towards microplastic pollution", url: "https://doi.org/10.1007/s11077-025-09597-2", authors: "**Kumbukattu Alex, R.**, Sadasivan, P., Maes, T., & Purushothaman Devipriya, S.", venue: "*Policy Sciences*, 59(1), 53–76", plain: "Scores microbead policies from around the world to show how consistent and complete each one is." },
      { year: 2026, kind: "first", title: "Assessment of pro-environmental awareness and washing practices towards microfiber pollution from textile laundering in India", url: "https://doi.org/10.1007/s44274-025-00510-5", authors: "**Alex, R. K.**, Paul, E., & Devipriya, S. P.", venue: "*Discover Environment*, 4(1), 9" },
      { year: 2026, kind: "first", title: "Circularity in plastic waste management: A critical review of recycling challenges", url: "https://doi.org/10.1002/tqem.70329", authors: "**Alex, R. K.**, & Devipriya, S. P.", venue: "*Environmental Quality Management*, 35(4), e70329" },
      { year: 2026, kind: "co", title: "Geospatial analysis and environmental risk assessment of microplastic (MP) pollution in hydro-environment of the Morwa River catchment area, Uttar Pradesh, India", url: "https://doi.org/10.1007/s10661-026-15714-2", authors: "Varma, P., **Alex, R. K.**, Sahu, P., & Devipriya, S. P.", venue: "*Environmental Monitoring and Assessment*, 198(8), 884" },
      { year: 2026, kind: "co", title: "Machine learning aided global meta-analysis of microplastic polymer composition in agriculture soil, urban soil, and wetland sediments", url: "https://doi.org/10.1002/tqem.70463", authors: "Borah, A., Kannankai, M. P., **Alex, R. K.**, Kattukkaran, K., & Devipriya, S. P.", venue: "*Environmental Quality Management*" },
      { year: 2025, kind: "first", title: "Choosing clean: Do Indian consumers intend to purchase microplastic-free personal care products", url: "https://doi.org/10.1016/j.clrc.2025.100312", authors: "**Alex, R. K.**, Aboobaker, N., & Devipriya, S. P.", venue: "*Cleaner and Responsible Consumption*, 18, 100312", plain: "Asks whether Indian shoppers intend to buy microplastic-free personal care products, and what shapes that intention." },
      { year: 2025, kind: "co", title: "Assessment of awareness, attitude, and opinion of Indian farmers on microplastic pollution in agroecosystems", url: "https://doi.org/10.1007/s00267-025-02213-2", authors: "Borah, A., **Alex, R. K.**, Duarah, H., Kannankai, M. P., & Devipriya, S. P.", venue: "*Environmental Management*, 75(9), 2316–2332" },
      { year: 2024, kind: "first", title: "Clean, but not green: Emission assessment, forecast modelling and policy solutions for plastic microbeads from personal care products in India", url: "https://doi.org/10.1016/j.emcon.2024.100326", authors: "**Alex, R. K.**, Maes, T., & Devipriya, S. P.", venue: "*Emerging Contaminants*, 10(3), 100326", plain: "Tests 45 Indian face washes, scrubs, shower gels and body scrubs for microbeads, then estimates and forecasts how much reaches the environment each year." },
      { year: 2024, kind: "first", title: "Microfiber pollution: Assessment, emission estimation, and time-series-based forecast of microfibers from domestic washing machine laundering and mitigation measures", url: "https://doi.org/10.1002/ieam.4985", authors: "**Alex, R. K.**, Muhammed, T. M., Kannankai, M. P., Radhakrishnan, A., Borah, A., Reghuvaran, A., & Devipriya, S. P.", venue: "*Integrated Environmental Assessment and Management*, 20(6), 2116–2127" },
      { year: 2024, kind: "writing", title: "India’s growing microplastic crisis spreads from skin to sea: Microbeads are hidden dangers in your self-care products", url: "https://www.downtoearth.org.in/environment/indias-growing-microplastic-crisis-spreads-from-skin-to-sea-microbeads-are-hidden-dangers-in-your-self-care-products", authors: "**Alex, R. K.**", venue: "*Down to Earth*" },
      { year: 2023, kind: "writing", title: "Microfibre-free laundry: Multifaceted approach needed to combat these tiny shreds of pollutants", url: "https://www.downtoearth.org.in/blog/pollution/microfibre-free-laundry-multifaceted-approach-needed-to-combat-these-tiny-shreds-of-pollutants-90564", authors: "**Alex, R. K.**", venue: "*Down to Earth*" },
      { year: 2022, kind: "co", title: "Urban mangrove ecosystems are under severe threat from microplastic pollution: A case study from Mangalavanam, Kerala, India", url: "https://doi.org/10.1007/s11356-022-21530-1", authors: "Kannankai, M. P., **Alex, R. K.**, Muralidharan, V. V., Nazeerkhan, N. P., Radhakrishnan, A., & Devipriya, S. P.", venue: "*Environmental Science and Pollution Research*, 29(53), 80568–80580" },
      { year: 2022, kind: "co", title: "Machine learning aided meta-analysis of microplastic polymer composition in global marine environment", url: "https://doi.org/10.1016/j.jhazmat.2022.129801", authors: "Kannankai, M. P., Babu, A. J., Radhakrishnan, A., **Alex, R. K.**, Borah, A., & Devipriya, S. P.", venue: "*Journal of Hazardous Materials*, 440, 129801" }
    ]
  },

  /* ----- In the news and on air -----
     One entry per news story, radio programme or video. To add one, copy a whole { ... } line and change the words.
       outlet   the newspaper or site
       place    where it is based (optional)
       when     the date, for example "23 August 2024" (optional; leave "" to hide it)
       text     one plain sentence on what the story covers
       action   the words on the link button (optional; "Read the article" if left out, or "Watch on YouTube")
       url      the link to the story or video */
  news: {
    heading: "In the news and on air",
    lead: "My research on microbeads in everyday personal care products has been picked up by the press in India and abroad, and I have talked about it on radio and on stage.",
    items: [
      { outlet: "The Guardian", place: "United Kingdom", when: "23 August 2024", text: "Reports that researchers say India should consider a ban on microbeads in personal care products.", url: "https://www.theguardian.com/environment/article/2024/aug/23/india-should-consider-ban-on-microbeads-in-personal-care-products-researchers-say" },
      { outlet: "The Hindu", place: "India", when: "1 September 2024", text: "Reports new research finding abundant microplastics in personal care products sold in India, and signs of greenwashing in labels such as organic, natural and eco-friendly.", url: "https://www.thehindu.com/sci-tech/science/microplastics-found-in-face-wash-shower-gel-face-scrub-available-in-india-says-new-research/article68572231.ece" },
      { outlet: "The Times of India", place: "Kochi, India", when: "27 August 2024", text: "A Kochi city report on microplastics found in personal care products.", url: "https://timesofindia.indiatimes.com/city/kochi/personal-care-products-containing-microplastics/articleshow/112820287.cms" },
      { outlet: "Kerala Science Slam", place: "Kerala, India", when: "", text: "My talk at the Kerala Science Slam, where researchers explain their work to a general audience in a short, creative talk.", action: "Watch on YouTube", url: "https://youtu.be/sJ0YRU5LXUU" },
      { outlet: "All India Radio", place: "Aakashavani, India", when: "", text: "My appearance on Aakashavani, All India Radio, in the CUSAT Shastradeepthi series.", action: "Open on YouTube", url: "https://youtu.be/UyndkZ--Aqo" }
    ]
  },

  /* ----- Beyond the lab ----- */
  beyond: {
    heading: "Beyond the lab",
    lead: "Research matters more when other people can use it. These are the ways I try to hand it on.",
    items: [
      {
        title: "Research with Riya",
        text: "My YouTube channel, made for early-career researchers. It covers the practical side of research life: how fellowships and postdoc routes work, how to write a motivation letter, and how to approach a supervisor.",
        link: { label: "Watch on YouTube", url: "https://www.youtube.com/@riya_k_alex" }
      },
      {
        title: "Telling the story of the science",
        text: "I translate research into plain language for general readers, on air and in print.",
        list: [
          "Articles in *Down to Earth*, on [microbeads](https://www.downtoearth.org.in/environment/indias-growing-microplastic-crisis-spreads-from-skin-to-sea-microbeads-are-hidden-dangers-in-your-self-care-products) and [laundry microfibres](https://www.downtoearth.org.in/blog/pollution/microfibre-free-laundry-multifaceted-approach-needed-to-combat-these-tiny-shreds-of-pollutants-90564)",
          "Science communication on All India Radio",
          "Selected for the Kerala Science Slam, the first science slam held in Kerala",
          "Selected for a fully funded national science communication workshop, Department of Science and Technology, NIAS Bangalore (2022)"
        ]
      },
      {
        title: "Mentoring and organising",
        text: "I’ve virtually mentored a US school robotics team in the FIRST LEGO League on microplastics and marine policy, co-guided master’s projects on microplastics, co-guided a PhD scholar in laboratory assessment and data analysis, and guided school students through science projects and their final presentations. I also coordinated the technical and administrative side of an ICSSR-funded minor research project, and helped organise the International Conference on Sustainable Water and Air Pollution at CUSAT."
      },
      {
        title: "Thrift Lokam",
        text: "My online thrift store, built to promote sustainable fashion by giving clothes a second life."
      }
    ]
  },

  /* ----- Education ----- */
  education: {
    heading: "Where I studied",
    items: [
      { years: "2021 to 2026", title: "PhD, Environmental Studies", text: "School of Environmental Studies, Cochin University of Science and Technology (CUSAT), Kerala. Conferred 13 July 2026. Supervisor: Dr Suja P. Devipriya. Coursework CGPA 9.12.", thesis: "Microplastics in Personal Care Products: A Transdisciplinary Framework Integrating Microplastic Profiling, Behavioural Intentions, Policy Coherence and Sustainable Microbead Synthesis" },
      { years: "2019 to 2021", title: "MSc, Environmental Technology", text: "CUSAT. CGPA 9.73 out of 10, third rank in the university." },
      { years: "2016 to 2019", title: "BSc, Zoology", text: "Mar Ivanios College, University of Kerala. CGPA 8.97 out of 10." }
    ]
  },

  awards: {
    heading: "Along the way",
    items: [
      { year: "2026", text: "National winner (Category 2, top six teams, INR 100,000), D.E.S.I.G.N. for BioE3 Challenge, India" },
      { year: "2026", text: "Fully funded place at the São Paulo School of Advanced Science on Microplastics (FAPESP), the only participant from an Indian university among 125 researchers from 32 countries" },
      { year: "2025", text: "Travel grant and fee waiver, International Conference on Environmental Psychology" },
      { year: "2024", text: "Young Researcher Award, International Conference on Interdisciplinary Dialogues" },
      { year: "2024", text: "International travel grant from DST-SERB (now ANRF), Government of India, and another from CUSAT" },
      { year: "2024", text: "SETAC Europe registration grant, and selection with a grant for SETAC Young Environmental Scientists" },
      { year: "2022", text: "Selected for a fully funded national science communication workshop, DST" },
      { year: "2019", text: "Qualified UGC-NET for lectureship in Environmental Sciences" },
      { year: "Ranks", text: "All-India 1st in the CUSAT MSc entrance exam and 3rd in the CUSAT PhD entrance exam" }
    ]
  },

  /* ----- Talks and schools ----- */
  talks: {
    heading: "Where the work has travelled",
    lead: "Conferences, schools and congresses where I’ve shared this research, from Kerala to Seville.",
    items: [
      { place: "Seville", country: "Spain", year: 2024, event: "34th SETAC Europe Annual Meeting", topic: "Emission estimation, forecasting and policy measures for microbeads from personal care products in India." },
      { place: "Bangkok", country: "Thailand", year: 2024, event: "3rd International Conference on Advanced Materials and Characterization, Chulalongkorn University", topic: "The story of microbead regulations and future policy needs." },
      { place: "Dublin", country: "Ireland", year: 2024, event: "International Conference on Microplastics, Nanoplastics, and Human Health, University College Dublin", topic: "The same story of microbead regulation." },
      { place: "Campinas", country: "Brazil", year: 2026, event: "São Paulo School of Advanced Science on Microplastics, UNICAMP", topic: "An 11-day advanced school funded by FAPESP." },
      { place: "Visakhapatnam", country: "India", year: 2024, event: "14th International Conference on Sustainable Waste Management and Circular Economy, GITAM", topic: "Assessment and policy solutions for microbeads in the Indian market." },
      { place: "Ernakulam", country: "India", year: 2024, event: "International Conference on Interdisciplinary Dialogues", topic: "An assessment of global plastic microbead regulations." },
      { place: "Pondicherry", country: "India", year: 2024, event: "Water Fest 2024", topic: "Microplastics in the soils of Mangalavanam, a protected mangrove forest in Kerala." },
      { place: "Kottayam", country: "India", year: 2023, event: "International Conference on Water: From Pollution to Purification, Mahatma Gandhi University", topic: "Microfibres from domestic laundering as a source of marine pollution." },
      { place: "Thiruvananthapuram", country: "India, online", year: 2022, event: "34th Kerala Science Congress", topic: "Extracting and counting microplastics from the soils of Mangalavanam." }
    ]
  },

  /* ----- Photo gallery -----
     Each group is one trip or event, with a few words and its photos.
     To add a photo: upload the picture with the other files, then add a line to a group's photos.
       src     the picture shown when someone taps a photo (a width of about 1800 pixels is plenty)
       thumb   a smaller copy for the page itself (optional; leave it out to use src)
       w, h    the picture's size in pixels (optional; helps the page lay out without jumping)
       alt     what the photo shows, for people using screen readers
       caption a few words shown under the enlarged photo */
  gallery: {
    heading: "Snapshots from the road",
    lead: "Posters, stages, a polymer lab and a lot of lanyards.",
    groups: [
      {
        title: "Campinas, Brazil",
        when: "September 2026",
        text: "Eleven days at the São Paulo School of Advanced Science on Microplastics, held at UNICAMP and funded by FAPESP. The school brought together 125 researchers from 32 nations, and I was the only participant from an Indian university. My poster took the work from products on Indian shelves to policy gaps and a biopolymer alternative.",
        photos: [
          { src: "brazil-poster.jpg",  thumb: "brazil-poster-s.jpg",  w: 781,  h: 1000, alt: "Riya, smiling, beside her research poster on microplastics in personal care products, with a visitor in a navy jacket", caption: "My poster, from products on shelves to policy gaps and an alternative." },
          { src: "brazil-school.jpg",  thumb: "brazil-school-s.jpg",  w: 1000, h: 666,  alt: "More than a hundred school participants posing together in a sunny courtyard with palm trees", caption: "The whole school in one frame." },
          { src: "brazil-lab.jpg",     thumb: "brazil-lab-s.jpg",     w: 1000, h: 750,  alt: "Riya and fellow participants posing in a polymer processing laboratory with large machines behind them", caption: "A polymer lab visit with fellow participants." },
          { src: "brazil-lounge.jpg",  thumb: "brazil-lounge-s.jpg",  w: 800,  h: 1000, alt: "Two photos of participants working on laptops and talking in a bright lounge with green plants, Riya among them in the lower photo", caption: "Working sessions, laptops open." },
          { src: "brazil-whites.jpg",  thumb: "brazil-whites-s.jpg",  w: 750,  h: 1000, alt: "A large group in matching white T-shirts gathered on steps and lawn among palm trees", caption: "Everyone in the school’s white T-shirts." }
        ]
      },
      {
        title: "Seville, Spain",
        when: "May 2024",
        text: "The 34th SETAC Europe Annual Meeting, held at the Palacio de Congresos. My poster, number 529, covered emission estimates, forecasts and policy measures for microbeads in Indian personal care products.",
        photos: [
          { src: "seville-venue.jpg",  thumb: "seville-venue-s.jpg",  w: 1000, h: 496,  alt: "Riya standing in front of the Sevilla sign outside the Palacio de Congresos, with delegates walking past", caption: "Outside the Palacio de Congresos." },
          { src: "seville-poster.jpg", thumb: "seville-poster-s.jpg", w: 576,  h: 880,  alt: "Riya smiling beside poster 529 on sustainable personal care and microbeads", caption: "Poster 529." }
        ]
      },
      {
        title: "Bangkok, Thailand",
        when: "2024",
        text: "At Chulalongkorn University, talking through the strengths, weaknesses, opportunities and threats of microbead regulations around the world.",
        photos: [
          { src: "bangkok-talk.jpg", thumb: "bangkok-talk-s.jpg", w: 750, h: 1000, alt: "Riya speaking into a microphone in a lecture hall, with a SWOT analysis slide on the screen", caption: "A SWOT look at microbead regulations." }
        ]
      },
      {
        title: "Next to the Goals",
        when: "",
        text: "Goal 12, responsible consumption and production, is the Sustainable Development Goal my microbead work lines up with.",
        photos: [
          { src: "sdg-goal-12.jpg", thumb: "sdg-goal-12-s.jpg", w: 750, h: 1000, alt: "Riya leaning on a stack of colourful boxes showing the UN Sustainable Development Goals", caption: "Leaning on Goal 12." }
        ]
      }
    ]
  },

  /* ----- Patents (status: "granted" or "pending") ----- */
  patents: {
    heading: "Patents",
    items: [
      { title: "A process for extracting high-purity cellulose from lignocellulosic biomass", status: "granted", text: "Indian Patent No. 596101, granted. With S. P. Devipriya. Applicant: CUSAT." },
      { title: "A biopolymer-based tricomposite microbead formulation using banana pseudostem-derived cellulose and orange peel powder for cosmetic applications", status: "pending", text: "Indian Patent Application No. 202641029260, published and under examination. With S. P. Devipriya. Applicant: CUSAT." }
    ]
  },

  skills: {
    heading: "Toolkit",
    items: [
      { group: "Laboratory", text: "Microplastic extraction (wet peroxidation, density separation), optical and fluorescence microscopy, FTIR spectroscopy, Open Specy, ImageJ, analysis of water, soil and sediment samples" },
      { group: "Quantitative and social science", text: "Structural equation modelling (SPSS AMOS), time-series modelling (ARIMA, ETS), gradient boosting, survey design and validation, mixed methods, structured interviews" },
      { group: "Policy", text: "PMC Index, regulatory framework analysis, policy brief writing, sustainability disclosure analysis (GRI, BRSR)" },
      { group: "Software", text: "Python (Jupyter), R, SPSS, QGIS, NVivo, OriginLab, GraphPad Prism, Zotero, Mendeley, MS Office, Canva" }
    ]
  },

  contact: {
    heading: "Say hello",
    lead: "I’m happy to talk about plastics policy, behaviour research, green materials, science communication, or a research collaboration. Email is the quickest way to reach me."
  },

  footer: {
    copyright: "© 2026 Dr Riya Kumbukattu Alex, also published as Riya K. Alex"
  }
};
