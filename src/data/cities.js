// Cities where Lahore Elevators provides service
const cityImages = {
  lahore: "/images/lahore-city-skyline-elevators.webp",
  islamabad: "/images/islamabad-city-faisal-mosque-elevators.webp",
  karachi: "/images/karachi-city-skyline-elevators.webp",
  faisalabad: "/images/faisalabad-clock-tower-elevators.webp",
  gujranwala: "/images/gujranwala-city-elevators.webp",
  peshawar: "/images/peshawar-city-elevators.webp",
  quetta: "/images/quetta-city-elevators.webp",
  hyderabad: "/images/hyderabad-sindh-city-elevators.webp",
  abbottabad: "/images/abbottabad-city-elevators.webp",
};

const c = (slug, name, ur, region) => ({
  slug,
  name,
  ur,
  region,
  image: cityImages[slug] || `/images/${slug}-city-elevators.webp`,
});

export const cities = [
  c("lahore", "Lahore", "لاہور", "Punjab"),
  c("islamabad", "Islamabad", "اسلام آباد", "Islamabad Capital Territory"),
  c("karachi", "Karachi", "کراچی", "Sindh"),
  c("faisalabad", "Faisalabad", "فیصل آباد", "Punjab"),
  c("gujranwala", "Gujranwala", "گوجرانوالہ", "Punjab"),
  c("peshawar", "Peshawar", "پشاور", "Khyber Pakhtunkhwa"),
  c("quetta", "Quetta", "کوئٹہ", "Balochistan"),
  c("hyderabad", "Hyderabad", "حیدرآباد", "Sindh"),
  c("abbottabad", "Abbottabad", "ایبٹ آباد", "Khyber Pakhtunkhwa"),
];