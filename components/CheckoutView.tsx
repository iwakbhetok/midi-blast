
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import type { Recipe, Product } from '../types';

interface CheckoutViewProps {
  recipe: Recipe | null;
}

const AlfamidiLogo: React.FC = () => (
    <svg width="60" height="40" viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="60" fill="#D42E12"/>
        <path d="M20 15 L35 15 L50 45 L35 45 Z" fill="white"/>
        <path d="M50 15 L65 15 L80 45 L65 45 Z" fill="white"/>
        <text x="50" y="55" fontFamily="Arial, sans-serif" fontSize="10" fill="white" textAnchor="middle">Alfamidi</text>
    </svg>
);


const CheckoutView: React.FC<CheckoutViewProps> = ({ recipe }) => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [subtotal, setSubtotal] = useState(0);

  useEffect(() => {
    if (recipe?.missingIngredients) {
      const newProducts = recipe.missingIngredients.map((name, index) => ({
        name,
        // Generate a random-ish price for demo purposes
        price: Math.floor(Math.random() * (30000 - 5000 + 1) + 5000),
        quantity: 1,
        image: `https://picsum.photos/seed/${name.replace(/\s/g, '')}/100/100`,
      }));
      setProducts(newProducts);
      const newSubtotal = newProducts.reduce((acc, p) => acc + p.price * p.quantity, 0);
      setSubtotal(newSubtotal);
    }
  }, [recipe]);
  
  if (!recipe) {
      return (
        <div className="flex flex-col h-full bg-gray-50">
           <Header title="Checkout" onBack={() => navigate('/')} />
           <div className="flex-1 flex items-center justify-center">
                <p className="text-gray-500">Tidak ada resep yang dipilih.</p>
           </div>
        </div>
      );
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount).replace('IDR', 'Rp');
  };

  const deliveryFee = 0;
  const discount = 0;
  const total = subtotal + deliveryFee - discount;

  const handlePay = () => {
    // Navigate back to chat view with a state to trigger feedback message
    navigate('/', { state: { fromCheckout: true, recipeName: recipe?.recipeName || 'Resepmu' } });
  }

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <Header title="Avianda" onBack={() => navigate('/')} />
      <main className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Kurir Section */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <h2 className="font-bold text-gray-800 mb-3">Kurir</h2>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <AlfamidiLogo />
              <div>
                <p className="font-semibold text-gray-700">Gratis</p>
                <p className="text-sm text-gray-500">Same Day (1 hari)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Waktu Pengiriman Section */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="flex items-center justify-between">
            <div>
                <h2 className="font-bold text-gray-800">Waktu Pengiriman</h2>
                <p className="text-sm text-gray-500 mt-1">Pilih Waktu Pengiriman</p>
            </div>
            <button className="text-sm font-bold text-blue-600">Ubah Waktu</button>
          </div>
        </div>

        {/* Pesanan Section */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <h2 className="font-bold text-gray-800 mb-4">Pesanan</h2>
          <div className="space-y-4">
            {products.map((item, index) => (
              <div key={index} className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <img src={item.image} alt={item.name} className="w-16 h-16 rounded-md object-cover" />
                  <div>
                    <p className="font-semibold text-gray-700 text-sm">{item.name}</p>
                    <p className="text-gray-600 font-bold text-sm">{formatCurrency(item.price)}</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">x{item.quantity}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Rincian Biaya Section */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <h2 className="font-bold text-gray-800 mb-4">Rincian Biaya</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
                <p className="text-gray-500">Subtotal</p>
                <p className="font-semibold text-gray-700">{formatCurrency(subtotal)}</p>
            </div>
            <div className="flex justify-between">
                <p className="text-gray-500">Biaya Pengiriman</p>
                <p className="font-semibold text-gray-700">{formatCurrency(deliveryFee)}</p>
            </div>
            <div className="flex justify-between">
                <p className="text-gray-500">Potongan</p>
                <p className="font-semibold text-red-500">- {formatCurrency(discount)}</p>
            </div>
          </div>
        </div>

      </main>
      <footer className="bg-white p-4 border-t sticky bottom-0">
         <div className="flex justify-between items-center mb-3">
            <p className="text-gray-500">Total Belanja</p>
            <p className="text-xl font-bold text-orange-600">{formatCurrency(total)}</p>
         </div>
         <button 
          onClick={handlePay}
          className="w-full bg-orange-500 text-white font-bold py-3 rounded-lg hover:bg-orange-600 transition-colors">
            Bayar Sekarang
         </button>
      </footer>
    </div>
  );
};

export default CheckoutView;
