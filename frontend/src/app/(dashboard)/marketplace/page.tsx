'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import api from '@/lib/api';
import { 
  Search, 
  MapPin, 
  Star, 
  ShieldCheck, 
  Filter, 
  ExternalLink,
  Building2,
  Mail,
  Phone,
  Globe,
  TrendingUp,
  Package,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { PostListingModal } from '@/components/marketplace/PostListingModal';

export default function MarketplacePage() {
  const { user } = useAuth();
  const [providers, setProviders] = useState<any[]>([]);
  const [listings, setListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('ALL');
  const [activeTab, setActiveTab] = useState<'PROVIDERS' | 'LISTINGS'>('PROVIDERS');
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  const categories = [
    { id: 'ALL', name: 'All Services' },
    { id: 'CLEARING_AGENT', name: 'Clearing Agents' },
    { id: 'LOGISTICS', name: 'Logistics' },
    { id: 'AGRICULTURAL_PRODUCTS', name: 'Agri Products' },
    { id: 'TEXTILES', name: 'Textiles' },
    { id: 'AUTOMOTIVE', name: 'Spare Parts' },
    { id: 'ELECTRONICS', name: 'Electronics' },
    { id: 'MACHINERY', name: 'Machinery' },
  ];

  const fetchTradeData = async () => {
    setLoading(true);
    try {
      const [providersRes, listingsRes] = await Promise.all([
        api.get('/marketplace/providers'),
        api.get('/marketplace/listings')
      ]);
      
      // Mock data for providers if empty
      if (providersRes.data.length === 0) {
        setProviders([
          { id: 'textile-1', businessName: 'Ibadan Fabrics Hub', category: 'TEXTILES', description: 'Exporters of high-quality Adire, Aso-oke and Ankara textiles.', city: 'Ibadan', state: 'Oyo', averageRating: 4.9, isVerified: true },
          { id: 'auto-1', businessName: 'Lagos Spare Parts Plaza', category: 'AUTOMOTIVE', description: 'Specialized in European and Asian vehicle spare parts.', city: 'Lagos', state: 'Lagos', averageRating: 4.7, isVerified: true },
        ]);
      } else {
        setProviders(providersRes.data);
      }

      // Mock data for listings if empty
      if (listingsRes.data.length === 0) {
        setListings([
          { id: 'l1', title: 'Need 200kg Cashew Nuts', description: 'Exporter looking for high-quality raw cashew nuts for delivery in Lagos.', type: 'BUY', category: 'AGRICULTURAL_PRODUCTS', location: 'Lagos', quantity: '200kg', user: { firstName: 'Musa', lastName: 'Trade', businessName: 'Musa Exports' }, createdAt: new Date() },
          { id: 'l2', title: 'Toyota Brake Pads Bulk', description: 'Wholesale supplier of premium Japanese brake pads. Ready for export.', type: 'SELL', category: 'AUTOMOTIVE', location: 'Kano', quantity: '500 units', user: { firstName: 'Chidi', lastName: 'Parts', businessName: 'CP Auto' }, createdAt: new Date() },
        ]);
      } else {
        setListings(listingsRes.data);
      }
    } catch (err) {
      console.error('Failed to fetch marketplace data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTradeData();
  }, []);

  const filteredProviders = providers.filter(p => {
    const matchesSearch = p.businessName?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         p.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'ALL' || p.category === category;
    return matchesSearch && matchesCategory;
  });

  const filteredListings = listings.filter(l => {
    const matchesSearch = l.title?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         l.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'ALL' || l.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900">Verified Marketplace</h1>
          <p className="text-muted-foreground">Find partners and discover live trade opportunities.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            className="flex items-center gap-2"
            onClick={() => setIsPostModalOpen(true)}
          >
            <Plus className="h-4 w-4" /> Post Trade Offer
          </Button>
          {user?.role === 'SERVICE_PROVIDER' ? (
            <Button variant="outline">Provider Portal</Button>
          ) : (
            <Button variant="ghost" className="text-xs uppercase tracking-widest font-bold">Apply as Partner</Button>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl w-fit">
        <button
          onClick={() => setActiveTab('PROVIDERS')}
          className={cn(
            "px-6 py-2 rounded-lg text-sm font-bold transition-all",
            activeTab === 'PROVIDERS' ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-slate-700"
          )}
        >
          Service Providers
        </button>
        <button
          onClick={() => setActiveTab('LISTINGS')}
          className={cn(
            "px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2",
            activeTab === 'LISTINGS' ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-slate-700"
          )}
        >
          Live Trade Center
          {user?.tier === 'PREMIUM' && (
             <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          )}
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder={activeTab === 'PROVIDERS' ? "Search companies..." : "Search trade offers..."}
            className="pl-10 h-11 rounded-xl"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
          {categories.slice(0, 6).map(cat => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={cn(
                "px-5 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all border",
                category === cat.id 
                  ? "bg-slate-900 text-white border-slate-900 shadow-lg shadow-slate-200" 
                  : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-64 rounded-xl bg-slate-100 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeTab === 'PROVIDERS' ? (
            filteredProviders.map(provider => (
              <motion.div key={provider.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Card className="h-full border-none shadow-sm hover:shadow-md transition-all">
                  <CardHeader className="pb-4">
                    <div className="flex justify-between items-start mb-2">
                      <div className="h-10 w-10 rounded-lg bg-slate-50 border flex items-center justify-center">
                        <Building2 className="h-5 w-5 text-slate-400" />
                      </div>
                      {provider.isVerified && (
                        <div className="flex items-center gap-1 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                          <ShieldCheck className="h-3 w-3" /> VERIFIED
                        </div>
                      )}
                    </div>
                    <CardTitle className="text-xl font-bold">{provider.businessName}</CardTitle>
                    <CardDescription className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-tighter text-slate-400">
                      <MapPin className="h-3 w-3" /> {provider.city}, {provider.state}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-slate-600 line-clamp-3">{provider.description}</p>
                    <div className="flex items-center justify-between text-xs font-bold text-slate-400">
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                        {provider.averageRating || '4.8'}
                      </div>
                      <div className="uppercase tracking-widest">{provider.category.split('_')[0]}</div>
                    </div>
                    <Button variant="outline" className="w-full text-xs font-bold uppercase tracking-widest py-5">View Profile</Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          ) : (
            filteredListings.map(listing => (
              <motion.div key={listing.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Card className="h-full border-none shadow-sm hover:shadow-md transition-all bg-white relative overflow-hidden group">
                  <div className={cn(
                    "absolute top-0 right-0 px-4 py-1 text-[10px] font-black uppercase tracking-widest text-white",
                    listing.type === 'SELL' ? "bg-emerald-500" : 
                    listing.type === 'BUY' ? "bg-amber-500" : 
                    listing.type === 'EXPORT' ? "bg-primary" : "bg-indigo-500"
                  )}>
                    {listing.type}
                  </div>
                  <CardHeader className="pb-3 border-b border-slate-50">
                    <CardTitle className="text-lg font-bold leading-tight">{listing.title}</CardTitle>
                    <div className="flex items-center gap-2 mt-2">
                       <CardDescription className="flex items-center gap-1 text-[10px] font-bold text-slate-400">
                        <Package className="h-3 w-3" /> {listing.category.replace('_', ' ')}
                      </CardDescription>
                      <CardDescription className="flex items-center gap-1 text-[10px] font-bold text-slate-400 ml-auto">
                        <MapPin className="h-3 w-3" /> {listing.location}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4 space-y-4">
                    <p className="text-sm text-slate-600">{listing.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4 py-3 bg-slate-50 rounded-xl px-4">
                       <div className="space-y-0.5">
                         <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Quantity</div>
                         <div className="text-sm font-bold text-slate-900">{listing.quantity || 'Negotiable'}</div>
                       </div>
                       <div className="space-y-0.5">
                         <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest text-right">Owner</div>
                         <div className="text-xs font-bold text-slate-900 text-right">{listing.user.businessName || `${listing.user.firstName} ${listing.user.lastName}`}</div>
                       </div>
                    </div>

                    <div className="flex gap-2">
                       <Button size="sm" className="flex-1 text-[10px] font-bold uppercase tracking-widest py-5">Connect To Trade</Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          )}
        </div>
      )}

      <PostListingModal 
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        onSuccess={fetchTradeData}
      />
    </div>
  );
}
