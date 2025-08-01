// src/constants/index.ts
import { PropertyProps } from "@/interfaces";

export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
  {
    name: "Sunset Villa",
    address: {
      city: "Addis Ababa",
      country: "Ethiopia",
      state: "Yeka",
    },
    rating: 4.8,
    category: ["Luxury", "Family", "Vacation"],
    price: 1500000,
    offers: {
      bed: "2",
      shower: "1",
      occupants: "3",
    },
    image: "https://source.unsplash.com/featured/?villa",
    discount: "10% off for 1-year lease",
  },
  {
    name: "Urban Studio",
    address: {
      city: "Addis Ababa",
      country: "Ethiopia",
      state: "Bole",
    },
    rating: 4.2,
    category: ["Studio", "Urban"],
    price: 450000,
    offers: {
      bed: "2",
      shower: "1",
      occupants: "3",
    },
    image: "https://source.unsplash.com/featured/?apartment",
    discount: "First month free",
  },
  {
    name: "Green Retreat",
    address: {
      city: "Bahir Dar",
      country: "Ethiopia",
      state: "Amhara",
    },
    rating: 4.9,
    category: ["Eco", "Retreat", "Nature"],
    price: 2300000,
    offers: {
      bed: "5",
      shower: "4",
      occupants: "8",
    },
    image: "https://source.unsplash.com/featured/?nature,house",
    discount: "5% early bird discount",
  },
  {
    name: "Modern Flat",
    address: {
      city: "Hawassa",
      country: "Ethiopia",
      state: "Sidama",
    },
    rating: 4.3,
    category: ["Apartment", "Modern"],
    price: 800000,
    offers: {
      bed: "2",
      shower: "2",
      occupants: "3",
    },
    image: "https://source.unsplash.com/featured/?modern,apartment",
    discount: "None",
  },
  {
    name: "Riverside House",
    address: {
      city: "Gondar",
      country: "Ethiopia",
      state: "Amhara",
    },
    rating: 4.7,
    category: ["Family", "Waterfront"],
    price: 1700000,
    offers: {
      bed: "3",
      shower: "2",
      occupants: "5",
    },
    image: "https://source.unsplash.com/featured/?riverside,house",
    discount: "No discount",
  },
];
