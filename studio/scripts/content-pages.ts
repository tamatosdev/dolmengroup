import { image, video, type SeedDocument } from "./content-helpers";

const ISLAMABAD_HERO = "Dolmen City Islamabad page/web/hero-updated-2.jpg";

const stat = (value: string, title: string, text: string) => ({ _type: "stat", value, title, text });
const card = (title: string, caption: string, link: string, file: string) => ({
  _type: "developmentCard",
  title,
  caption,
  link,
  image: image(file),
});
const milestone = (year: string, title: string, caption: string, link: string, file: string) => ({
  _type: "milestone",
  year,
  title,
  caption,
  link,
  image: image(`Our group page/web/${file}`),
});

const homePage: SeedDocument = {
  _id: "homePage",
  _type: "homePage",
  hero: {
    headingTop: "Building a Better",
    headingBottom: "Future",
    text: "For over 35 years, Dolmen Group has redefined Pakistan’s real estate landscape with landmark destinations.",
    video: video("dolmen-video-3.mp4"),
    poster: image("Dolmanmall-video-thumbnail.jpg"),
  },
  about: {
    heading: { text: "Where Life, Business\nand Cities Meet.", highlight: "Meet." },
    statement: "Redefining Spaces. Enriching Lives. Shaping Tomorrow.",
    text: "For over 35 years, Dolmen Group has redefined Pakistan's real estate landscape with landmark destinations.\n\nWe create vibrant spaces from retail and commercial developments to integrated destinations that bring people, businesses and communities together.",
    button: { label: "Discover Our Story", link: "/our-group/" },
    stats: [
      stat("10M+", "Sq Ft. of Project Portfolio", "Across landmark retail, commercial, residential and mixed-use destinations."),
      stat("35M+", "Annual Visitors", "Across flagship retail malls and integrated commercial destinations."),
      stat("35+", "Years of Excellence", "Shaping Pakistan's real estate landscape with landmark retail and mixed-use projects."),
      stat("500+", "Retail Stores & Commercial Offices", "Home to leading international and top Pakistani local brands."),
      stat("2000+", "Working Professionals", "Dedicated team of experts driving growth & delivering excellence across developments."),
    ],
  },
  latestDevelopments: {
    heading: "Latest Developments",
    slides: [
      {
        _type: "developmentSlide",
        title: "Grove Residency Karachi",
        link: "/the-grove-residency/",
        image: image("grove-project-image.jpg"),
      },
      {
        _type: "developmentSlide",
        title: "Dolmen City Islamabad",
        link: "/dolmen-city-islamabad/",
        image: image(ISLAMABAD_HERO),
        imageFocus: "upperLeft",
        shaded: true,
      },
    ],
  },
  featuredDevelopments: {
    heading: "Featured Developments",
    cards: [
      card("Dolmen City Islamabad", "RESORT STYLE LIVING", "/dolmen-city-islamabad/", "Dolmen City Islamabad page/web/card.jpg"),
      card("Dolmen Residences Islamabad", "CRAFTED FOR MODERN LIVING", "/dolmen-residences-islamabad/", "Dolmen Residencies Islamabad/web/hero.jpg"),
      card("Grove Residency", "A PLACE CALLED HOME", "/the-grove-residency/", "Featured Project/Grove Residency.jpg"),
      card("Dolmen Mall Lahore", "DESTINATION OF CHOICE", "/dolmen-mall-lahore/", "Featured Project/Dolmen Mall Lahore.jpg"),
      card("Sky Towers", "ELEVATED BUSINESS, REDEFINED", "/sky-towers/", "Featured Project/Sky Towers.jpg"),
      card("Corporate Office Block", "PRESTIGE IN EVERY DETAIL", "/corporate-office-block/", "Featured Project/Corporate Office Block.jpg"),
      card("Dolmen Mall Clifton", "REVOLUTIONIZING SHOPPING EXPERIENCE", "/dolmen-mall-clifton/", "Featured Project/Dolmen Mall Clifton.jpg"),
      card("Dolmen Mall Hyderi", "YOUR NEIGHBORHOOD MALL", "/dolmen-mall-hyderi/", "Featured Project/Dolmen Mall Hyderi.jpg"),
      card("The Harbour Front", "WHERE BUSINESS MEETS THE SEA", "/the-harbour-front/", "Featured Project/The Harbour Front.jpg"),
      card("Executive Tower", "THE ADDRESS OF DISTINCTION", "/executive-tower/", "Featured Project/Executive Tower.jpg"),
      card("Dolmen Mall Tariq Road", "AT THE HEART OF KARACHI", "/dolmen-mall-tariq-road/", "Featured Project/Dolmen Mall Tariq Road.jpg"),
    ],
  },
  careers: {
    heading: "Grow Your\nCareer At Dolmen",
    text: "Join a team that brings together diverse talent, ideas and perspectives to create meaningful places, experiences and opportunities that shape the future of our cities.",
    button: { label: "Explore Careers", link: "/career/" },
    background: image("places-section-bg.png"),
    photos: [
      image("career-image-1.png", "Team member working on a laptop in a bright workspace"),
      image("career-image-4.png", "Team member smiling while working on a laptop"),
      image("career-image-3.png", "Team member reviewing documents at a desk"),
      image("career-image-5.png", "Team meeting around a table with laptops"),
    ],
  },
  updatesHeading: { text: "The Latest\nfrom Dolmen.", highlight: "Dolmen." },
  seo: {
    title: "Dolmen Group",
    description:
      "For over 35 years, Dolmen Group has redefined Pakistan’s real estate landscape with landmark malls, offices and residences.",
  },
};

const ourGroupPage: SeedDocument = {
  _id: "ourGroupPage",
  _type: "ourGroupPage",
  heroImage: image("Our group page/web/hero-updated.jpg"),
  heroMobileImage: image("Our group page/web/hero-mobile.jpg"),
  heroTitle: "Dolmen Group — Building a Better Future",
  statement: {
    text: "From landmark developments to everyday experiences, we create spaces that bring people, businesses and communities together.",
    highlight: "communities together",
  },
  stripImages: [
    "rect-2",
    "frame-2147237406",
    "rect-4",
    "frame-2147237409",
    "rect-5",
    "rect-6",
    "frame-2147237401",
    "rect-7",
    "rect-8",
    "rect-9",
    "rect-10",
    "rect-11",
    "frame-2147237395",
    "rect-0",
    "rect-1",
  ].map((name) => image(`Our group page/web/strip/${name}.jpg`)),
  milestonesHeading: { text: "Milestones that shaped Dolmen", highlight: "Dolmen" },
  milestones: [
    milestone("2026", "Grove Residency", "A PLACE CALLED HOME", "/the-grove-residency/", "card-1.jpg"),
    milestone("2025", "Dolmen Mall Lahore", "DESTINATION OF CHOICE", "/dolmen-mall-lahore/", "card-3.jpg"),
    milestone("2020", "Sky Towers", "ELEVATED BUSINESS, REDEFINED", "/sky-towers/", "card-4.jpg"),
    milestone("2015", "Corporate Office Block", "PRESTIGE IN EVERY DETAIL", "/corporate-office-block/", "card-5.jpg"),
    milestone("2011", "Dolmen Mall Clifton", "REVOLUTIONIZING SHOPPING EXPERIENCE", "/dolmen-mall-clifton/", "card-6.jpg"),
    milestone("2008", "Dolmen Mall Hyderi", "YOUR NEIGHBORHOOD MALL", "/dolmen-mall-hyderi/", "card-7.jpg"),
    milestone("2008", "The Harbour Front", "WHERE BUSINESS MEETS THE SEA", "/the-harbour-front/", "card-8.jpg"),
    milestone("2006", "Executive Tower", "THE ADDRESS OF DISTINCTION", "/executive-tower/", "card-9.jpg"),
    milestone("2001", "Dolmen Mall Tariq Road", "AT THE HEART OF KARACHI", "/dolmen-mall-tariq-road/", "card-10.jpg"),
  ],
  impactHeading: { text: "Dolmen’s Impact", highlight: "Impact" },
  impacts: [
    {
      _type: "impactCard",
      icon: "building",
      title: "Empowering Businesses",
      text: "Creating world-class destinations that enable businesses to thrive, brands to grow and opportunities to emerge.",
    },
    {
      _type: "impactCard",
      icon: "people",
      title: "Enriching Lives",
      text: "Shaping meaningful experiences through spaces that bring people together and elevate everyday living.",
    },
    {
      _type: "impactCard",
      icon: "growth",
      title: "Building the Future",
      text: "Driving urban transformation, creating lasting economic value and setting new benchmarks for Pakistan’s real estate landscape.",
    },
  ],
  seo: {
    title: "Our Group | Dolmen Group",
    description:
      "From landmark developments to everyday experiences, Dolmen Group creates spaces that bring people, businesses and communities together.",
  },
};

const CAREER_TEXT =
  "Discover rewarding opportunities across Pakistan’s premier retail and commercial destinations. Grow your career with a legacy of excellence.";

const careerPage: SeedDocument = {
  _id: "careerPage",
  _type: "careerPage",
  hero: {
    category: "Careers",
    heading: "Build your Future\nwith us",
    text: CAREER_TEXT,
    image: image("career page/hero scetion image.png"),
    mobileImage: image("career page/mobile hero section image.jpg"),
    imageFocus: "top",
  },
  formImage: image("career page/form section image.jpg", "Sky Towers glass facades seen from below"),
  formMobileImage: image("career page/form section mobile image.jpg"),
  locations: ["Karachi", "Lahore", "Islamabad"],
  positions: [
    "HR & Talent",
    "Finance & Accounts",
    "Real Estate & Leasing",
    "Mall Operations",
    "Architecture & Design",
    "Project Management",
    "Marketing & PR",
  ],
  formFields: {
    nameLabel: "Name",
    namePlaceholder: "Insert your name",
    phoneLabel: "Phone Number",
    phonePlaceholder: "+92 333 000-0000",
    emailLabel: "Email",
    emailPlaceholder: "myemail@email.com",
    locationLabel: "Location",
    positionLabel: "What position are you applying for?",
    resumeLabel: "Upload your Resume",
    uploadText: "Upload CV",
    uploadHint: "PDF, DOC, DOCX · Max 5 MB",
    coverLetterLabel: "Cover Letter",
    coverLetterPlaceholder: "Tell us about yourself and why you would like to join Dolmen Group...",
    button: "Submit Application",
  },
  discoverHeading: "Discover Your Next\nCareer Chapter",
  discoverText:
    "Join Pakistan’s leading real estate development and asset management organization. Dolmen Group offers dynamic career pathways across commercial, residential and retail developments. We empower driven professionals to lead transformative projects, grow within an innovative workplace and shape the benchmark of urban living.",
  areas: [
    {
      _type: "careerArea",
      icon: "building",
      title: "Real Estate & Development",
      text: "Shape premier architectural landmarks, manage large-scale construction projects and lead urban development initiatives from vision to completion.",
    },
    {
      _type: "careerArea",
      icon: "briefcase",
      title: "Corporate & Retail Management",
      text: "Drive operational excellence across our flagship retail centers, leasing operations, marketing, finance and corporate strategy.",
    },
  ],
  seo: { title: "Careers | Dolmen Group", description: CAREER_TEXT },
};

const contactPage: SeedDocument = {
  _id: "contactPage",
  _type: "contactPage",
  heading: "Connect with\nDolmen",
  text: "From landmark developments to everyday experiences, we create spaces that bring people, businesses and communities together.",
  image: image("contact-banner2.jpg"),
  formHeading: "Creating places that\nshape the way cities live",
  formText:
    "Whether you're looking to connect, explore opportunities, discuss partnerships or simply learn more, get in touch with our team and we will be happy to assist.",
  enquiries: [
    "Shopping Mall (Retail Outlets)",
    "Shopping Mall (Activation, Carts & Kiosks)",
    "Commercial Offices",
    "Residential Project",
    "General Queries",
  ],
  formFields: {
    nameLabel: "Name",
    namePlaceholder: "Insert your name",
    phoneLabel: "Phone Number",
    phonePlaceholder: "+92 333 000-0000",
    emailLabel: "Email",
    emailPlaceholder: "myemail@email.com",
    enquiryLabel: "What is your enquiry about?",
    messageLabel: "Message",
    messagePlaceholder: "Type your message...",
    button: "Send Message",
  },
  seo: {
    title: "Contact | Dolmen Group",
    description:
      "Connect with Dolmen Group. From landmark developments to everyday experiences, get in touch with our team.",
  },
};

export const pages = [homePage, ourGroupPage, careerPage, contactPage];
