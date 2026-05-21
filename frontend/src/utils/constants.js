import {
  UtensilsCrossed,
  Car,
  ShoppingBag,
  Tv,
  Heart,
  BookOpen,
  FileText,
  MoreHorizontal
} from 'lucide-react';

export const CATEGORIES = [
  'Food',
  'Travel',
  'Shopping',
  'Entertainment',
  'Health',
  'Education',
  'Bills',
  'Other'
];

export const CATEGORY_MAPPINGS = {
  Food: { icon: UtensilsCrossed, color: '#FF6384' },
  Travel: { icon: Car, color: '#36A2EB' },
  Shopping: { icon: ShoppingBag, color: '#FFCE56' },
  Entertainment: { icon: Tv, color: '#9B59B6' },
  Health: { icon: Heart, color: '#2ECC71' },
  Education: { icon: BookOpen, color: '#E67E22' },
  Bills: { icon: FileText, color: '#1ABC9C' },
  Other: { icon: MoreHorizontal, color: '#95A5A6' }
};

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(amount);
};

export const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};
