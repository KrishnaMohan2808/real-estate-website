const propertiesData = [
  {
    id: 1,
    title: "Luxury Seaview Villa",
    type: "Villa",
    location: "Kochi",
    address: "Marine Drive, Ernakulam, Kochi 682031",
    price: "₹3.5 Cr",
    priceNumeric: 35000000,
    bedrooms: 4,
    bathrooms: 4,
    area: "3500 sq ft",
    images: [
      "https://images.unsplash.com/photo-1613490900233-fe348008ebd5?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800"
    ],
    agent: {
      name: "Rahul Nair",
      role: "Senior Property Consultant",
      phone: "+91 98765 43210",
      email: "rahul.n@primenest.in",
      photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200"
    },
    description: "Experience unparalleled luxury in this stunning seaview villa located at Marine Drive. Featuring expansive glass windows, a private pool, and automated smart home technology. Perfect for those who demand the finest in coastal living.",
    amenities: ["Swimming Pool", "Smart Home", "Sea View", "24/7 Security", "Private Garden", "Covered Parking"],
    featured: true,
    latest: false
  },
  {
    id: 2,
    title: "Premium Tech-Park Apartment",
    type: "Apartment",
    location: "Bangalore",
    address: "Whitefield Main Road, Bangalore 560066",
    price: "₹1.8 Cr",
    priceNumeric: 18000000,
    bedrooms: 3,
    bathrooms: 3,
    area: "2100 sq ft",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1502672260266-1c1e525044c7?auto=format&fit=crop&q=80&w=800"
    ],
    agent: {
      name: "Anjali Thomas",
      role: "Luxury Property Specialist",
      phone: "+91 98765 43211",
      email: "anjali.t@primenest.in",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200"
    },
    description: "A beautifully designed 3 BHK apartment situated minutes away from major tech parks. Offers a blend of modern architecture and peaceful living with premium club house facilities.",
    amenities: ["Gymnasium", "Club House", "Power Backup", "Tennis Court", "Kids Play Area"],
    featured: true,
    latest: true
  },
  {
    id: 3,
    title: "Heritage Style Ancestral Home",
    type: "Villa",
    location: "Thrissur",
    address: "Punkunnam, Thrissur 680002",
    price: "₹2.2 Cr",
    priceNumeric: 22000000,
    bedrooms: 5,
    bathrooms: 4,
    area: "4200 sq ft",
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800"
    ],
    agent: {
      name: "Krishnan Iyer",
      role: "Heritage Property Expert",
      phone: "+91 98765 43212",
      email: "krishnan.i@primenest.in",
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"
    },
    description: "A meticulously restored Nalukettu style home combining traditional Kerala architecture with modern conveniences. Features a central courtyard, teak wood carvings, and a lush green compound.",
    amenities: ["Courtyard", "Traditional Woodwork", "Well Water", "Large Garden", "Vastu Compliant"],
    featured: false,
    latest: true
  },
  {
    id: 4,
    title: "Hilltop Holiday Retreat",
    type: "Villa",
    location: "Munnar",
    address: "Chithirapuram, Munnar 685565",
    price: "₹1.5 Cr",
    priceNumeric: 15000000,
    bedrooms: 3,
    bathrooms: 3,
    area: "2500 sq ft",
    images: [
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80&w=800"
    ],
    agent: {
      name: "Rahul Nair",
      role: "Senior Property Consultant",
      phone: "+91 98765 43210",
      email: "rahul.n@primenest.in",
      photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200"
    },
    description: "Escape to the misty hills of Munnar. This beautiful villa offers panoramic views of the tea gardens, a cozy fireplace, and an expansive wooden deck.",
    amenities: ["Mountain View", "Fireplace", "Wooden Deck", "Servant Quarters", "Ample Parking"],
    featured: true,
    latest: false
  },
  {
    id: 5,
    title: "CBD Modern Office Space",
    type: "Commercial",
    location: "Bangalore",
    address: "MG Road, Bangalore 560001",
    price: "₹8.5 Cr",
    priceNumeric: 85000000,
    bedrooms: 0,
    bathrooms: 4,
    area: "6000 sq ft",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=800"
    ],
    agent: {
      name: "Anjali Thomas",
      role: "Luxury Property Specialist",
      phone: "+91 98765 43211",
      email: "anjali.t@primenest.in",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200"
    },
    description: "Premium furnished office space in the heart of the Central Business District. Ready to move in with ergonomic workstations, glass-walled conference rooms, and centralized AC.",
    amenities: ["Central AC", "Finished Interiors", "100% Power Backup", "Reserved Parking", "Cafeteria space"],
    featured: false,
    latest: true
  },
  {
    id: 6,
    title: "Urban Studio Apartment",
    type: "Studio",
    location: "Kochi",
    address: "Kakkanad, Near Infopark, Kochi 682030",
    price: "₹45 Lakhs",
    priceNumeric: 4500000,
    bedrooms: 1,
    bathrooms: 1,
    area: "650 sq ft",
    images: [
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800"
    ],
    agent: {
      name: "Rahul Nair",
      role: "Senior Property Consultant",
      phone: "+91 98765 43210",
      email: "rahul.n@primenest.in",
      photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200"
    },
    description: "Compact, smart, and fully furnished studio apartment ideal for IT professionals. Located walking distance from Infopark phase 1.",
    amenities: ["Fully Furnished", "High-speed Internet Ready", "Gym", "Laundromat", "Security"],
    featured: false,
    latest: false
  },
  {
    id: 7,
    title: "Riverside Luxury Flat",
    type: "Apartment",
    location: "Kochi",
    address: "Aluva, Kochi 683101",
    price: "₹95 Lakhs",
    priceNumeric: 9500000,
    bedrooms: 3,
    bathrooms: 3,
    area: "1750 sq ft",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=800"
    ],
    agent: {
      name: "Rahul Nair",
      role: "Senior Property Consultant",
      phone: "+91 98765 43210",
      email: "rahul.n@primenest.in",
      photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200"
    },
    description: "Enjoy peaceful mornings by the river. This spacious 3 BHK apartment offers serene water views, pristine air, and top-tier construction quality.",
    amenities: ["River View", "Infinity Pool", "Yoga Deck", "Security", "Visitor Parking"],
    featured: true,
    latest: true
  },
  {
    id: 8,
    title: "Commercial Retail Store",
    type: "Commercial",
    location: "Thrissur",
    address: "Swaraj Round, Thrissur 680001",
    price: "₹3.8 Cr",
    priceNumeric: 38000000,
    bedrooms: 0,
    bathrooms: 2,
    area: "1500 sq ft",
    images: [
      "https://images.unsplash.com/photo-1582005450386-52cc85694c09?auto=format&fit=crop&q=80&w=800"
    ],
    agent: {
      name: "Krishnan Iyer",
      role: "Heritage Property Expert",
      phone: "+91 98765 43212",
      email: "krishnan.i@primenest.in",
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"
    },
    description: "Prime retail space situated on the bustling Swaraj Round. Excellent visibility and foot traffic, perfect for brand showrooms or flagship stores.",
    amenities: ["Glass Frontage", "High Visibility", "Main Road Access", "Washrooms", "Parking nearby"],
    featured: false,
    latest: false
  },
  {
    id: 9,
    title: "Boutique Apartment",
    type: "Apartment",
    location: "Bangalore",
    address: "Indiranagar, Bangalore 560038",
    price: "₹2.5 Cr",
    priceNumeric: 25000000,
    bedrooms: 2,
    bathrooms: 2,
    area: "1400 sq ft",
    images: [
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800"
    ],
    agent: {
      name: "Anjali Thomas",
      role: "Luxury Property Specialist",
      phone: "+91 98765 43211",
      email: "anjali.t@primenest.in",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200"
    },
    description: "Chic and modern 2 BHK setup in the highly sought-after locale of Indiranagar. Premium fittings, automated lighting, and walking distance to the best cafes.",
    amenities: ["Smart Lighting", "Premium Flooring", "Modular Kitchen", "Balcony", "Security"],
    featured: true,
    latest: true
  },
  {
    id: 10,
    title: "Sprawling Family Estate",
    type: "Villa",
    location: "Kochi",
    address: "Panampilly Nagar, Kochi 682036",
    price: "₹5.2 Cr",
    priceNumeric: 52000000,
    bedrooms: 5,
    bathrooms: 6,
    area: "5500 sq ft",
    images: [
      "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1560184897-aedd0a992cb5?auto=format&fit=crop&q=80&w=800"
    ],
    agent: {
      name: "Rahul Nair",
      role: "Senior Property Consultant",
      phone: "+91 98765 43210",
      email: "rahul.n@primenest.in",
      photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200"
    },
    description: "An extravagant estate home in Panampilly Nagar. Featuring a private home theater, lavish landscaped gardens, and a grand double-height entrance lobby.",
    amenities: ["Home Theater", "Servant Quarters", "Landscaped Garden", "Double-car Garage", "Security System"],
    featured: true,
    latest: false
  },
  {
    id: 11,
    title: "Economical 2BHK Flat",
    type: "Apartment",
    location: "Thrissur",
    address: "Ayyanthole, Thrissur 680003",
    price: "₹55 Lakhs",
    priceNumeric: 5500000,
    bedrooms: 2,
    bathrooms: 2,
    area: "1100 sq ft",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=800"
    ],
    agent: {
      name: "Krishnan Iyer",
      role: "Heritage Property Expert",
      phone: "+91 98765 43212",
      email: "krishnan.i@primenest.in",
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"
    },
    description: "Affordable and well-ventilated apartment suitable for nuclear families. Located close to civil station and prominent schools.",
    amenities: ["Lift", "Car Parking", "24/7 Water", "Security", "Play Area"],
    featured: false,
    latest: true
  },
  {
    id: 12,
    title: "Premium Tech-Park Apartment",
    type: "Apartment",
    location: "Bangalore",
    address: "Electronic City, Bangalore 560100",
    price: "₹1.1 Cr",
    priceNumeric: 11000000,
    bedrooms: 2,
    bathrooms: 2,
    area: "1350 sq ft",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800"
    ],
    agent: {
      name: "Anjali Thomas",
      role: "Luxury Property Specialist",
      phone: "+91 98765 43211",
      email: "anjali.t@primenest.in",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200"
    },
    description: "Invest in one of Bangalore's key IT corridors. A smart-home enabled flat with excellent amenities, making it a great choice for end-use or rental income.",
    amenities: ["Co-working Space", "Gym", "Pool", "Badminton Court", "Power Backup"],
    featured: false,
    latest: false
  }
];
