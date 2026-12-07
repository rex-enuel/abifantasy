import type { Product } from '@/types';

/**
 * Order utility functions for validation, formatting, and processing.
 */

export interface OrderFormData {
  // Customer info
  fullName: string;
  email: string;
  phone: string;
  // Shipping
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  // Order details
  productId: string;
  productSlug: string;
  quantity: number;
  // Custom piece fields
  isCustom: boolean;
  customDetails?: string;
  // Notes
  notes?: string;
}

export interface OrderValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export interface OrderSummary {
  productName: string;
  productSlug: string;
  quantity: number;
  unitPrice: number;
  currency: 'USD' | 'NGN';
  subtotal: number;
  shipping: number;
  total: number;
}

/**
 * Validate order form data
 */
export function validateOrderForm(data: OrderFormData): OrderValidationResult {
  const errors: Record<string, string> = {};

  // Required fields
  if (!data.fullName.trim()) errors.fullName = 'Full name is required';
  if (!data.email.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Invalid email format';
  if (!data.phone.trim()) errors.phone = 'Phone number is required';
  if (!data.address.trim()) errors.address = 'Address is required';
  if (!data.city.trim()) errors.city = 'City is required';
  if (!data.state.trim()) errors.state = 'State is required';
  if (!data.country.trim()) errors.country = 'Country is required';
  if (!data.postalCode.trim()) errors.postalCode = 'Postal code is required';

  // Product
  if (!data.productId) errors.productId = 'Product is required';
  if (data.quantity < 1) errors.quantity = 'Quantity must be at least 1';

  // Custom piece requires details
  if (data.isCustom && (!data.customDetails || !data.customDetails.trim())) {
    errors.customDetails = 'Please describe your custom requirements';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Calculate order summary
 */
export function calculateOrderSummary(
  product: Product,
  quantity: number,
  shippingRate: number = 5000 // NGN default shipping
): OrderSummary {
  const unitPrice = product.price.amount;
  const subtotal = unitPrice * quantity;
  const shipping = quantity > 0 ? shippingRate : 0;
  const total = subtotal + shipping;

  return {
    productName: product.name,
    productSlug: product.slug,
    quantity,
    unitPrice,
    currency: product.price.currency,
    subtotal,
    shipping,
    total,
  };
}

/**
 * Format order for email/notification
 */
export function formatOrderForEmail(data: OrderFormData, summary: OrderSummary): string {
  const lines = [
    'NEW ORDER - ABI-FANTASY',
    '========================',
    '',
    `Product: ${summary.productName}`,
    `Quantity: ${summary.quantity}`,
    `Unit Price: ${formatCurrency(summary.unitPrice, summary.currency)}`,
    `Subtotal: ${formatCurrency(summary.subtotal, summary.currency)}`,
    `Shipping: ${formatCurrency(summary.shipping, summary.currency)}`,
    `TOTAL: ${formatCurrency(summary.total, summary.currency)}`,
    '',
    'CUSTOMER DETAILS',
    '----------------',
    `Name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    '',
    'SHIPPING ADDRESS',
    '----------------',
    data.address,
    `${data.city}, ${data.state} ${data.postalCode}`,
    data.country,
    '',
  ];

  if (data.isCustom && data.customDetails) {
    lines.push('CUSTOM REQUIREMENTS', '-------------------', data.customDetails, '');
  }

  if (data.notes) {
    lines.push('NOTES', '-----', data.notes, '');
  }

  lines.push('---', `Order placed: ${new Date().toLocaleString('en-NG', { timeZone: 'Africa/Lagos' })}`);

  return lines.join('\n');
}

/**
 * Format currency for display
 */
export function formatCurrency(amount: number, currency: 'USD' | 'NGN'): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Generate order reference number
 */
export function generateOrderRef(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `ABI-${timestamp}-${random}`;
}

/**
 * Prepare order data for API submission
 */
export function prepareOrderPayload(data: OrderFormData, product: Product) {
  const summary = calculateOrderSummary(product, data.quantity);
  const orderRef = generateOrderRef();

  return {
    orderRef,
    customer: {
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
    },
    shipping: {
      address: data.address,
      city: data.city,
      state: data.state,
      country: data.country,
      postalCode: data.postalCode,
    },
    items: [
      {
        productId: data.productId,
        productSlug: data.productSlug,
        productName: product.name,
        quantity: data.quantity,
        unitPrice: summary.unitPrice,
        currency: summary.currency,
        isCustom: data.isCustom,
        customDetails: data.customDetails,
      },
    ],
    summary: {
      subtotal: summary.subtotal,
      shipping: summary.shipping,
      total: summary.total,
      currency: summary.currency,
    },
    notes: data.notes,
    status: 'pending' as const,
    createdAt: new Date().toISOString(),
  };
}

/**
 * Shipping rate calculator (extend for zones)
 */
export function calculateShipping(country: string, state?: string): number {
  // Base rates in NGN
  const rates: Record<string, number> = {
    NG: 5000,      // Nigeria
    US: 15000,     // United States
    GB: 12000,     // United Kingdom
    CA: 14000,     // Canada
    AE: 10000,     // UAE
    ZA: 8000,      // South Africa
    GH: 7000,      // Ghana
    KE: 8000,      // Kenya
  };

  return rates[country.toUpperCase()] || 20000; // Default international
}