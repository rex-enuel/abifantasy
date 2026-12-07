'use client';

import { useState } from 'react';
import { Product } from '@/types';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Label } from '@/components/ui/Input';
import { toast } from '@/components/ui/Toast';

interface OrderFormProps {
  product: Product;
  mode: 'ready' | 'custom';
  onSubmit: () => void;
  onClose: () => void;
}

export function OrderForm({ product, mode, onSubmit, onClose }: OrderFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    shippingAddress: '',
    city: '',
    state: '',
    country: 'Nigeria',
    quantity: 1,
    customDetails: '',
    preferredDate: '',
    budget: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          productName: product.name,
          productSlug: product.slug,
          mode,
          ...formData,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(mode === 'ready' ? 'Order placed successfully!' : 'Custom design request submitted!');
        onSubmit();
        onClose();
      } else {
        toast.error(data.message || 'Something went wrong. Please try again.');
      }
    } catch {
      toast.error('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <p className="text-charcoal-600">
        {mode === 'ready'
          ? `Order your ${product.name}. We'll confirm via email/WhatsApp and arrange delivery.`
          : `Describe your custom vision for ${product.name}. Our design team will contact you within 24 hours.`}
      </p>

      {/* Personal Details */}
      <fieldset className="space-y-4">
        <legend className="font-display text-lg font-medium text-charcoal-900">Personal Details</legend>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="fullName">Full Name *</Label>
            <Input id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} required placeholder="John Doe" />
          </div>
          <div>
            <Label htmlFor="email">Email Address *</Label>
            <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required placeholder="john@example.com" />
          </div>
          <div>
            <Label htmlFor="phone">Phone Number *</Label>
            <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} required placeholder="+234 800 000 0000" />
          </div>
          <div>
            <Label htmlFor="quantity">Quantity</Label>
            <Input id="quantity" name="quantity" type="number" value={formData.quantity} onChange={handleChange} min="1" max="10" className="w-24" />
          </div>
        </div>
      </fieldset>

      {/* Shipping Address */}
      {mode === 'ready' && (
        <fieldset className="space-y-4">
          <legend className="font-display text-lg font-medium text-charcoal-900">Shipping Address</legend>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <Label htmlFor="shippingAddress">Address *</Label>
              <Input id="shippingAddress" name="shippingAddress" value={formData.shippingAddress} onChange={handleChange} required placeholder="123 Main Street, Apt 4B" />
            </div>
            <div>
              <Label htmlFor="city">City *</Label>
              <Input id="city" name="city" value={formData.city} onChange={handleChange} required placeholder="Lagos" />
            </div>
            <div>
              <Label htmlFor="state">State *</Label>
              <Input id="state" name="state" value={formData.state} onChange={handleChange} required placeholder="Lagos State" />
            </div>
            <div>
              <Label htmlFor="country">Country</Label>
              <select id="country" name="country" value={formData.country} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-gold-200 rounded-xl focus:border-gold-500 focus:ring-2 focus:ring-gold-200 text-charcoal-900">
                <option value="Nigeria">Nigeria</option>
                <option value="Ghana">Ghana</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="United States">United States</option>
                <option value="Canada">Canada</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        </fieldset>
      )}

      {/* Custom Design Details */}
      {mode === 'custom' && (
        <fieldset className="space-y-4">
          <legend className="font-display text-lg font-medium text-charcoal-900">Custom Design Details</legend>
          <div>
            <Label htmlFor="customDetails">Describe Your Vision *</Label>
            <Textarea
              id="customDetails"
              name="customDetails"
              value={formData.customDetails}
              onChange={handleChange}
              required
              rows={4}
              placeholder="Describe colors, materials, style, inspirations, occasion, any specific details..."
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="preferredDate">Preferred Delivery Date</Label>
              <Input id="preferredDate" name="preferredDate" type="date" value={formData.preferredDate} onChange={handleChange} min={new Date().toISOString().split('T')[0]} />
            </div>
            <div>
              <Label htmlFor="budget">Budget Range (Optional)</Label>
              <Input id="budget" name="budget" value={formData.budget} onChange={handleChange} placeholder="e.g., ₦50,000 - ₦80,000" />
            </div>
          </div>
        </fieldset>
      )}

      {/* Submit */}
      <div className="flex gap-4 pt-4 border-t border-cream-200">
        <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting} className="flex-1">
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting} className="flex-1" loading={isSubmitting}>
          {mode === 'ready' ? 'Place Order' : 'Submit Request'}
        </Button>
      </div>

      <p className="text-xs text-charcoal-400 text-center">
        By submitting, you agree to our Terms of Service and Privacy Policy. We'll never share your details.
      </p>
    </form>
  );
}