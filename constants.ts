import { City, PlaceRecommendation } from './types';

export const POPULAR_CITIES: City[] = [
  { name: "Mumbai", country: "India", image: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=800&q=80" },
  { name: "Delhi", country: "India", image: "https://images.unsplash.com/photo-1587474262715-9aa64a86d4af?w=800&q=80" },
  { name: "Bangalore", country: "India", image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=800&q=80" },
  { name: "Hyderabad", country: "India", image: "https://images.unsplash.com/photo-1572455815764-c760cc23e449?w=800&q=80" },
  { name: "Chennai", country: "India", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f5feee?w=800&q=80" },
  { name: "Kolkata", country: "India", image: "https://images.unsplash.com/photo-1535448033526-2729d06599b9?w=800&q=80" },
  { name: "Pune", country: "India", image: "https://images.unsplash.com/photo-1627918805626-d62f44053075?w=800&q=80" },
  { name: "Jaipur", country: "India", image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80" },
  { name: "Ahmedabad", country: "India", image: "https://images.unsplash.com/photo-1593096055536-dd41d6dc9825?w=800&q=80" },
  { name: "Goa", country: "India", image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80" },
  { name: "Varanasi", country: "India", image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800&q=80" },
  { name: "Udaipur", country: "India", image: "https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?w=800&q=80" },
  { name: "Kochi", country: "India", image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80" },
  { name: "Indore", country: "India", image: "https://images.unsplash.com/photo-1667849357663-7eb9104fa20c?w=800&q=80" },
  { name: "Chandigarh", country: "India", image: "https://images.unsplash.com/photo-1626014902102-1a43da658428?w=800&q=80" },
  { name: "Surat", country: "India", image: "https://images.unsplash.com/photo-1595054350566-074472c4309e?w=800&q=80" },
  { name: "Lucknow", country: "India", image: "https://images.unsplash.com/photo-1596541655079-0557452d3a04?w=800&q=80" },
  { name: "Nagpur", country: "India", image: "https://images.unsplash.com/photo-1559124446-2b4747db5d92?w=800&q=80" },
  { name: "Bhopal", country: "India", image: "https://images.unsplash.com/photo-1619441207978-3d326c46e2c9?w=800&q=80" },
  { name: "Visakhapatnam", country: "India", image: "https://images.unsplash.com/photo-1612019702221-a1286c478a05?w=800&q=80" },
  { name: "Coimbatore", country: "India", image: "https://images.unsplash.com/photo-1582283994326-724a7374786d?w=800&q=80" },
  { name: "Amritsar", country: "India", image: "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?w=800&q=80" },
  { name: "Jodhpur", country: "India", image: "https://images.unsplash.com/photo-1534068590799-09895a701e3e?w=800&q=80" },
  { name: "Patna", country: "India", image: "https://images.unsplash.com/photo-1598332766397-6a56e7293d0f?w=800&q=80" }
];

export const MOCK_RECOMMENDATIONS: PlaceRecommendation[] = [
  {
    id: "1",
    name: "Khotachiwadi",
    category: "Heritage Village",
    description: "A frozen-in-time heritage village with Portuguese-style wooden houses, tucked away in the chaotic Girgaon lanes.",
    localAuthenticityScore: 94,
    touristScore: 20,
    bestTime: "Early Morning",
    aiReasoning: "Matches your 'Quiet' preference. This is a residential heritage pocket that tourists often miss while rushing to Marine Drive.",
    crowdBadge: "Hidden Gem",
    coordinates: { lat: 18.9550, lng: 72.8217 },
    tags: ["Heritage", "Walk", "Architecture"],
    photoUrl: "https://images.unsplash.com/photo-1624898166292-8097d8b54848?w=800&q=80"
  },
  {
    id: "2",
    name: "Britannia & Co.",
    category: "Parsi Cafe",
    description: "Legendary Parsi cafe famous for its Berry Pulao. The decor hasn't changed since pre-independence.",
    localAuthenticityScore: 88,
    touristScore: 45,
    bestTime: "Lunch (12 PM)",
    aiReasoning: "A perfect match for 'Authentic' food preference. While known, it retains a strictly local old-world charm distinct from modern cafes.",
    crowdBadge: "Local Favorite",
    coordinates: { lat: 18.9345, lng: 72.8407 },
    tags: ["Food", "History", "Parsi"],
    photoUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80"
  },
  {
    id: "3",
    name: "Sassoon Docks",
    category: "Fish Market",
    description: "The city's oldest wet dock. Intense, smelly, colorful, and absolutely real.",
    localAuthenticityScore: 98,
    touristScore: 10,
    bestTime: "Sunrise (5 AM)",
    aiReasoning: "For the 'Explorer' lifestyle. It's raw and chaotic, offering a glimpse into the real trade life of Mumbai away from the glitz.",
    crowdBadge: "Buzzing",
    coordinates: { lat: 18.9217, lng: 72.8294 },
    tags: ["Photography", "Culture", "Raw"],
    photoUrl: "https://images.unsplash.com/photo-1616744679727-463df4d77051?w=800&q=80"
  }
];
