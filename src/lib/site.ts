/**
 * All content below is taken from the original UK Mall website (https://ukmall.pk).
 * Images live in /public/assets and are the original photographs, migrated by
 * `npm run assets` (scripts/migrate-assets.mjs).
 */

export const site = {
  name: "UK Mall",
  fullName: "UK Mall Quetta",
  url: "https://ukmall.pk",
  title: "UK Mall Quetta – Largest Shopping Mall in Pakistan",
  description:
    "The most visited retail mall in Quetta is UK Mall, with more than 200 stores of both local and foreign brands, an entertainment area and a food court.",
  tagline: "Excellent space for your next shop",
  address: "UK Mall, Hali Rd, Quetta, Balochistan 87300",
  phone: "081 4166424",
  phoneHref: "tel:+92814166424",
  email: "info@ukmall.pk",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3448.2131929530924!2d67.0136709!3d30.202462099999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ed2de319c4c380f%3A0x8a34df283f5aa3bf!2sJan%20Mall!5e0!3m2!1sen!2s!4v1739182787242!5m2!1sen!2s",
  mapLink: "https://www.google.com/maps/search/?api=1&query=30.2024621,67.0136709",
  social: {
    facebook: "https://www.facebook.com/share/1D9Wj3Fjh4/",
    instagram: "https://www.instagram.com/janmallquetta/?hl=en",
  },
  hours: {
    label: "Summer Timing",
    rows: [
      { days: "Saturday – Thursday", time: "11:00 AM – 10:00 PM" },
      { days: "Friday", time: "3:00 PM – 10:00 PM" },
    ],
  },
  logo: "/assets/brand/ukmall-umer-logo.png",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Services & Amenities", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact-us" },
];

export const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "FAQ's", href: "/faqs" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

export const photos = {
  heroVideo: "/assets/video/ukmall-home.mp4",
  exterior: "/assets/photos/ukmall-exterior.png",
  shoppingCenter: "/assets/photos/ukmall-shopping-center.jpeg",
  inner: "/assets/photos/ukmall-inner.png",
  pattern: "/assets/photos/pattern.png",
};

/** Original "UK Mall Information" / "About UK Mall" copy */
export const intro =
  "The most visited retail mall in Quetta is UK Mall, which receives millions of tourists annually. This makes it the best shopping center in Quetta. The largest shopping mall in Quetta UK Mall, which has more than 200 stores of both local and foreign brands.";

export const aboutParagraphs = [
  intro +
    " The vibrant company organization Nazar Group is committed to delivering innovation and attaining superior results. We fulfill our commitments and uphold our word.",
  "Welcome to Quetta, the biggest city in Baluchistan, the safest destination to shop, dine, and have fun. A team of highly qualified local and international experts designed UK Mall, a state-of-the-art shopping complex with more than 200 domestic and international brands, an entertainment area, and a food court, all in compliance with international standards.",
];

export const stats = [
  { value: 200, suffix: "+", label: "Local & international brand stores" },
  { text: "Millions", label: "Visitors welcomed every year" },
  { value: 7, suffix: "", label: "Days a week, open for you" },
  { value: 1, suffix: "", label: "Roof for shopping, dining & entertainment" },
];

/** Original home-page "Services & Amenities" pillars with their original icons */
export const amenities = [
  { title: "Smart Living", icon: "/assets/icons/amenity-1.png" },
  { title: "Eco Construction", icon: "/assets/icons/amenity-2.png" },
  { title: "Human in Mind", icon: "/assets/icons/amenity-3.png" },
  { title: "Attractive Location", icon: "/assets/icons/amenity-4.png" },
  { title: "Modern Technology", icon: "/assets/icons/amenity-5.png" },
  { title: "Awarded Design", icon: "/assets/icons/amenity-6.png" },
];

/** Home-page "Browse Brands" images (original) */
export const brandImages = [11, 21, 31, 41, 51, 61, 71, 81, 91, 101, 111, 121, 131, 141, 151, 171, 181].map(
  (n) => `/assets/brands/brand-${n}.png`
);

/** Original UK Mall gallery photographs */
export const gallery = [
  12, 13, 22, 23, 32, 33, 34, 42, 43, 45, 46, 52, 53, 54, 55, 56, 62, 63, 71, 82, 92, 102, 112, 113, 114, 122, 123,
  124, 132, 141, 151, 172, 182, 183,
].map((n) => ({ src: `/assets/gallery/ukmall-${n}.png`, alt: `UK Mall Quetta – photo ${n}` }));

/** Original customer reviews, reproduced verbatim */
export const testimonials = [
  { name: "King Khan", quote: "Nice mall but limited brands outlets...Good parking facility though..." },
  { name: "Mj Enterprise", quote: "New shopping centre well structured. Branded cloths and other wearing items" },
  {
    name: "Akram khosa",
    quote:
      "Its a good mall for shopping under one roof, you can shop, clothes male & female both, branded and local both, carpets for your home, along with decorative items. Grocery super store is also inside the mall premises. Kids shops are also there. Some watch, mobile outlet are also present in the mall, the upper portion is reserved for the food court.",
  },
  { name: "naveed Mhasni", quote: "Nice mall for shopping but some brands are still unavailable or may be off." },
  {
    name: "Talha Ata",
    quote:
      "UK mall is the best mall in quetta, Pakistan.Every type of brand,children entertainment activities are there and best fast food stalls are there.But behind every good thing there is a crudeness.Its staff is so hoggish and immanner",
  },
  {
    name: "Farooq Soomro",
    quote:
      "UK mall is going to be the one of the best Shopping mall of Quetta city. The way it was built and the facilities inside the mall is awesome. The prices, products , range and the assessment is easy for customer and consumer to buy their products. It is recommended to visit and enjoy shopping experience.",
  },
];

/** Original Services page content */
export type Service = {
  title: string;
  subtitle: string;
  body: string;
  bullets?: string[];
  icon: string;
};

export const servicesIntro = {
  title: "Our Services – Enhancing Your Shopping Experience",
  body: "At UK Mall, we’re committed to making your visit as convenient, enjoyable, and stress-free as possible. Explore our variety of services designed with you in mind.",
};

export const services: Service[] = [
  {
    title: "Customer Service Desk",
    subtitle: "Always Here to Help!",
    body: "Our dedicated Customer Service Desk is ready to assist with any questions or requests you may have. Whether you need directions, information on store hours, or help with lost and found, our friendly team is here to make your visit seamless.",
    icon: "Headset",
  },
  {
    title: "Free Wi-Fi",
    subtitle: "Stay Connected While You Shop",
    body: "Need to stay connected? We offer free high-speed Wi-Fi throughout the mall. Whether you’re checking emails, browsing the web, or updating your social media, you can stay online with ease.",
    icon: "Wifi",
  },
  {
    title: "Valet Parking",
    subtitle: "Convenience at Your Doorstep",
    body: "For ultimate convenience, enjoy our valet parking service. Drop off your car at the designated valet area, and we’ll take care of the rest. It’s a hassle-free way to start your shopping experience!",
    icon: "KeyRound",
  },
  {
    title: "Parking Information",
    subtitle: "Ample Parking Spaces",
    body: "We have plenty of parking available to ensure you have a smooth visit. Our parking lot includes:",
    bullets: [
      "Covered Parking for protection from the elements.",
      "Handicap Accessible Spaces close to mall entrances.",
      "Electric Vehicle Charging Stations to power up your electric car.",
    ],
    icon: "ParkingSquare",
  },
  {
    title: "Gift Cards",
    subtitle: "The Perfect Gift for Everyone",
    body: "Not sure what to get someone? A UK Mall gift card is the perfect solution! Available in various denominations, our gift cards can be used at any store or restaurant in the mall. Purchase your gift card online or at our Customer Service Desk.",
    icon: "Gift",
  },
  {
    title: "Loyalty Programs",
    subtitle: "Get Rewarded for Shopping",
    body: "Join our exclusive Loyalty Program to earn points every time you shop at UK Mall. Enjoy special member-only offers, discounts, and promotions throughout the year. Sign up today to start earning rewards!",
    icon: "Award",
  },
  {
    title: "Stroller Rentals",
    subtitle: "For a Comfortable Shopping Experience with Little Ones",
    body: "We offer free stroller rentals at the Customer Service Desk to make it easier for you to shop with young children. Just visit the desk, and we’ll provide you with a stroller to ensure a comfortable experience for you and your little ones.",
    icon: "Baby",
  },
  {
    title: "Family Services",
    subtitle: "Making Shopping Easy for Families",
    body: "We understand shopping with kids can be challenging, so we’ve designed our mall to be family-friendly. Our family services include:",
    bullets: [
      "Baby Changing Stations: Located in all restrooms.",
      "Nursing Rooms: Private, comfortable spaces for breastfeeding and pumping.",
      "Kids’ Play Area: A safe and fun space for children to play while parents relax.",
    ],
    icon: "Users",
  },
  {
    title: "Lost & Found",
    subtitle: "We’re Here to Help Recover Your Belongings",
    body: "If you’ve lost an item during your visit, our Lost & Found team is here to assist. Please visit the Customer Service Desk or contact us at 081 4166424 to report lost property.",
    icon: "Search",
  },
  {
    title: "Event Space Rentals",
    subtitle: "Host Your Next Event at UK Mall",
    body: "Looking for a venue to host an event? UK Mall offers versatile event space rentals for various occasions such as product launches, pop-up shops, corporate events, and private parties. Reach out to our Event Coordinator for more details and to reserve your space.",
    icon: "CalendarDays",
  },
  {
    title: "Mall Concierge Service",
    subtitle: "Your Personal Shopping Assistant",
    body: "Need a little help while shopping? Our Mall Concierge Service offers personalized assistance to help you find the perfect items, get the best deals, and make your experience unforgettable. Simply visit the Concierge Desk.",
    icon: "ConciergeBell",
  },
  {
    title: "ATM Machines & Currency Exchange",
    subtitle: "Convenient Financial Services",
    body: "We have ATMs located throughout the mall for your convenience. For international visitors, we also offer currency exchange services to make your visit smoother.",
    icon: "Banknote",
  },
  {
    title: "Accessibility Services",
    subtitle: "We Ensure Everyone Can Enjoy Their Visit",
    body: "We are committed to making our mall accessible for everyone, including individuals with disabilities. Our services include:",
    bullets: [
      "Wheelchair Rentals: Available at no charge from the Customer Service Desk.",
      "Elevators: Accessible throughout the mall for easy access to all levels.",
      "Ramps & Accessible Entrances: Convenient access for strollers and wheelchairs.",
    ],
    icon: "Accessibility",
  },
];

/** Original FAQ content */
export const faqs = [
  {
    q: "What is the UK Mall return policy?",
    a: "We want our customers to be happy, therefore we have a reasonable and accommodating return policy. For a complete refund or exchange, you can return the majority of things with the original receipt within a predetermined window of time (typically 30 days). For further information, feel free to visit our customer service desk or inquire with specific stores since there may be exceptions.",
  },
  {
    q: "Do you offer gift cards or gift-wrapping services?",
    a: "Sure! Gift cards come in a variety of values and are the ideal present for any occasion. Our helpful team may also expertly wrap your goods for a unique touch.",
  },
  {
    q: "Are there personal shopping or stylist services available?",
    a: "Some of our high-end stores may offer personalized shopping experiences or consultations with stylists. Inquire within the stores for details. We also have a directory of stylists and personal shoppers who operate independently within the mall and can be contacted directly.",
  },
  {
    q: "Can I find specific brands or stores at the mall?",
    a: "Of course! We have a wide variety of well-known and desirable brands in different categories. Browse our store directory and look for particular brands or stores by visiting our website or downloading our app.",
  },
  {
    q: "Does the mall host any art exhibitions or cultural events?",
    a: "More than just a place to shop, we want to be a thriving community center. We work with regional artists and groups to present a variety of art exhibits, cultural activities, and live performances all year round. Look for forthcoming events on our website or social media accounts.",
  },
  {
    q: "Is the mall accessible via public transportation?",
    a: "Eco-friendly commutes are encouraged! Numerous public transportation alternatives, including as buses and autos, provide easy access to the mall.",
  },
];
