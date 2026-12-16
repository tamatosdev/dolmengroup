import { image, type SeedDocument } from "./content-helpers";

export const projects: SeedDocument[] = [
  {
    _id: "project-dolmen-city-karachi",
    _type: "project",
    name: "Dolmen City Karachi",
    slug: {
      _type: "slug",
      current: "dolmen-city-karachi",
    },
    hero: {
      category: "Community",
      heading: "Dolmen City\nKarachi",
      text: "A landmark destination where waterfront living meets modern business and lifestyle. Experience Karachi’s finest blend of retail, leisure and corporate excellence.",
      image: image("Dolmen City Karachi/hero section updated.jpg"),
      mobileImage: image("Dolmen City Karachi/mobile hero section image updated.jpg"),
      tinted: true,
    },
    intro: {
      layout: "photoBelow",
      heading: {
        text: "Waterfront Retail &\nBusiness Destination",
        highlight: "Destination",
      },
      text: "Dolmen City Karachi redefines waterfront luxury across 4.2 million sq. ft. of mixed-use development, featuring Pakistan’s first international-standard shopping mall (Dolmen Mall Clifton) for an unparalleled retail, dining and lifestyle experience.\n\nSeamlessly integrating retail with commerce, it serves as the country’s largest corporate hub, housing four premier office towers and a dedicated corporate block. It stands as South Asia’s first Real Estate Investment Trust (REIT) listed on the Pakistan Stock Exchange.",
      wideImage: image("Dolmen City Karachi/web/Waterfront Retail & Business Destination.jpg", "Dolmen City Karachi on the Clifton waterfront"),
    },
  },
  {
    _id: "project-dolmen-city-islamabad",
    _type: "project",
    name: "Dolmen City Islamabad",
    slug: {
      _type: "slug",
      current: "dolmen-city-islamabad",
    },
    hero: {
      category: "Residence",
      heading: "Dolmen City\nIslamabad",
      text: "Envisioned for the capital, Dolmen City Islamabad integrates retail, workspace and modern living in a single connected landmark.",
      image: image("Dolmen City Islamabad page/web/hero-updated-2.jpg"),
      mobileImage: image("Dolmen City Islamabad page/web/hero-mobile-updated.jpg"),
      imageFocus: "top",
      strongShade: true,
    },
    intro: {
      layout: "photosRight",
      heading: {
        text: "Islamabad’s New\nLuxury Standard",
        highlight: "Standard",
      },
      text: "Discover a sanctuary where architectural brilliance meets natural splendor. Dolmen City Islamabad redefines luxury, establishing a prestigious new standard for sophisticated living in the heart of the capital.\n\nNestled against a backdrop of breathtaking landscapes, this master-planned development seamlessly blends contemporary innovation with serene beauty. Every detail is meticulously crafted, offering world-class residential towers, corporate spaces and elite retail experiences designed for those who command the extraordinary.",
      button: {
        label: "Visit Website",
        link: "https://dci.com.pk/",
      },
      wideImage: image("Dolmen City Islamabad page/web/intro-wide.jpg", "Open-air retail street at Dolmen City Islamabad"),
      tallImage: image("Dolmen City Islamabad page/web/intro-tall.jpg", "Glass-roofed atrium at Dolmen City Islamabad"),
    },
    stats: [
      {
        _type: "stat",
        value: "2M+",
        title: "Sq. Ft. of Green Landscaping",
        text: "Expansive open green spaces designed to integrate nature with modern lifestyle amenities.",
      },
      {
        _type: "stat",
        value: "130+",
        title: "Acres of Land",
        text: "A sprawling master planned development built to redefine luxury urban living in Islamabad.",
      },
      {
        _type: "stat",
        value: "5KM",
        title: "Walking & Cycling Loop",
        text: "Landscaped outdoor pathways crafted for daily fitness, active lifestyles and green living.",
      },
    ],
    gallery: {
      heading: {
        text: "Inside Islamabad’s New Landmark",
        highlight: "Landmark",
      },
      slides: [
        {
          _type: "gallerySlide",
          title: "Ultimate Shopping Destination",
          image: image("Dolmen City Islamabad page/web/slider/Ultimate Shopping Destination.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Modern Living Redefined",
          image: image("Dolmen City Islamabad page/web/slider/Modern Living Redefined.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Open-Air Boulevard",
          image: image("Dolmen City Islamabad page/web/slider/Open-Air Boulevard.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Premium Corporate Offices",
          image: image("Dolmen City Islamabad page/web/slider/Premium Corporate Offices.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Private Recreational Club",
          image: image("Dolmen City Islamabad page/web/slider/Private Recreational Club.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Community Mosque",
          image: image("Dolmen City Islamabad page/web/slider/Community Mosque.jpg"),
        },
      ],
    },
  },
  {
    _id: "project-dolmen-mall-lahore",
    _type: "project",
    name: "Dolmen Mall Lahore",
    slug: {
      _type: "slug",
      current: "dolmen-mall-lahore",
    },
    hero: {
      category: "Malls",
      heading: "Dolmen Mall\nLahore",
      text: "Dolmen Mall Lahore brings shopping, dining and entertainment together in a landmark destination designed for the city.",
      image: image("Dolmen Mall lahore page/hero section updated.jpg"),
      mobileImage: image("Dolmen Mall lahore page/mobile hero section image.jpg"),
    },
    intro: {
      layout: "photosLeft",
      heading: {
        text: "Redefining Retail\nExperience",
        highlight: "Experience",
      },
      text: "Dolmen Mall Lahore is Pakistan’s premier shopping and entertainment destination. Spanning an impressive 2.1 million square feet, this world-class lifestyle hub flawlessly blends modern architecture with top-tier amenities.\n\nWith over 13 million annual visitors, it stands as the ultimate retail epicenter for Lahore and the wider Punjab region. Here, you can discover an unparalleled mix of local and international brands designed to elevate the city’s lifestyle, all spread across three stunning levels and nearly 800,000 square feet of dynamic retail space.",
      wideImage: image("Dolmen Mall lahore page/Redefining Retail Experience/image 1335.jpg", "Skylit atrium inside Dolmen Mall Lahore"),
      tallImage: image("Dolmen Mall lahore page/Redefining Retail Experience/image 1336.png", "Sculptural column and restaurants inside Dolmen Mall Lahore"),
    },
    stats: [
      {
        _type: "stat",
        value: "2M+",
        title: "Sq. Ft. Total Built-up Area",
        text: "A landmark retail destination designed to bring shopping, leisure and lifestyle together.",
      },
      {
        _type: "stat",
        value: "800K",
        title: "Sq. Ft. Leasable Area",
        text: "Expansive retail spaces offering brands room to connect with their customers.",
      },
      {
        _type: "stat",
        value: "13M+",
        title: "Annual Visitors",
        text: "Welcoming millions of visitors to an engaging shopping and lifestyle experience.",
      },
      {
        _type: "stat",
        value: "290+",
        title: "Retail, Dining & Entertainment Outlets",
        text: "A diverse mix of shopping, dining and entertainment experiences under one roof.",
      },
    ],
    gallery: {
      heading: {
        text: "Where Every Experience\nComes Together",
        highlight: "Together",
      },
      slides: [
        {
          _type: "gallerySlide",
          title: "Elevated Dining Experience",
          image: image("Dolmen Mall lahore page/Elevated Dining Experience/Elevated Dining Experience.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Family Entertainment",
          image: image("Dolmen Mall lahore page/Elevated Dining Experience/slider.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Premium Retail Galleries",
          image: image("Dolmen Mall lahore page/Elevated Dining Experience/slider 3.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Skylit Grand Ceiling",
          image: image("Dolmen Mall lahore page/Elevated Dining Experience/slider 4.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Iconic Architecture",
          image: image("Dolmen Mall lahore page/hero section image.jpg"),
        },
      ],
    },
  },
  {
    _id: "project-dolmen-mall-clifton",
    _type: "project",
    name: "Dolmen Mall Clifton",
    slug: {
      _type: "slug",
      current: "dolmen-mall-clifton",
    },
    hero: {
      category: "Malls",
      heading: "Dolmen Mall\nClifton",
      text: "Dolmen Mall Clifton brings shopping, dining and entertainment together in a landmark destination on Karachi’s vibrant waterfront.",
      image: image("Dolmen Mall Clifton page/hero section.jpg"),
      mobileImage: image("Dolmen Mall Clifton page/mobile hero section updated.jpg"),
    },
    intro: {
      layout: "photosLeft",
      heading: {
        text: "Pakistan’s Pioneering\nShopping Destination",
        highlight: "Destination",
      },
      text: "Dolmen Mall Clifton is Pakistan’s pioneering flagship international-standard shopping destination, redefining the country’s retail experience.\n\nBringing together leading local and global brands, dining, entertainment and lifestyle experiences, it offers something for everyone. A landmark destination that continues to set new benchmarks for modern retail in Pakistan.",
      wideImage: image("Dolmen Mall Clifton page/Pakistan’s Pioneering Shopping Destination /image 1335 (4).jpg", "Dolmen Mall Clifton"),
      tallImage: image("Dolmen Mall Clifton page/Pakistan’s Pioneering Shopping Destination /image 1336 (4).jpg", "Dolmen Mall Clifton"),
    },
    stats: [
      {
        _type: "stat",
        value: "2011",
        title: "Operational Since",
        text: "Pakistan’s premier shopping destination setting the benchmark for retail and lifestyle experiences.",
      },
      {
        _type: "stat",
        value: "2.1M+",
        title: "Sq. Ft. Total Built Up Area",
        text: "An expansive architectural landmark featuring world class infrastructure and high capacity retail space.",
      },
      {
        _type: "stat",
        value: "175+",
        title: "Brands & Outlets",
        text: "A curated mix of international and top local retail, dining and entertainment offerings.",
      },
    ],
    gallery: {
      heading: {
        text: "Shop, Dine and Unwind",
        highlight: "Unwind",
      },
      slides: [
        {
          _type: "gallerySlide",
          title: "Iconic Mall Architecture",
          image: image("Dolmen Mall Clifton page/Elevated Dining Experience/Iconic Mall Architecture.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "A World of Shopping",
          image: image("Dolmen Mall Clifton page/Elevated Dining Experience/A World of Shopping.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Vibrant Dining Experience",
          image: image("Dolmen Mall Clifton page/Elevated Dining Experience/Vibrant Dining Experience.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "A Landmark Destination",
          image: image("Dolmen Mall Clifton page/Elevated Dining Experience/A Landmark Destination.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Iconic Exterior View",
          image: image("Dolmen Mall Clifton page/Elevated Dining Experience/Iconic Exterior View.jpg"),
        },
      ],
    },
  },
  {
    _id: "project-dolmen-mall-tariq-road",
    _type: "project",
    name: "Dolmen Mall Tariq Road",
    slug: {
      _type: "slug",
      current: "dolmen-mall-tariq-road",
    },
    hero: {
      category: "Malls",
      heading: "Dolmen Mall\nTariq Road",
      text: "Dolmen Mall Tariq Road brings shopping, dining and family entertainment together in a familiar destination at Karachi’s heart.",
      image: image("Dolmen Mall Tariq Road/hero section tariq mall.jpg"),
      mobileImage: image("Dolmen Mall Tariq Road/mobile hero section image.jpg"),
    },
    intro: {
      layout: "photosLeft",
      heading: {
        text: "Reimagining Traditional\nRetail Elegance",
        highlight: "Elegance",
      },
      text: "Located in the heart of Karachi’s iconic Tariq Road, Dolmen Mall Tariq Road stands as a pioneer of modern retail in Pakistan.\n\nAs the country’s first organized indoor retail mall, it transformed the traditional shopping experience and set new benchmarks for the industry. Bringing together leading brands, convenience entertainment under one roof, it redefined the meaning of urban lifestyle. A timeless landmark that has become an integral part of Karachi’s vibrant retail landscape.",
      wideImage: image("Dolmen Mall Tariq Road/Reimagining Traditional Retail Elegance /image 1335 (6).jpg", "Dolmen Mall Tariq Road"),
      tallImage: image("Dolmen Mall Tariq Road/Reimagining Traditional Retail Elegance /image 1336 (6).jpg", "Dolmen Mall Tariq Road"),
    },
    stats: [
      {
        _type: "stat",
        value: "2001",
        title: "Operational Since",
        text: "A pioneer in modern shopping that introduced structured retail culture to Tariq Road.",
      },
      {
        _type: "stat",
        value: "500K",
        title: "Sq. Ft. Total Built Up Area",
        text: "A multi level commercial layout integrated seamlessly into Karachi’s premier shopping hub.",
      },
    ],
    gallery: {
      heading: {
        text: "Karachi Connects Here",
        highlight: "Karachi",
      },
      slides: [
        {
          _type: "gallerySlide",
          title: "Karachi Connects Here",
          image: image("Dolmen Mall Tariq Road/Karachi Connects Here .jpg"),
        },
      ],
      hideCaption: true,
    },
  },
  {
    _id: "project-dolmen-mall-hyderi",
    _type: "project",
    name: "Dolmen Mall Hyderi",
    slug: {
      _type: "slug",
      current: "dolmen-mall-hyderi",
    },
    hero: {
      category: "Malls",
      heading: "Dolmen Mall\nHyderi",
      text: "Dolmen Mall Hyderi brings shopping, dining and family entertainment together in a welcoming destination close to home.",
      image: image("Dolmen Mall Hyderi page/hero section hydery.jpg"),
      mobileImage: image("Dolmen Mall Hyderi page/mobile hero section image.jpg"),
    },
    intro: {
      layout: "photosRight",
      heading: {
        text: "Your Everyday\nNeighborhood Mall",
        highlight: "Neighborhood",
      },
      text: "Dolmen Mall Hyderi stands as a vibrant community destination in the heart of North Nazimabad. Bringing together retail, dining, entertainment and everyday essentials under one roof. Offering a convenient and welcoming experience for families and visitors of all generations. Your neighborhood mall, close to your heart.",
      wideImage: image("Dolmen Mall Hyderi page/Your Everyday Neighborhood Mall /image 1335 (5).jpg", "Dolmen Mall Hyderi"),
      tallImage: image("Dolmen Mall Hyderi page/Your Everyday Neighborhood Mall /image 1336 (5).jpg", "Dolmen Mall Hyderi"),
    },
    stats: [
      {
        _type: "stat",
        value: "2008",
        title: "Operational Since",
        text: "North Nazimabad’s first dedicated retail hub bringing quality shopping to northern Karachi.",
      },
      {
        _type: "stat",
        value: "50K+",
        title: "Sq. Ft. Total Built Up Area",
        text: "A compact and efficient commercial layout tailored for everyday neighborhood convenience.",
      },
    ],
    gallery: {
      heading: {
        text: "Everyday Joy, Shared Together",
        highlight: "Together",
      },
      slides: [
        {
          _type: "gallerySlide",
          title: "Dolmen Mall Hyderi",
          image: image("Dolmen Mall Hyderi page/Elevated Dining Experience/image 1341.jpg"),
        },
      ],
      hideCaption: true,
    },
  },
  {
    _id: "project-the-harbour-front",
    _type: "project",
    name: "The Harbour Front",
    slug: {
      _type: "slug",
      current: "the-harbour-front",
    },
    hero: {
      category: "Offices",
      heading: "The Harbour\nFront",
      text: "The Harbour Front is a modern, 19-story office tower developed by the Dolmen Group along the Clifton coastline in Karachi as part of the landmark Dolmen City Karachi.",
      image: image("Harbour Front page/hero section Harbour Front.jpg"),
      mobileImage: image("Harbour Front page/mobile hero section image.jpg"),
    },
    intro: {
      layout: "photosRight",
      heading: {
        text: "Prestigious Waterfront\nCorporate Offices",
        highlight: "Offices",
      },
      text: "Harbour Front stands as a prestigious corporate landmark, offering premium office spaces in a distinguished waterfront setting.\n\nDesigned for businesses that value excellence, sophistication and a prominent corporate identity. Combining contemporary architecture with thoughtfully planned spaces that inspire productivity and growth. A refined professional environment where convenience, functionality and elegance come together.",
      wideImage: image("Harbour Front page/Prestigious Waterfront Corporate Offices/image 1335 (11).jpg", "The Harbour Front"),
      tallImage: image("Harbour Front page/Prestigious Waterfront Corporate Offices/image 1336 (11).jpg", "The Harbour Front"),
    },
    stats: [
      {
        _type: "stat",
        value: "2008",
        title: "Operational Since",
        text: "A landmark waterfront corporate address offering stunning views and a prestigious business environment.",
      },
      {
        _type: "stat",
        value: "250K",
        title: "Sq. Ft. Gross Leasable Area",
        text: "Premium corporate real estate designed to cater to leading multinational and local enterprises.",
      },
      {
        _type: "stat",
        value: "19",
        title: "Executive Floors",
        text: "Advanced commercial infrastructure featuring high speed elevators, secure parking and complete backup systems.",
      },
    ],
    gallery: {
      heading: {
        text: "Prestigious Commercial Address",
        highlight: "Address",
      },
      slides: [
        {
          _type: "gallerySlide",
          title: "Executive Corporate Lounge",
          image: image("Harbour Front page/Prestigious Commercial Address/Executive Corporate Lounge.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Waterfront Views",
          image: image("Harbour Front page/Prestigious Commercial Address/Harbour front (3).jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Reception & Waiting Area",
          image: image("Harbour Front page/Prestigious Commercial Address/Harbour front (4).jpg"),
        },
      ],
    },
  },
  {
    _id: "project-sky-towers",
    _type: "project",
    name: "Sky Towers",
    slug: {
      _type: "slug",
      current: "sky-towers",
    },
    hero: {
      category: "Offices",
      heading: "Sky\nTowers",
      text: "Sky Towers brings contemporary workplaces and everyday convenience together in a connected business destination within Karachi’s Dolmen City.",
      image: image("Sky towers page/hero section Sky towers.jpg"),
      mobileImage: image("Sky towers page/mobile hero section image.jpg"),
    },
    intro: {
      layout: "photosLeft",
      heading: {
        text: "Elite Modern\nCorporate Facilities",
        highlight: "Facilities",
      },
      text: "Sky Towers stands as a landmark corporate address, redefining the modern business environment. Designed for forward-thinking enterprises seeking excellence, innovation and growth.\n\nA sophisticated workplace that inspires productivity, collaboration and ambition. An iconic development setting new benchmarks for corporate spaces in Karachi.",
      wideImage: image("Sky towers page/Architectural Skyline Landmark/image 1335 (10).jpg", "Sky Towers"),
      tallImage: image("Sky towers page/Architectural Skyline Landmark/image 1336 (10).jpg", "Sky Towers"),
    },
    stats: [
      {
        _type: "stat",
        value: "2020",
        title: "Operational Since",
        text: "A state of the art commercial complex setting a new standard for corporate towers in Karachi.",
      },
      {
        _type: "stat",
        value: "1.2M+",
        title: "Sq. Ft. Gross Leasable Area",
        text: "Unmatched commercial capacity providing high grade corporate office space for industry leaders.",
      },
      {
        _type: "stat",
        value: "35",
        title: "High Rise Floors Each",
        text: "Premium twin towers offering panoramic views, modern infrastructure and complete business facilities.",
      },
    ],
    gallery: {
      heading: {
        text: "Dynamic Professional Environment",
        highlight: "Environment",
      },
      slides: [
        {
          _type: "gallerySlide",
          title: "Architectural Skyline Landmark",
          image: image("Sky towers page/Dynamic Professional Environment/Sky towers (1).png"),
        },
        {
          _type: "gallerySlide",
          title: "Grand Entrance Plaza",
          image: image("Sky towers page/Dynamic Professional Environment/Sky towers (2).jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Secure Lobby Access",
          image: image("Sky towers page/Dynamic Professional Environment/Sky towers (3).jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Modern Business Lounge",
          image: image("Sky towers page/Dynamic Professional Environment/Sky towers (4).jpg"),
        },
      ],
    },
  },
  {
    _id: "project-corporate-office-block",
    _type: "project",
    name: "Corporate Office Block",
    slug: {
      _type: "slug",
      current: "corporate-office-block",
    },
    hero: {
      category: "Offices",
      heading: "Corporate Office\nBlock",
      text: "Corporate Office Block brings professional life and everyday convenience together in a connected workplace within Karachi’s Dolmen City.",
      image: image("Corporate Office Block/hero section.jpg"),
      mobileImage: image("Corporate Office Block/mobile hero section image.jpg"),
    },
    intro: {
      layout: "photosLeft",
      heading: {
        text: "Elevating Karachi’s\nCorporate Standard",
        highlight: "Standard",
      },
      text: "Corporate Office Block offers a distinguished business address within one of Karachi’s most established commercial destinations.\n\nFeaturing expansive office spaces designed to accommodate the evolving needs of modern enterprises. A professionally managed environment that brings together convenience, functionality and efficiency. A workplace where established businesses and emerging enterprises find the space to thrive.",
      wideImage: image("Corporate Office Block/Elevating Karachi’s Corporate Standard/image 1335 (2).jpg", "Corporate Office Block"),
      tallImage: image("Corporate Office Block/Elevating Karachi’s Corporate Standard/image 1336 (2).jpg", "Corporate Office Block"),
    },
    stats: [
      {
        _type: "stat",
        value: "2015",
        title: "Operational Since",
        text: "A premier commercial building designed to host leading corporate enterprises and businesses.",
      },
      {
        _type: "stat",
        value: "115K",
        title: "Sq. Ft. of Gross Leasable Area",
        text: "Expansive high grade office spaces built to support flexible layouts and corporate growth.",
      },
      {
        _type: "stat",
        value: "3",
        title: "Modern Office Floors",
        text: "Built to provide a secure and efficient workspace with complete professional management.",
      },
    ],
    gallery: {
      heading: {
        text: "Where Work Meets Lifestyle",
        highlight: "Lifestyle",
      },
      slides: [
        {
          _type: "gallerySlide",
          title: "Where Work Meets Lifestyle",
          image: image("Corporate Office Block/Where Work Meets Lifestyle .jpg"),
        },
      ],
      hideCaption: true,
    },
  },
  {
    _id: "project-executive-tower",
    _type: "project",
    name: "Executive Tower",
    slug: {
      _type: "slug",
      current: "executive-tower",
    },
    hero: {
      category: "Offices",
      heading: "Executive\nTowers",
      text: "Executive Tower brings business and ambition together in a distinctive corporate setting overlooking Karachi’s iconic Clifton waterfront.",
      image: image("Executive Tower page/hero section tower.jpg"),
      mobileImage: image("Executive Tower page/mobile hero section image.jpg"),
    },
    intro: {
      layout: "textOnly",
      heading: {
        text: "Prime Corporate\nBusiness Hub",
        highlight: "Hub",
      },
      text: "An established address for distinguished business. Set against the waterfront, Executive Tower offers a refined corporate environment where businesses benefit from connectivity, convenience and a prominent presence.",
    },
    stats: [
      {
        _type: "stat",
        value: "2006",
        title: "Operational Since",
        text: "A landmark corporate tower establishing a premium office address on the Clifton seafront.",
      },
      {
        _type: "stat",
        value: "175K",
        title: "Sq. Ft. Gross Leasable Area",
        text: "Expansive workspace designed to accommodate leading multinational and local corporations.",
      },
      {
        _type: "stat",
        value: "17",
        title: "Corporate Floors",
        text: "Modern commercial floors offering panoramic ocean views and complete corporate facilities.",
      },
    ],
    gallery: {
      heading: {
        text: "Modern Workspace Solutions",
        highlight: "Solutions",
      },
      slides: [
        {
          _type: "gallerySlide",
          title: "Modern Workspace Solutions",
          image: image("Executive Tower page/Modern Workspace Solutions.jpg"),
        },
      ],
      hideCaption: true,
    },
  },
  {
    _id: "project-the-grove-residency",
    _type: "project",
    name: "The Grove Residency",
    slug: {
      _type: "slug",
      current: "the-grove-residency",
    },
    hero: {
      category: "Residence",
      heading: "The Grove\nResidency",
      text: "Grove Residency brings contemporary living to life through thoughtfully designed spaces across three distinctive residential towers.",
      image: image("grove-project-image.jpg"),
      mobileImage: image("groove-page/mobile hero section image.jpg"),
    },
    intro: {
      layout: "photosRight",
      heading: {
        text: "Elevated Living at\nThe Grove Residency",
        highlight: "Residency",
      },
      text: "Dolmen Group’s latest residential development, Grove Residency, is a thoughtfully designed vertically gated community created by award-winning architect Arshad Shahid Abdulla.\n\nComprising three residential towers, the project features spacious all-corner apartments complemented by modern amenities. Residents enjoy access to an elevated landscaped garden, walking tracks and well-planned communal spaces including a gym, prayer rooms and children’s play areas. Designed for families seeking affordable quality living, Grove Residency offers a secure, well-connected community environment that truly feels like home.",
      button: {
        label: "Visit Website",
        link: "https://groveresidency.com/",
      },
      wideImage: image("groove-page/grove-1.jpg", "Furnished bedroom in a Grove Residency apartment"),
      tallImage: image("groove-page/grove-2.jpg", "Dining area in a Grove Residency apartment"),
    },
    stats: [
      {
        _type: "stat",
        value: "2026",
        title: "Operational Since",
        text: "A new destination for modern living, thoughtfully designed for tomorrow.",
      },
      {
        _type: "stat",
        value: "1M+",
        title: "Sq. Ft. Total Built-up Area",
        text: "Expansive spaces designed to bring comfort, convenience and community together.",
      },
      {
        _type: "stat",
        value: "3",
        title: "Residential Towers",
        text: "Three distinctive towers offering a new perspective on contemporary living.",
      },
    ],
    gallery: {
      heading: {
        text: "Life at The Grove",
        highlight: "Grove",
      },
      slides: [
        {
          _type: "gallerySlide",
          title: "Modern Spacious Living",
          image: image("groove-page/Modern Spacious Living.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Elevated Terrace Garden",
          image: image("groove-page/Elevated Terrace Garden.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Elevated Dining Experience",
          image: image("groove-page/Elevated Dining Experience.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Welcoming Resident Lobby",
          image: image("groove-page/Welcoming Resident Lobby.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Dedicated Prayer Hall",
          image: image("groove-page/Dedicated Prayer Hall.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Kids Fun & Play Area",
          image: image("groove-page/Kids Fun & Play Area.jpg"),
        },
      ],
    },
  },
  {
    _id: "project-dolmen-residences-islamabad",
    _type: "project",
    name: "Dolmen Residences Islamabad",
    slug: {
      _type: "slug",
      current: "dolmen-residences-islamabad",
    },
    hero: {
      category: "Community",
      heading: "Dolmen Residences\nIslamabad",
      text: "A contemporary residential sanctuary blending lush green landscapes with modern urban living. Experience Islamabad’s finest balance of comfort, community and architectural elegance.",
      image: image("Dolmen Residencies Islamabad/web/hero.jpg"),
      mobileImage: image("Dolmen Residencies Islamabad/web/hero-mobile.jpg"),
      imageFocus: "top",
      mobileImageFocus: "top",
      tinted: true,
      strongShade: true,
      lightShadeRight: true,
    },
    intro: {
      layout: "photosRight",
      heading: {
        text: "Elevated Urban Living\nin Islamabad",
        highlight: "Islamabad",
      },
      text: "The Residences at Dolmen City Islamabad offer a premium gated lifestyle, with the residential towers masterfully arranged in elegant architectural rings around a grand central park. This innovative layout balances a private sanctuary with vibrant community living, ensuring every modern apartment enjoys sweeping vistas of a vast, open green heart.\n\nThis beautifully landscaped private central park brings natural serenity into everyday urban life. Integrated pathways, soothing water features, amphitheatre style and casual seating spaces transform this elevated oasis into a premier destination for relaxation, social connection and wellness.\n\nEnsuring absolute peace of mind, the entire neighbourhood is embedded within a highly safe and secure environment. It is a carefree haven where families can freely explore expansive parklands, seamlessly blending modern design, nature and top-tier safety.",
      button: {
        label: "Visit Website",
        link: "https://dci.com.pk/",
      },
      wideImage: image("Dolmen Residencies Islamabad/web/intro-wide.jpg", "Living room in an apartment at Dolmen Residences Islamabad"),
      tallImage: image("Dolmen Residencies Islamabad/web/intro-tall.jpg", "Residential towers around the central park at Dolmen Residences Islamabad"),
    },
    stats: [
      {
        _type: "stat",
        value: "350,000+",
        title: "Sq. Ft. of Private Central Parks",
        text: "Expansive landscaped gardens, fountains and scenic walking trails reserved exclusively for residents.",
      },
      {
        _type: "stat",
        value: "4 Apartment Floor",
        title: "All Corner Residential Layouts",
        text: "Every apartment is designed as a corner unit, maximizing natural daylight, cross-ventilation and uninterrupted panoramic views.",
      },
    ],
    gallery: {
      heading: {
        text: "Modern Living Redefined",
        highlight: "Redefined",
      },
      slides: [
        {
          _type: "gallerySlide",
          title: "Grand Entrance Lobby",
          image: image("Dolmen Residencies Islamabad/web/slider/Grand Entrance Lobby.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Spacious Bedrooms",
          image: image("Dolmen Residencies Islamabad/web/slider/Spacious Bedrooms.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Residents Café Lounge",
          image: image("Dolmen Residencies Islamabad/web/slider/Residents Cafe Lounge.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Elevated Terrace Garden",
          image: image("Dolmen Residencies Islamabad/web/slider/Elevated Terrace Garden.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Curated Public Spaces",
          image: image("Dolmen Residencies Islamabad/web/slider/Curated Public Spaces.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Steps Turn into Memories",
          image: image("Dolmen Residencies Islamabad/web/slider/Steps Turn into Memories.jpg"),
        },
      ],
    },
  },
  {
    _id: "project-sindbads-wonderland",
    _type: "project",
    name: "Sindbad’s Wonderland",
    slug: {
      _type: "slug",
      current: "sindbads-wonderland",
    },
    hero: {
      category: "Entertainment",
      heading: "Sindbad’s\nWonderland",
      text: "Sindbad’s Wonderland brings play, discovery and family excitement together in a lively destination made for shared adventures.",
      image: image("Sindbad/hero section Sindbad.jpg"),
      mobileImage: image("Sindbad/mobile hero section image.jpg"),
    },
    intro: {
      layout: "photosRight",
      heading: {
        text: "Ultimate Family\nEntertainment Zone",
        highlight: "Entertainment",
      },
      text: "Sindbad stands as an iconic name in family entertainment, creating joyful experiences for generations. Bringing families together through unforgettable moments of laughter, happiness and connection. For millions, Sindbad is more than entertainment; it is a cherished part of growing up.\n\nA timeless legacy of memories that continues to inspire joy in every generation.",
      wideImage: image("Sindbad/Ultimate Family Entertainment Zone/image 1335 (9).jpg", "Sindbad’s Wonderland"),
      tallImage: image("Sindbad/Ultimate Family Entertainment Zone/image 1336 (9).jpg", "Sindbad’s Wonderland"),
    },
    stats: [
      {
        _type: "stat",
        value: "1991",
        title: "Operational Since",
        text: "A trusted family entertainment brand delivering fun and recreational activities alongside the mall opening.",
      },
      {
        _type: "stat",
        value: "3",
        title: "Major Cities",
        text: "Operating premier family recreation destinations across Karachi, Lahore and Faisalabad.",
      },
    ],
    gallery: {
      heading: {
        text: "Immersive Adventure Experience",
        highlight: "Experience",
      },
      slides: [
        {
          _type: "gallerySlide",
          title: "Indoor Amusement & Play Arena",
          image: image("Sindbad/Immersive Adventure Experience/Sindbad (3).jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Soft Play Zone",
          image: image("Sindbad/Immersive Adventure Experience/Sindbad (4).jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Sindbad’s Wonderland Entrance",
          image: image("Sindbad/Immersive Adventure Experience/Sindbad (2).jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Family Entertainment Zone",
          image: image("Sindbad/Immersive Adventure Experience/web/Family Entertainment Zone.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Arcade Gaming Experience",
          image: image("Sindbad/Immersive Adventure Experience/web/Arcade Gaming Experience.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Immersive Entertainment Zone",
          image: image("Sindbad/Immersive Adventure Experience/web/Immersive Entertainment Zone.jpg"),
        },
      ],
    },
  },
  {
    _id: "project-giordano",
    _type: "project",
    name: "Giordano",
    slug: {
      _type: "slug",
      current: "giordano",
    },
    hero: {
      category: "Retail",
      heading: "Giordano",
      text: "Giordano brings international style and everyday comfort together through versatile essentials designed for modern wardrobes and relaxed living.",
      image: image("Giordano/hero section Giordano.jpg"),
      mobileImage: image("Giordano/mobile hero section image.jpg"),
      imageFocus: "top",
    },
    intro: {
      layout: "textOnly",
      heading: {
        text: "Timeless Global\nFashion Standard",
        highlight: "Standard",
      },
      text: "Giordano brings a world of premium international fashion to Pakistan, combining timeless style with exceptional quality. Renowned for its superior craftsmanship, contemporary designs and effortless everyday elegance. Offering versatile collections that reflect comfort, sophistication and modern lifestyles.\n\nThrough Dolmen, Giordano continues to bring its globally recognized fashion experience to customers across Pakistan.",
    },
    stats: [
      {
        _type: "stat",
        value: "2013",
        title: "Operational Since in Pakistan",
        text: "Bringing contemporary global fashion to Pakistani shoppers through accessible, everyday style.",
      },
      {
        _type: "stat",
        value: "1800+",
        title: "Global Stores",
        text: "Maintaining a strong international retail network providing versatile everyday casual wear.",
      },
      {
        _type: "stat",
        value: "30+",
        title: "Countries Worldwide",
        text: "Delivering accessible fashion essentials across Asia, the Middle East and global markets.",
      },
    ],
    gallery: {
      heading: {
        text: "The Giordano Experience",
        highlight: "Experience",
      },
      slides: [
        {
          _type: "gallerySlide",
          title: "The Giordano Experience",
          image: image("Giordano/The Giordano Experience.jpg"),
        },
      ],
      hideCaption: true,
      phoneFocus: "left",
    },
  },
  {
    _id: "project-bala-bala",
    _type: "project",
    name: "Bala Bala",
    slug: {
      _type: "slug",
      current: "bala-bala",
    },
    hero: {
      category: "Retail",
      heading: "Bala Bala",
      text: "Balabala brings playful style and everyday comfort together in colourful collections designed for growing personalities and little adventures.",
      image: image("Bala bala page/hero section.jpg"),
      mobileImage: image("Bala bala page/mobile hero section image.jpg"),
      imageFocus: "top",
    },
    intro: {
      layout: "photosLeft",
      heading: {
        text: "Big Style for\nLittle Adventures",
        highlight: "Adventures",
      },
      text: "Bala Bala brings a fresh world of international children’s fashion to Pakistan. Renowned for its premium quality, playful designs and contemporary styles for children of all ages. Offering thoughtfully designed collections that reflect the joy, energy and individuality of young generations.\n\nThrough Dolmen, Bala Bala introduces a vibrant shopping experience for children and families across Pakistan.",
      wideImage: image("Bala bala page/Big Style for Little Adventures/image 1335 (1).jpg", "Bala Bala"),
      tallImage: image("Bala bala page/Big Style for Little Adventures/image 1336 (1).jpg", "Bala Bala"),
    },
    stats: [
      {
        _type: "stat",
        value: "2026",
        title: "Operational since in Pakistan",
        text: "Delivering award winning design and durable fashion crafted for active everyday play.",
      },
      {
        _type: "stat",
        value: "4800+",
        title: "Global Retail Stores",
        text: "A premier international kidswear brand with an extensive retail footprint across global markets.",
      },
      {
        _type: "stat",
        value: "18",
        title: "Countries & Regions",
        text: "Serving families worldwide with high quality, functional apparel engineered for growing children.",
      },
    ],
    gallery: {
      heading: {
        text: "A New Home for Kids’ Fashion",
        highlight: "Fashion",
      },
      slides: [
        {
          _type: "gallerySlide",
          title: "Kids’ Fashion Flagship",
          image: image("Bala bala page/A New Home for Kids’ Fashion scetion.png"),
        },
        {
          _type: "gallerySlide",
          title: "Playful Collections",
          image: image("Bala bala page/Big Style for Little Adventures/image 1336 (1).jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Bala Bala Store",
          image: image("Bala bala page/Big Style for Little Adventures/image 1335 (1).jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Bala Bala Storefront",
          image: image("Bala bala page/hero section.jpg"),
        },
        {
          _type: "gallerySlide",
          title: "Bala Bala Lahore Branch",
          image: image("Bala bala page/Bala Bala Lahore Branch.jpg"),
        },
      ],
    },
  },
];
