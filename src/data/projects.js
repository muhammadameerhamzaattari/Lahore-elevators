const projectImages = {
  "glass-elevator-shopping-plaza": {
    main: "/images/glass-elevator-shopping-plaza-lahore-01.webp",
    gallery: [
      "/images/glass-elevator-shopping-plaza-lahore-02.webp",
      "/images/glass-elevator-shopping-plaza-lahore-03.webp",
      "/images/glass-elevator-shopping-plaza-lahore-04.webp",
      "/images/glass-elevator-shopping-plaza-lahore-05.webp",
      "/images/glass-elevator-shopping-plaza-lahore-06.webp",
      "/images/glass-elevator-shopping-plaza-lahore-07.webp",
    ],
  },
  "residential-lift-villa": {
    main: "/images/home-lift-villa-dha-lahore-01.webp",
    gallery: [
      "/images/home-lift-villa-dha-lahore-02.webp",
      "/images/home-lift-villa-dha-lahore-03.webp",
      "/images/home-lift-villa-dha-lahore-04.webp",
      "/images/home-lift-villa-dha-lahore-05.webp",
      "/images/home-lift-villa-dha-lahore-06.webp",
      "/images/home-lift-villa-dha-lahore-07.webp",
    ],
  },
  "hospital-bed-lift": {
    main: "/images/hospital-elevator-johar-town-lahore-01.webp",
    gallery: [
      "/images/hospital-elevator-johar-town-lahore-02.webp",
      "/images/hospital-elevator-johar-town-lahore-03.webp",
      "/images/hospital-elevator-johar-town-lahore-04.webp",
      "/images/hospital-elevator-johar-town-lahore-05.webp",
      "/images/hospital-elevator-johar-town-lahore-06.webp",
      "/images/hospital-elevator-johar-town-lahore-07.webp",
    ],
  },
  "office-tower-passenger-lifts": {
    main: "/images/passenger-elevator-plaza-gulberg-lahore-01.webp",
    gallery: [
      "/images/passenger-elevator-plaza-gulberg-lahore-02.webp",
      "/images/passenger-elevator-plaza-gulberg-lahore-03.webp",
      "/images/passenger-elevator-plaza-gulberg-lahore-04.webp",
      "/images/passenger-elevator-plaza-gulberg-lahore-05.webp",
      "/images/passenger-elevator-plaza-gulberg-lahore-06.webp",
      "/images/passenger-elevator-plaza-gulberg-lahore-07.webp",
    ],
  },
  "old-lift-modernization": {
    main: "/images/elevator-modernization-cabin-lahore-01.webp",
    gallery: [
      "/images/elevator-modernization-cabin-lahore-02.webp",
      "/images/elevator-modernization-cabin-lahore-03.webp",
      "/images/elevator-modernization-cabin-lahore-04.webp",
      "/images/elevator-modernization-cabin-lahore-05.webp",
      "/images/elevator-modernization-cabin-lahore-06.webp",
      "/images/elevator-modernization-cabin-lahore-07.webp",
    ],
  },
  "mall-escalators": {
    main: "/images/escalator-mall-lahore-01.webp",
    gallery: [
      "/images/escalator-mall-lahore-02.webp",
      "/images/escalator-mall-lahore-03.webp",
      "/images/escalator-mall-lahore-04.webp",
      "/images/escalator-mall-lahore-05.webp",
      "/images/escalator-mall-lahore-06.webp",
      "/images/escalator-mall-lahore-07.webp",
    ],
  },
};

const p = (slug, title, category, buildingType, elevatorType, location, date, short, description, work, featured = false) => {
  const imgs = projectImages[slug] || {
    main: `/images/${slug}-01.webp`,
    gallery: [],
  };

  return {
    slug,
    title,
    category,
    buildingType,
    elevatorType,
    location,
    date,
    short,
    description,
    work,
    featured,
    sample: true,
    published: true,
    clientName: "",
    technical: "",
    image: imgs.main,
    gallery: imgs.gallery.map((src, i) => ({
      src,
      alt: `${title} - photo ${i + 1}`,
    })),
  };
};

// DEMO projects (sample content). Replace them with your real projects in the admin panel.
export const projects = [
  p("glass-elevator-shopping-plaza", "Glass Elevator for a Shopping Plaza", "Glass Elevators", "Shopping plaza", "Panoramic / Glass Elevator", "Lahore, Punjab", "2025", "A glass lift that gives shoppers a clear view of the atrium.", "A panoramic lift planned for a busy plaza. The glass cabin brings light into the building and makes the entrance feel open.", ["Site survey", "Shaft preparation", "Installation", "Testing and handover"], true),
  p("residential-lift-villa", "Home Elevator for a Villa", "Residential Elevators", "Private villa", "Home Elevator", "Lahore, Punjab", "2025", "A compact home lift connecting all floors of a family villa.", "A quiet home lift installed so elderly family members can reach every floor without using stairs.", ["Planning", "Installation", "Cabin finishing", "Handover"], true),
  p("hospital-bed-lift", "Hospital Bed Elevator", "Hospital Elevators", "Hospital", "Hospital / Bed Elevator", "Islamabad", "2024", "A larger lift made for moving patient beds between floors.", "A hospital lift with enough space for beds and staff, planned for smooth and gentle travel.", ["Site survey", "Installation", "Safety checks", "Handover"], true),
  p("office-tower-passenger-lifts", "Passenger Lifts for an Office Building", "Commercial Elevators", "Office building", "Passenger Elevator", "Lahore, Punjab", "2024", "Passenger lifts for daily office traffic.", "A set of passenger lifts for an office building, chosen to suit the number of floors and daily visitors.", ["Design advice", "Installation", "Testing", "Maintenance setup"], true),
  p("old-lift-modernization", "Modernization of an Old Lift", "Modernization", "Apartment building", "Passenger Elevator", "Rawalpindi", "2024", "New controls and cabin finishing for an older lift.", "An older apartment lift was improved with newer parts and a fresh cabin look.", ["Inspection", "Parts upgrade", "Cabin renovation", "Testing"]),
  p("mall-escalators", "Escalators for a Shopping Mall", "Escalators", "Shopping mall", "Escalator", "Karachi", "2024", "Escalators that move shoppers smoothly between floors.", "Escalator installation for a mall, planned around the building layout and visitor flow.", ["Survey", "Installation", "Testing", "Handover"]),
];