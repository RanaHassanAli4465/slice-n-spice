export const site = {
  name: "Slice n' Spice",
  tagline: "Fresh • Delicious • Memorable",
  category: "Restaurant",
  rating: 4.8,
  reviewCount: 20,
  dining: "Dine-In Available",
  addressLines: ["C8FM+246", "Jamia Islamia Road", "Rahim Yar Khan", "Pakistan"],
  address: "C8FM+246, Jamia Islamia Road, Rahim Yar Khan, Pakistan",
  phone: "+92 314 0700707",
  phoneHref: "+923140700707",
  whatsapp: "923140700707",
  opensAt: "5:00 PM",
  opensAtLabel: "Opens at 5:00 PM",
  mapsEmbed:
    "https://www.google.com/maps?q=C8FM%2B246%20Jamia%20Islamia%20Road%20Rahim%20Yar%20Khan%20Pakistan&output=embed",
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=C8FM%2B246%20Jamia%20Islamia%20Road%20Rahim%20Yar%20Khan%20Pakistan",
  mapsShare:
    "https://www.google.com/maps/search/?api=1&query=C8FM%2B246%20Jamia%20Islamia%20Road%20Rahim%20Yar%20Khan%20Pakistan",
  email: "hello@slicenspice.com",
  socials: [
    { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
    { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
    { label: "TikTok", href: "https://tiktok.com", icon: "tiktok" },
    { label: "WhatsApp", href: "https://wa.me/923140700707", icon: "whatsapp" },
    { label: "Google Maps", href: "https://goo.gl/maps", icon: "map" },
  ],
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  tag?: string;
  popular?: boolean;
};

export type MenuCategory = {
  id: string;
  label: string;
  icon: string;
  items: MenuItem[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "bbq",
    label: "BBQ",
    icon: "🔥",
    items: [
      {
        id: "bbq-1",
        name: "Chicken Tikka",
        description: "Smoky charcoal chicken tikka, marinated in secret spices.",
        price: 950,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=75&auto=format&fit=crop",
        tag: "Signature",
        popular: true,
      },
      {
        id: "bbq-2",
        name: "Seekh Kabab",
        description: "Hand-rolled minced kababs grilled over open flame.",
        price: 850,
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=75&auto=format&fit=crop",
      },
      {
        id: "bbq-3",
        name: "Malai Boti",
        description: "Creamy chicken boti, tender and mildly spiced.",
        price: 1100,
        image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=800&q=75&auto=format&fit=crop",
        popular: true,
      },
      {
        id: "bbq-4",
        name: "BBQ Wings",
        description: "Char-grilled wings tossed in house BBQ glaze.",
        price: 700,
        image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=800&q=75&auto=format&fit=crop",
      },
    ],
  },
  {
    id: "burgers",
    label: "Burgers",
    icon: "🍔",
    items: [
      {
        id: "burger-1",
        name: "Zinger Burger",
        description: "Crispy chicken fillet, lettuce, creamy sauce in a toasted bun.",
        price: 650,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=75&auto=format&fit=crop",
        tag: "Most Loved",
        popular: true,
      },
      {
        id: "burger-2",
        name: "Beef Cheese Burger",
        description: "Juicy beef patty with melted cheddar and house sauce.",
        price: 750,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=75&auto=format&fit=crop",
      },
      {
        id: "burger-3",
        name: "Double Smash Burger",
        description: "Two smashed patties, caramelized onions, double cheese.",
        price: 950,
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=75&auto=format&fit=crop",
        popular: true,
      },
      {
        id: "burger-4",
        name: "Spicy Slice Burger",
        description: "Signature Slice n' Spice patty with jalapeño kick.",
        price: 700,
        image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&q=75&auto=format&fit=crop",
      },
    ],
  },
  {
    id: "tea",
    label: "Tea / Chai",
    icon: "🍵",
    items: [
      {
        id: "tea-1",
        name: "Doodh Patti",
        description: "Strong milk tea brewed the desi way.",
        price: 180,
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=75&auto=format&fit=crop",
        tag: "Must Try",
        popular: true,
      },
      {
        id: "tea-2",
        name: "Kashmiri Chai",
        description: "Pink, creamy, nutty — a true Rahim Yar Khan classic.",
        price: 220,
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800&q=75&auto=format&fit=crop",
        popular: true,
      },
      {
        id: "tea-3",
        name: "Karak Chai",
        description: "Bold karak tea with cardamom notes.",
        price: 150,
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=75&auto=format&fit=crop",
      },
      {
        id: "tea-4",
        name: "Green Tea",
        description: "Light and refreshing, served with a touch of mint.",
        price: 130,
        image: "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?w=800&q=75&auto=format&fit=crop",
      },
    ],
  },
  {
    id: "fastfood",
    label: "Fast Food",
    icon: "🍟",
    items: [
      {
        id: "ff-1",
        name: "Loaded Fries",
        description: "Crispy fries topped with cheese sauce and herbs.",
        price: 450,
        image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?w=800&q=75&auto=format&fit=crop",
        popular: true,
      },
      {
        id: "ff-2",
        name: "Chicken Roll",
        description: "Shawarma-style roll loaded with spicy chicken and salad.",
        price: 380,
        image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=75&auto=format&fit=crop",
      },
      {
        id: "ff-3",
        name: "Club Sandwich",
        description: "Triple-layer grilled sandwich with fries on the side.",
        price: 520,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800&q=75&auto=format&fit=crop",
      },
      {
        id: "ff-4",
        name: "French Fries",
        description: "Golden, crispy, and perfectly salted.",
        price: 250,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=75&auto=format&fit=crop",
      },
    ],
  },
  {
    id: "beverages",
    label: "Beverages",
    icon: "🥤",
    items: [
      {
        id: "bev-1",
        name: "Mint Margarita",
        description: "Fresh mint blended with lime and soda.",
        price: 320,
        image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&q=75&auto=format&fit=crop",
        tag: "Refreshing",
        popular: true,
      },
      {
        id: "bev-2",
        name: "Cold Drink",
        description: "Ice-cold fizzy drink of your choice.",
        price: 120,
        image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=800&q=75&auto=format&fit=crop",
      },
      {
        id: "bev-3",
        name: "Fresh Lime",
        description: "Classic sweet or salty fresh lime soda.",
        price: 150,
        image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=800&q=75&auto=format&fit=crop",
      },
      {
        id: "bev-4",
        name: "Lassi",
        description: "Thick creamy sweet lassi served chilled.",
        price: 280,
        image: "https://images.unsplash.com/photo-1553119408-0b634db3d189?w=800&q=75&auto=format&fit=crop",
      },
    ],
  },
  {
    id: "platters",
    label: "Family Platters",
    icon: "🍽️",
    items: [
      {
        id: "plat-1",
        name: "Family BBQ Platter",
        description: "A feast for 4–6: tikka, boti, kabab, wings & naan.",
        price: 4500,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=75&auto=format&fit=crop",
        tag: "Best Value",
        popular: true,
      },
      {
        id: "plat-2",
        name: "Party Mix Box",
        description: "Burgers, rolls, fries and drinks — perfect for get-togethers.",
        price: 3500,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=75&auto=format&fit=crop",
      },
      {
        id: "plat-3",
        name: "Biryani Family Pack",
        description: "Fragrant rice with tender chicken, raita and salad.",
        price: 2800,
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=75&auto=format&fit=crop",
      },
      {
        id: "plat-4",
        name: "Chai Board",
        description: "Pots of doodh patti with biscuits — for the whole group.",
        price: 900,
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800&q=75&auto=format&fit=crop",
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    icon: "🍰",
    items: [
      {
        id: "des-1",
        name: "Gulab Jamun",
        description: "Warm, syrup-soaked dumplings with a hint of cardamom.",
        price: 200,
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=75&auto=format&fit=crop",
        popular: true,
      },
      {
        id: "des-2",
        name: "Chocolate Brownie",
        description: "Fudgy brownie served warm with a scoop of ice cream.",
        price: 420,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=75&auto=format&fit=crop",
      },
      {
        id: "des-3",
        name: "Ice Cream Sundae",
        description: "Creamy scoops with chocolate sauce and nuts.",
        price: 350,
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&q=75&auto=format&fit=crop",
      },
      {
        id: "des-4",
        name: "Kheer",
        description: "Traditional rice pudding with dry fruits.",
        price: 250,
        image: "https://images.unsplash.com/photo-1590758487079-2201b8b1a4e8?w=800&q=75&auto=format&fit=crop",
      },
    ],
  },
];

export const galleryImages = [
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=75&auto=format&fit=crop", alt: "Fine dining table setting", cat: "Restaurant", tall: true },
  { src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200&q=75&auto=format&fit=crop", alt: "Signature burger", cat: "Food", tall: false },
  { src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=1200&q=75&auto=format&fit=crop", alt: "Refreshing drinks", cat: "Drinks", tall: true },
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=75&auto=format&fit=crop", alt: "Restaurant interior", cat: "Interior", tall: false },
  { src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&q=75&auto=format&fit=crop", alt: "BBQ platter", cat: "Food", tall: true },
  { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=75&auto=format&fit=crop", alt: "Cozy dining vibe", cat: "Vibe", tall: false },
  { src: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=1200&q=75&auto=format&fit=crop", alt: "Hot chai", cat: "Drinks", tall: false },
  { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=75&auto=format&fit=crop", alt: "Evening party lights", cat: "Vibe", tall: true },
  { src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1200&q=75&auto=format&fit=crop", alt: "Bar and lounge", cat: "Exterior", tall: false },
  { src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1200&q=75&auto=format&fit=crop", alt: "Restaurant ambiance", cat: "Restaurant", tall: true },
  { src: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=1200&q=75&auto=format&fit=crop", alt: "Chef special platter", cat: "Menu", tall: false },
  { src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=1200&q=75&auto=format&fit=crop", alt: "Dining hall", cat: "Interior", tall: true },
  { src: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=1200&q=75&auto=format&fit=crop", alt: "Dessert delights", cat: "Food", tall: false },
  { src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=1200&q=75&auto=format&fit=crop", alt: "Signature cocktails", cat: "Drinks", tall: true },
  { src: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=1200&q=75&auto=format&fit=crop", alt: "Table side service", cat: "Vibe", tall: false },
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=75&auto=format&fit=crop", alt: "Inside our kitchen", cat: "Videos", tall: true, video: true },
  { src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&q=75&auto=format&fit=crop", alt: "BBQ masterclass", cat: "Videos", tall: false, video: true },
];

export const galleryCats = [
  "All",
  "Restaurant",
  "Food",
  "Drinks",
  "Menu",
  "Interior",
  "Exterior",
  "Vibe",
  "Videos",
];

export const reviews = [
  {
    name: "Abdullah",
    rating: 5,
    text: "Recommended by a friend and it was worth it. BBQ was on point and the chai was really good. Simple, tasty, and a solid spot to chill.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    badge: "Verified Guest",
  },
  {
    name: "Arslan Zulfiqar",
    rating: 5,
    text: "Had an amazing experience. Food was tasty.",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
    badge: "Local Guide",
  },
  {
    name: "Zahid Saeed",
    rating: 5,
    text: "The food was amazing. The place is good for gatherings. Loved the vibe.",
    avatar: "https://randomuser.me/api/portraits/men/11.jpg",
    badge: "Verified Guest",
  },
  {
    name: "Hassan Ali",
    rating: 4,
    text: "Great burgers and a relaxing atmosphere. Will definitely come back with the family.",
    avatar: "https://randomuser.me/api/portraits/men/75.jpg",
    badge: "Foodie",
  },
  {
    name: "Mahnoor",
    rating: 5,
    text: "Best doodh patti in town. Cozy seating and super friendly staff. Highly recommended!",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    badge: "Verified Guest",
  },
];

export const ratingBreakdown = [
  { stars: 5, count: 16 },
  { stars: 4, count: 3 },
  { stars: 3, count: 1 },
  { stars: 2, count: 0 },
  { stars: 1, count: 0 },
];

export const highlights = [
  "Great Vibe",
  "Tasty Food",
  "Amazing Burgers",
  "BBQ",
  "Family Gathering",
  "Friends Meetup",
  "Chai",
  "Dine In",
];

export const popularSearches = [
  { icon: "🍔", label: "Nearby Restaurants", desc: "Best spots around you" },
  { icon: "🏨", label: "Hotels", desc: "Stay near the area" },
  { icon: "☕", label: "Coffee", desc: "Freshly brewed cups" },
  { icon: "🍸", label: "Bars", desc: "Night out options" },
  { icon: "🛒", label: "Grocery", desc: "Daily essentials" },
  { icon: "🥡", label: "Takeout", desc: "Order to go" },
  { icon: "🎯", label: "Things To Do", desc: "Around Rahim Yar Khan" },
  { icon: "🍽️", label: "Dine-In", desc: "Sit & enjoy the vibe" },
];

export const aboutFeatures = [
  { icon: "🔥", title: "Delicious BBQ", desc: "Smoky, char-grilled perfection" },
  { icon: "🍔", title: "Fresh Burgers", desc: "Crafted fresh every single day" },
  { icon: "🍵", title: "Tea / Chai", desc: "The city's favourite doodh patti" },
  { icon: "👨‍👩‍👧‍👦", title: "Family Gatherings", desc: "Space for every celebration" },
  { icon: "👬", title: "Friends Hangout", desc: "Chill, talk, laugh, repeat" },
  { icon: "🪑", title: "Comfortable Seating", desc: "Relax in cozy corners" },
  { icon: "🌿", title: "Relaxing Atmosphere", desc: "Ambience that unwinds you" },
  { icon: "🧼", title: "Hygienic Environment", desc: "Cleanliness you can trust" },
  { icon: "🤝", title: "Great Service", desc: "Smiles with every order" },
  { icon: "🥬", title: "Fresh Ingredients", desc: "Sourced fresh, served fresh" },
];

export const whyChooseUs = [
  { icon: "🥬", title: "Fresh Ingredients", desc: "Farm-fresh produce and quality cuts, every single day." },
  { icon: "👨‍🍳", title: "Expert Chefs", desc: "Skilled chefs with a passion for authentic flavours." },
  { icon: "👨‍👩‍👧‍👦", title: "Family Friendly", desc: "A welcoming space for guests of every age." },
  { icon: "⚡", title: "Fast Service", desc: "Quick orders without ever compromising taste." },
  { icon: "⭐", title: "Premium Taste", desc: "Rich, bold, memorable flavours in every bite." },
  { icon: "💰", title: "Affordable Prices", desc: "Premium experience at honest, local prices." },
  { icon: "🌙", title: "Relaxing Environment", desc: "A warm, calming ambience to enjoy your meal." },
  { icon: "🎧", title: "Excellent Service", desc: "Attentive, friendly service from the heart." },
];

export const stats = [
  { value: 4.8, suffix: "", label: "Rating", decimals: 1 },
  { value: 20, suffix: "+", label: "Happy Reviews", decimals: 0 },
  { value: 100, suffix: "%", label: "Fresh Ingredients", decimals: 0 },
  { value: 5, suffix: " PM", label: "Opening Time", decimals: 0 },
];

export const faqs = [
  {
    q: "Do you offer dine-in?",
    a: "Yes! Slice n' Spice offers comfortable dine-in seating with a relaxing atmosphere, perfect for families, friends, and small gatherings.",
  },
  {
    q: "Do you take reservations?",
    a: "Absolutely. You can reserve a table using the reservation form on this website or by calling us at +92 314 0700707.",
  },
  {
    q: "What time do you open?",
    a: "We open daily at 5:00 PM. Come on over for dinner, chai, and everything in between.",
  },
  {
    q: "Do you have BBQ?",
    a: "Yes, our BBQ is our pride — smoky chicken tikka, seekh kabab, malai boti and more, grilled fresh on charcoal.",
  },
  {
    q: "Do you serve tea?",
    a: "Of course! We serve doodh patti, Kashmiri chai, karak chai and green tea — Rahim Yar Khan's favourite chai stop.",
  },
  {
    q: "Do you offer family seating?",
    a: "Yes, we have dedicated family seating with enough space for family gatherings and group hangouts.",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "About", href: "#about" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];
