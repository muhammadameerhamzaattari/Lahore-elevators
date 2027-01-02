const elevatorImages = {
  "passenger-elevators": "/images/passenger-elevator-installation-lahore.webp",
  "residential-elevators": "/images/home-lift-installation-lahore.webp",
  "commercial-elevators": "/images/commercial-elevator-installation-lahore.webp",
  "freight-goods-elevators": "/images/freight-goods-lift-installation-lahore.webp",
  "hospital-bed-elevators": "/images/hospital-bed-elevator-lahore.webp",
  "panoramic-glass-elevators": "/images/panoramic-capsule-elevator-lahore.webp",
  "hydraulic-elevators": "/images/hydraulic-elevator-lahore.webp",
  "mrl-elevators": "/images/mrl-elevator-machine-room-less-lahore.webp",
  "home-elevators": "/images/home-lift-villa-installation-lahore.webp",
};

const e = (slug, title, short, description, features, applications, relatedServices) => ({
  slug,
  title,
  short,
  description,
  features,
  applications,
  configurations: [],
  specs: [],
  relatedServices,
  image: elevatorImages[slug] || `/images/${slug}.webp`,
  published: true,
});

export const elevators = [
  e("passenger-elevators", "Passenger Elevators", "Everyday lifts that carry people between floors in apartments, offices and plazas.", "Passenger lifts are the most common lift type. They are planned around the number of floors and the number of people who use the building each day.", ["Smooth and quiet travel", "Easy-to-use buttons and display", "Choice of cabin finishing"], ["Apartments", "Offices", "Plazas"], ["passenger-elevators", "elevator-installation", "elevator-maintenance"]),
  e("residential-elevators", "Residential Elevators", "Comfortable lifts for houses, villas and apartment buildings.", "A residential lift makes every floor of your home easy to reach, especially for children, elderly family members and guests.", ["Compact planning", "Home-style cabin finishing", "Safe and simple operation"], ["Houses", "Villas", "Apartment buildings"], ["residential-elevators", "home-elevators", "elevator-installation"]),
  e("commercial-elevators", "Commercial Elevators", "Lifts for offices, banks, plazas and business centers.", "Commercial lifts handle many people every day. We help you choose a lift that matches your building traffic and style.", ["Built for daily use", "Professional appearance", "Maintenance support"], ["Offices", "Banks", "Plazas"], ["commercial-elevators", "elevator-maintenance", "elevator-modernization"]),
  e("freight-goods-elevators", "Freight / Goods Elevators", "Strong lifts for moving goods and heavy items.", "Goods lifts carry trolleys, boxes and equipment so workers do not need to use stairs.", ["Strong cabin design", "Wide doors", "Made for goods movement"], ["Warehouses", "Factories", "Markets"], ["freight-goods-elevators", "elevator-installation", "elevator-repair"]),
  e("hospital-bed-elevators", "Hospital / Bed Elevators", "Larger lifts that carry patient beds, staff and equipment.", "Hospital lifts need extra space and smooth travel so patients can be moved comfortably and safely.", ["Space for beds and trolleys", "Smooth starting and stopping", "Regular maintenance support"], ["Hospitals", "Clinics", "Care centers"], ["hospital-bed-elevators", "elevator-safety-inspection", "elevator-maintenance"]),
  e("panoramic-glass-elevators", "Panoramic / Glass Elevators", "Lifts with glass walls and a wide view.", "Glass lifts add light and style to malls, hotels and modern buildings, while giving riders a clear view.", ["Glass cabin walls", "Modern appearance", "Makes spaces feel open"], ["Shopping malls", "Hotels", "Modern homes"], ["panoramic-glass-elevators", "elevator-cabin-interior-design", "elevator-installation"]),
  e("hydraulic-elevators", "Hydraulic Elevators", "Lifts that use a hydraulic system, often for low-rise buildings.", "A hydraulic lift moves using fluid power and is often chosen for buildings with only a few floors.", ["Suitable for few floors", "Smooth movement", "Common for low-rise buildings"], ["Low-rise buildings", "Homes", "Workshops"], ["hydraulic-elevators", "elevator-installation", "elevator-maintenance"]),
  e("mrl-elevators", "Machine Room-Less (MRL) Elevators", "Modern lifts that do not need a separate machine room.", "MRL lifts place the machine inside the lift shaft, which saves space in the building plan.", ["Saves building space", "Modern design", "Good for new projects"], ["Apartments", "Offices", "Hotels"], ["machine-room-less-mrl-elevators", "elevator-installation", "elevator-design-consultation"]),
  e("home-elevators", "Home Elevators", "Compact lifts made for private homes.", "A home lift gives every family member easy access to all floors and adds comfort and value to your house.", ["Compact size", "Home-friendly design", "Easy for elderly users"], ["Private homes", "Villas", "Farmhouses"], ["home-elevators", "residential-elevators", "elevator-installation"]),
];