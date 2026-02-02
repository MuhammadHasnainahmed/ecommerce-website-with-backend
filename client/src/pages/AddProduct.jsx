import React, { useState } from 'react';
import api from '../lib/axios'; // Make sure aapka axios instance sahi path par ho
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

export default function AddProduct() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    imageUrl: '',
    inStock: true
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      // Backend ko request bhejna
      const res = await api.post('/products/addProduct', formData);
      
      setMessage({ type: 'success', text: 'Mubarak ho! Product add ho gaya.' });
      
      // 2 second baad products page par bhej do
      setTimeout(() => navigate('/products'), 2000);
      
    } catch (err) {
      console.error(err);
      setMessage({ 
        type: 'error', 
        text: err.response?.data?.message || 'Galti ho gayi! Shayad aap Admin nahi hain.' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden">
        
        {/* Design Element */}
        <div className="absolute top-0 left-0 w-full h-1 bg-[var(--color-primary)]"></div>

        <h2 className="text-3xl font-bold font-display text-[var(--color-primary)] mb-6 text-center">
          Add Heritage Item
        </h2>

        {message.text && (
          <div className={cn(
            "p-4 rounded-md mb-6 text-sm font-medium text-center",
            message.type === 'success' ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
          )}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-semibold">Product Name</label>
            <Input 
              placeholder="e.g. Handcrafted Peshawari Chappal" 
              required
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold">Description</label>
            <textarea 
              className="w-full min-h-[100px] p-3 rounded-md border border-input bg-background text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              placeholder="Tell us about the craftsmanship..."
              required
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Price (PKR)</label>
              <Input 
                type="number" 
                placeholder="2500" 
                required
                onChange={(e) => setFormData({...formData, price: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Category</label>
              <Input 
                placeholder="Apparel, Decor, or Footwear" 
                required
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold">Image URL</label>
            <Input 
              placeholder="Paste image link here..." 
              required
              onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
            />
          </div>

          <Button 
            type="submit" 
            className="w-full h-12 text-lg font-bold mt-4" 
            disabled={loading}
          >
            {loading ? "Saving to Database..." : "Publish Product"}
          </Button>
        </form>
      </div>
    </div>
  );
}

// Utility function (agar utils mein nahi hai toh yahan define kar dein)
function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}