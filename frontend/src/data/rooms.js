
import {
  Wifi,
  Tv,
  Wind,
  Bath,
  Coffee,
  BedDouble,
  Users,
} from "lucide-react";

export const rooms = [
  {
    id: "standard",
    name: "Standard Room",
    subtitle: "Simple Comfort, Peaceful Stay",
    description:
      "A cozy and welcoming space designed for couples and solo travellers to enjoy a comfortable stay.",
    longDescription:
      "Our Standard Room offers a relaxing environment for guests looking for a comfortable and pleasant stay. Enjoy thoughtfully arranged interiors and essential facilities during your visit.",
    price: 1499,
    guests: "2 Guests",
    beds: "1 Double Bed",
    badge: "Essential Comfort",
    size: "Comfortable Room",
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200",
    ],
    facilities: [
      { name: "Wi-Fi", icon: Wifi },
      { name: "Television", icon: Tv },
      { name: "Attached Bathroom", icon: Bath },
      { name: "Comfortable Bed", icon: BedDouble },
    ],
  },
  {
    id: "deluxe",
    name: "Deluxe Room",
    subtitle: "Enhanced Comfort & Style",
    description:
      "Enjoy a spacious and stylish room concept with enhanced comfort and a relaxing atmosphere.",
    longDescription:
      "The Deluxe Room is designed around a more spacious and comfortable stay. Its welcoming interiors and additional demo facilities make it a great option for guests looking for extra comfort.",
    price: 2199,
    guests: "2–3 Guests",
    beds: "1 King Bed",
    badge: "Popular Choice",
    size: "Spacious Room",
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200",
    ],
    facilities: [
      { name: "Air Conditioning", icon: Wind },
      { name: "Wi-Fi", icon: Wifi },
      { name: "Television", icon: Tv },
      { name: "Attached Bathroom", icon: Bath },
      { name: "Room Service", icon: Coffee },
    ],
  },
  {
    id: "family",
    name: "Family Room",
    subtitle: "More Space for Togetherness",
    description:
      "A spacious family room concept with comfortable interiors for families and small groups.",
    longDescription:
      "The Family Room is designed for guests travelling together. It offers a family-friendly layout concept with additional sleeping space and a comfortable environment for a group stay.",
    price: 2999,
    guests: "3–4 Guests",
    beds: "2 Double Beds",
    badge: "Family Stay",
    size: "Family Accommodation",
    images: [
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=1200",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200",
    ],
    facilities: [
      { name: "Air Conditioning", icon: Wind },
      { name: "Wi-Fi", icon: Wifi },
      { name: "Television", icon: Tv },
      { name: "Attached Bathroom", icon: Bath },
      { name: "Extra Space", icon: Users },
    ],
  },
];
