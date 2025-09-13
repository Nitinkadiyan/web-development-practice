// data.js

const sampleListings = [
  {
    title: "Cozy Beach House",
    description: "Relax by the sea in this peaceful beach house.",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    price: 120,
    location: "Goa",
    country: "India"
  },
  {
    title: "Mountain Cabin",
    description: "Rustic cabin with scenic mountain views.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    price: 90,
    location: "Manali",
    country: "India"
  },
  {
    title: "Luxury Villa",
    description: "Spacious villa with modern amenities and a pool.",
    image: "https://images.unsplash.com/photo-1502673530728-f79b4cab31b1",
    price: 350,
    location: "Los Angeles",
    country: "USA"
  },
  {
    title: "Urban Apartment",
    description: "Modern apartment in the heart of the city.",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    price: 200,
    location: "New York",
    country: "USA"
  },
  {
    title: "Countryside Farmhouse",
    description: "Escape to the countryside in this cozy farmhouse.",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
    price: 80,
    location: "Punjab",
    country: "India"
  },
  {
    title: "Desert Retreat",
    description: "Minimalist house in the desert with starry night skies.",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914",
    price: 110,
    location: "Dubai",
    country: "UAE"
  },
  {
    title: "Lake Cottage",
    description: "Peaceful cottage with direct lake access.",
    image: "https://images.unsplash.com/photo-1600607687486-6cc4b09e3c7d",
    price: 150,
    location: "Ontario",
    country: "Canada"
  },
  {
    title: "Snow Chalet",
    description: "Warm chalet perfect for skiing holidays.",
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6",
    price: 220,
    location: "Swiss Alps",
    country: "Switzerland"
  },
  {
    title: "Jungle Treehouse",
    description: "Adventure awaits in this elevated jungle stay.",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
    price: 130,
    location: "Bali",
    country: "Indonesia"
  },
  {
    title: "Historic Castle",
    description: "Live like royalty in this 14th century castle.",
    image: "https://images.unsplash.com/photo-1600607687380-6c8d30a8b048",
    price: 500,
    location: "Edinburgh",
    country: "Scotland"
  },
  {
    title: "Beach Bungalow",
    description: "Simple yet cozy bungalow right on the sand.",
    image: "https://images.unsplash.com/photo-1613977257365-aaae4f24d9db",
    price: 140,
    location: "Phuket",
    country: "Thailand"
  },
  {
    title: "Forest Lodge",
    description: "Quiet lodge surrounded by pine trees.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f3d03ec2a",
    price: 160,
    location: "Oregon",
    country: "USA"
  },
  {
    title: "Skyline Penthouse",
    description: "Luxury penthouse with panoramic skyline views.",
    image: "https://images.unsplash.com/photo-1501183638710-841dd1904471",
    price: 600,
    location: "Dubai",
    country: "UAE"
  },
  {
    title: "Cliffside House",
    description: "House perched dramatically on a seaside cliff.",
    image: "https://images.unsplash.com/photo-1600585154340-179b4c97e8a3",
    price: 300,
    location: "Santorini",
    country: "Greece"
  },
  {
    title: "Riverside Cabin",
    description: "Cozy retreat right beside a flowing river.",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    price: 110,
    location: "Rishikesh",
    country: "India"
  },
  {
    title: "Tropical Villa",
    description: "Villa with private pool and tropical gardens.",
    image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
    price: 270,
    location: "Bali",
    country: "Indonesia"
  },
  {
    title: "Minimalist Studio",
    description: "Compact and stylish studio apartment.",
    image: "https://images.unsplash.com/photo-1501183638710-841dd1904471",
    price: 100,
    location: "Tokyo",
    country: "Japan"
  },
  {
    title: "Safari Tent",
    description: "Luxury tent stay in the middle of the savannah.",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    price: 180,
    location: "Nairobi",
    country: "Kenya"
  },
  {
    title: "Underground Cave House",
    description: "Unique cave dwelling with modern comforts.",
    image: "https://images.unsplash.com/photo-1600607687486-6cc4b09e3c7d",
    price: 210,
    location: "Cappadocia",
    country: "Turkey"
  },
  {
    title: "Island Hut",
    description: "Simple hut on a private island beach.",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
    price: 170,
    location: "Maldives",
    country: "Maldives"
  },
  {
    title: "Countryside Cottage",
    description: "Quaint cottage with flowers all around.",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
    price: 90,
    location: "Yorkshire",
    country: "England"
  },
  {
    title: "City Loft",
    description: "Trendy loft with open design and high ceilings.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    price: 250,
    location: "Berlin",
    country: "Germany"
  },
  {
    title: "Pagoda House",
    description: "Traditional house with cultural vibes.",
    image: "https://images.unsplash.com/photo-1502673530728-f79b4cab31b1",
    price: 200,
    location: "Kyoto",
    country: "Japan"
  },
  {
    title: "Ice Hotel Room",
    description: "A room carved entirely out of ice.",
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6",
    price: 320,
    location: "Jukkasjärvi",
    country: "Sweden"
  },
  {
    title: "Floating House",
    description: "Modern house floating on calm waters.",
    image: "https://images.unsplash.com/photo-1613977257365-aaae4f24d9db",
    price: 260,
    location: "Amsterdam",
    country: "Netherlands"
  },
  {
    title: "Traditional Riad",
    description: "Beautiful Moroccan house with courtyard.",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914",
    price: 190,
    location: "Marrakech",
    country: "Morocco"
  },
  {
    title: "Jungle Lodge",
    description: "Stay deep in the jungle with exotic wildlife.",
    image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
    price: 175,
    location: "Amazon",
    country: "Brazil"
  },
  {
    title: "Futuristic Pod",
    description: "Experience the future in this modern pod stay.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f3d03ec2a",
    price: 140,
    location: "Seoul",
    country: "South Korea"
  },
  {
    title: "Cliff Cave Hotel",
    description: "Carved into cliffs with stunning views.",
    image: "https://images.unsplash.com/photo-1600607687380-6c8d30a8b048",
    price: 230,
    location: "Matera",
    country: "Italy"
  }
];

module.exports = { data: sampleListings };