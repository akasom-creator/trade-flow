'use client';

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/Dialog';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import api from '@/lib/api';
import { 
  Plus, 
  Loader2, 
  CheckCircle2, 
  Package, 
  TrendingUp, 
  MapPin,
  Tag,
  AlertTriangle
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';

interface PostListingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function PostListingModal({ isOpen, onClose, onSuccess }: PostListingModalProps) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'SELL',
    category: 'AGRICULTURAL_PRODUCTS',
    price: '',
    currency: 'NGN',
    quantity: '',
    location: '',
  });

  const isPremium = user?.tier === 'PREMIUM';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPremium) return;

    setLoading(true);
    setError(null);

    try {
      await api.post('/marketplace/listings', {
        ...formData,
        price: formData.price ? parseFloat(formData.price) : undefined,
      });
      setSuccess(true);
      setTimeout(() => {
        onSuccess();
        onClose();
        setSuccess(false);
        setFormData({
            title: '',
            description: '',
            type: 'SELL',
            category: 'AGRICULTURAL_PRODUCTS',
            price: '',
            currency: 'NGN',
            quantity: '',
            location: '',
        });
      }, 2000);
    } catch (err: any) {
      console.error('Failed to post listing:', err);
      setError(err.response?.data?.message || 'Failed to post trade listing');
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { value: 'AGRICULTURAL_PRODUCTS', label: 'Agricultural Products' },
    { value: 'MANUFACTURING', label: 'Manufacturing' },
    { value: 'TEXTILES', label: 'Textiles & Fashion' },
    { value: 'AUTOMOTIVE', label: 'Automotive' },
    { value: 'ELECTRONICS', label: 'Electronics' },
    { value: 'MACHINERY', label: 'Machinery' },
    { value: 'FOOD_BEVERAGES', label: 'Food & Beverages' },
    { value: 'LOGISTICS', label: 'Logistics & Shipping' },
  ];

  if (!isPremium && isOpen) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-md bg-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-amber-500" />
              Upgrade to Premium
            </DialogTitle>
            <DialogDescription>
              Posting live trade offers on the marketplace is a Premium feature.
            </DialogDescription>
          </DialogHeader>
          <div className="py-6 text-center space-y-4">
            <div className="h-20 w-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto">
              <Tag className="h-10 w-10 text-amber-600" />
            </div>
            <p className="text-sm text-muted-foreground px-4">
              Premium members can list what they want to sell, buy, or export to thousands of verified partners globally.
            </p>
            <Button className="w-full bg-amber-600 hover:bg-amber-700" onClick={() => window.location.href = '/credit-trust'}>
              Upgrade Now
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl bg-white max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Post Trade Listing</DialogTitle>
          <DialogDescription>
            Create a live offer for the global trade community.
          </DialogDescription>
        </DialogHeader>

        {success ? (
          <div className="py-12 text-center space-y-4">
            <div className="h-16 w-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h3 className="text-xl font-bold">Listing Posted!</h3>
            <p className="text-muted-foreground">Your offer is now live on the TradeFlow Marketplace.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 pt-4">
            {error && (
              <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" />
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Listing Title</Label>
                <Input 
                  id="title" 
                  placeholder="e.g. 500 MT of Dried Hibiscus Flowers" 
                  required
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Trade Type</Label>
                  <select 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={formData.type}
                    onChange={e => setFormData({...formData, type: e.target.value})}
                  >
                    <option value="SELL">I am Selling</option>
                    <option value="BUY">I am Buying</option>
                    <option value="EXPORT">I am Exporting</option>
                    <option value="IMPORT">I am Importing</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <select 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value})}
                  >
                    {categories.map(cat => (
                      <option key={cat.value} value={cat.value}>{cat.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Detailed Description</Label>
                <textarea 
                  id="description"
                  className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  placeholder="Describe specifications, quality, terms, etc."
                  required
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Price (Optional)</Label>
                  <Input 
                    id="price" 
                    type="number"
                    placeholder="0.00" 
                    value={formData.price}
                    onChange={e => setFormData({...formData, price: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input 
                    id="quantity" 
                    placeholder="e.g. 50 Tons" 
                    value={formData.quantity}
                    onChange={e => setFormData({...formData, quantity: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input 
                      id="location" 
                      placeholder="e.g. Kano, Nigeria" 
                      className="pl-10"
                      value={formData.location}
                      onChange={e => setFormData({...formData, location: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4 border-t">
              <Button variant="outline" type="button" className="flex-1" onClick={onClose}>Cancel</Button>
              <Button className="flex-1" type="submit" disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Plus className="h-4 w-4 mr-2" />}
                Post Listing
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
