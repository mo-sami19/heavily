export const categories = [
  {
    id: 'skincare',
    name: 'Skincare',
    nameAr: 'العناية بالبشرة',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&h=500&fit=crop',
    description: 'Premium skincare products for all skin types'
  },
  {
    id: 'makeup',
    name: 'Makeup',
    nameAr: 'المكياج',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&h=500&fit=crop',
    description: 'Professional makeup for every occasion'
  },
  {
    id: 'haircare',
    name: 'Haircare',
    nameAr: 'العناية بالشعر',
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=500&h=500&fit=crop',
    description: 'Luxury hair treatments and styling products'
  },
  {
    id: 'perfumes',
    name: 'Perfumes',
    nameAr: 'العطور',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&h=500&fit=crop',
    description: 'Exquisite fragrances for every personality'
  }
];

export const products = [
  // Skincare Products
  {
    id: 1,
    name: 'Luxury Gold Serum',
    nameAr: 'سيروم الذهب الفاخر',
    category: 'skincare',
    price: 2500,
    salePrice: 2000,
    currency: 'EGP',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop'
    ],
    description: 'Anti-aging serum with 24k gold particles for radiant, youthful skin.',
    descriptionAr: 'سيروم مضاد للشيخوخة بجزيئات الذهب عيار 24 للحصول على بشرة مشرقة وشابة.',
    ingredients: ['24k Gold', 'Hyaluronic Acid', 'Vitamin C', 'Peptides'],
    rating: 4.8,
    reviews: 156,
    isNew: false,
    isFeatured: true,
    stock: 25
  },
  {
    id: 2,
    name: 'Hydrating Face Cream',
    nameAr: 'كريم مرطب للوجه',
    category: 'skincare',
    price: 1200,
    currency: 'EGP',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=400&fit=crop'
    ],
    description: 'Deep moisturizing cream with natural botanicals for all-day hydration.',
    descriptionAr: 'كريم مرطب عميق بالنباتات الطبيعية للترطيب طوال اليوم.',
    ingredients: ['Shea Butter', 'Aloe Vera', 'Jojoba Oil', 'Ceramides'],
    rating: 4.6,
    reviews: 89,
    isNew: true,
    isFeatured: false,
    stock: 40
  },

  // Makeup Products
  {
    id: 3,
    name: 'Matte Lipstick Collection',
    nameAr: 'مجموعة أحمر الشفاه المطفي',
    category: 'makeup',
    price: 800,
    salePrice: 640,
    currency: 'EGP',
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=400&fit=crop'
    ],
    description: 'Long-lasting matte lipstick in 12 stunning shades.',
    descriptionAr: 'أحمر شفاه مطفي طويل الأمد بـ 12 لون رائع.',
    ingredients: ['Vitamin E', 'Argan Oil', 'Natural Waxes'],
    rating: 4.7,
    reviews: 203,
    isNew: false,
    isFeatured: true,
    stock: 60
  },
  {
    id: 4,
    name: 'Professional Eyeshadow Palette',
    nameAr: 'باليت ظلال العيون الاحترافي',
    category: 'makeup',
    price: 1500,
    currency: 'EGP',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1583241800698-4828b6201e38?w=400&h=400&fit=crop'
    ],
    description: '24-shade eyeshadow palette with matte and shimmer finishes.',
    descriptionAr: 'باليت ظلال عيون بـ 24 لون مع تشطيبات مطفية ولامعة.',
    ingredients: ['Mica', 'Talc', 'Titanium Dioxide'],
    rating: 4.9,
    reviews: 145,
    isNew: true,
    isFeatured: true,
    stock: 30
  },

  // Haircare Products
  {
    id: 5,
    name: 'Argan Oil Hair Treatment',
    nameAr: 'علاج الشعر بزيت الأرغان',
    category: 'haircare',
    price: 950,
    salePrice: 760,
    currency: 'EGP',
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop'
    ],
    description: 'Nourishing hair treatment with pure Moroccan argan oil.',
    descriptionAr: 'علاج مغذي للشعر بزيت الأرغان المغربي الخالص.',
    ingredients: ['Argan Oil', 'Keratin', 'Vitamin E', 'Coconut Oil'],
    rating: 4.5,
    reviews: 78,
    isNew: false,
    isFeatured: false,
    stock: 35
  },
  {
    id: 6,
    name: 'Volumizing Shampoo & Conditioner',
    nameAr: 'شامبو وبلسم لزيادة الكثافة',
    category: 'haircare',
    price: 750,
    currency: 'EGP',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop'
    ],
    description: 'Sulfate-free shampoo and conditioner duo for fuller, thicker hair.',
    descriptionAr: 'شامبو وبلسم خالي من الكبريتات لشعر أكثر كثافة وامتلاءً.',
    ingredients: ['Biotin', 'Collagen', 'Panthenol', 'Natural Extracts'],
    rating: 4.4,
    reviews: 92,
    isNew: true,
    isFeatured: false,
    stock: 50
  },

  // Perfumes
  {
    id: 7,
    name: 'Midnight Rose Perfume',
    nameAr: 'عطر الورد منتصف الليل',
    category: 'perfumes',
    price: 3200,
    salePrice: 2560,
    currency: 'EGP',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&h=400&fit=crop'
    ],
    description: 'Elegant floral fragrance with notes of rose, jasmine, and sandalwood.',
    descriptionAr: 'عطر زهري أنيق بنفحات الورد والياسمين وخشب الصندل.',
    ingredients: ['Rose Extract', 'Jasmine', 'Sandalwood', 'Musk'],
    rating: 4.8,
    reviews: 167,
    isNew: false,
    isFeatured: true,
    stock: 20
  },
  {
    id: 8,
    name: 'Golden Oud Collection',
    nameAr: 'مجموعة العود الذهبي',
    category: 'perfumes',
    price: 4500,
    currency: 'EGP',
    image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59d32?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1588405748880-12d1d2a59d32?w=400&h=400&fit=crop'
    ],
    description: 'Luxurious oud fragrance with amber and gold accents.',
    descriptionAr: 'عطر عود فاخر بلمسات العنبر والذهب.',
    ingredients: ['Oud', 'Amber', 'Saffron', 'Rose'],
    rating: 4.9,
    reviews: 134,
    isNew: true,
    isFeatured: true,
    stock: 15
  }
];

export const getProductsByCategory = (categoryId) => {
  return products.filter(product => product.category === categoryId);
};

export const getFeaturedProducts = () => {
  return products.filter(product => product.isFeatured);
};

export const getNewProducts = () => {
  return products.filter(product => product.isNew);
};

export const getProductById = (id) => {
  return products.find(product => product.id === parseInt(id));
};

export const searchProducts = (query) => {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(product => 
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.nameAr.includes(query) ||
    product.description.toLowerCase().includes(lowercaseQuery)
  );
};
