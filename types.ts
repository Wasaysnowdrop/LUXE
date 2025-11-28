
export interface Address {
  id: string;
  label: string; // e.g., "Home", "Work"
  street: string;
  city: string;
  zip: string;
  country: string;
  isDefault?: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  rating: number;
  stock: number;
  isNew?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'customer' | 'admin';
  joinedDate: string;
  password?: string; // In a real app, this would be a hash
  phone?: string;
  avatar?: string;
  addresses?: Address[];
}

export interface Order {
  id: string;
  customerId?: string; // Link to User ID
  items: CartItem[];
  total: number;
  discount?: number; // Discount applied
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  date: string;
  customerName: string;
  shippingAddress?: string;
}

export interface TicketMessage {
  id: string;
  senderId: string;
  senderName: string;
  message: string;
  date: string;
  isAdmin: boolean;
}

export interface Ticket {
  id: string;
  userId: string;
  customerName: string; // Stored for easier display in admin
  subject: string;
  status: 'Open' | 'In Progress' | 'Closed';
  createdAt: string;
  messages: TicketMessage[];
}

export interface SiteConfig {
  hero: {
    heading: string;
    subheading: string;
    ctaText: string;
    ctaLink: string;
    mediaType: 'image' | 'video';
    mediaUrl: string; // URL for image or MP4
    overlayOpacity: number; // 0 to 100
  };
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percent' | 'fixed';
  value: number; // e.g., 10 for 10% or 10$
  minOrderValue?: number;
  expiryDate?: string;
  usageLimit?: number;
  usageCount: number;
  isActive: boolean;
}

export interface Page {
  id: string;
  title: string;
  slug: string; // url-friendly, e.g. 'about-us'
  content: string; // HTML or text
  showInFooter: boolean;
  lastUpdated: string;
}

export const CATEGORIES_MAP: Record<string, string[]> = {
  'Outerwear': ['Coat', 'Jacket', 'Blazer', 'Parka', 'Vest', 'Trench', 'Raincoat', 'Bomber', 'Puffer', 'Cardigan', 'Overcoat', 'Windbreaker'],
  'Tops': ['T-Shirt', 'Blouse', 'Shirt', 'Sweater', 'Hoodie', 'Tank', 'Tunic', 'Polo', 'Top', 'Pullover', 'Button-up', 'Camisole'],
  'Bottoms': ['Jeans', 'Trousers', 'Skirt', 'Shorts', 'Joggers', 'Leggings', 'Chinos', 'Pants', 'Culottes', 'Sweatpants', 'Cargos', 'Slacks'],
  'Footwear': ['Sneakers', 'Boots', 'Loafers', 'Sandals', 'Heels', 'Flats', 'Oxfords', 'Mules', 'Slides', 'Derby', 'Trainers', 'Espadrilles'],
  'Accessories': ['Bag', 'Scarf', 'Hat', 'Belt', 'Watch', 'Sunglasses', 'Wallet', 'Gloves', 'Backpack', 'Tote', 'Clutch', 'Cap']
};

export const CATEGORIES = ['All', ...Object.keys(CATEGORIES_MAP)];