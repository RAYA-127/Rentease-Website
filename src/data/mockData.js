export const categories = [
  {
    id: 'furniture',
    name: 'Furniture',
    description: 'Beds, Sofas, Wardrobes, Study Tables',
    icon: 'Sofa', // We will map this to a Lucide icon
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'appliances',
    name: 'Appliances',
    description: 'Refrigerators, Washing Machines, Microwaves',
    icon: 'Monitor',
    image: 'https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'electronics',
    name: 'Electronics',
    description: 'Smart TVs, Laptops, Sound Systems',
    icon: 'Tv',
    image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'fitness',
    name: 'Fitness',
    description: 'Treadmills, Cross Trainers, Exercise Bikes',
    icon: 'Activity',
    image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80'
  }
];

export const featuredProducts = [
  {
    id: 'p1',
    name: 'Premium Leather Sofa (3 Seater)',
    category: 'furniture',
    price: 899,
    deposit: 1500,
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviews: 124
  },
  {
    id: 'p2',
    name: 'Smart UHD TV 55"',
    category: 'electronics',
    price: 1299,
    deposit: 2000,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviews: 86
  },
  {
    id: 'p3',
    name: 'Front Load Washing Machine (7kg)',
    category: 'appliances',
    price: 699,
    deposit: 1000,
    image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    reviews: 210
  },
  {
    id: 'p4',
    name: 'Ergonomic Office Chair',
    category: 'furniture',
    price: 349,
    deposit: 500,
    image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=800&q=80',
    rating: 4.6,
    reviews: 158
  }
];

export const allProducts = [
  ...featuredProducts,
  {
    id: 'p5',
    name: 'Wooden Dining Table (6 Seater)',
    category: 'furniture',
    price: 799,
    deposit: 1200,
    image: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviews: 95
  },
  {
    id: 'p6',
    name: 'Double Door Refrigerator 240L',
    category: 'appliances',
    price: 849,
    deposit: 1200,
    image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    reviews: 140
  },
  {
    id: 'p7',
    name: 'Treadmill with LCD Display',
    category: 'fitness',
    price: 1199,
    deposit: 2000,
    image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviews: 50
  },
  {
    id: 'p8',
    name: 'Microwave Oven 20L',
    category: 'appliances',
    price: 299,
    deposit: 500,
    image: 'https://images.unsplash.com/photo-1585659722983-38ca8edaa089?auto=format&fit=crop&w=800&q=80',
    rating: 4.5,
    reviews: 112
  }
];
