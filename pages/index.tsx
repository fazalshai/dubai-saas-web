import { useState, useEffect } from 'react';

// --- TYPES ---
type MenuItem = {
  id: number;
  name: string;
  price: number;
  category: string;
};

type CartItem = MenuItem & { quantity: number };

export default function Home() {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(false);

  // --- THE "GOOGLE" ENGINEERING PART ---
  // Try to connect to .NET Engine. If it fails, degrade gracefully to Demo Mode.
  useEffect(() => {
    fetch('http://localhost:5150/menu')
      .then((res) => {
        if (!res.ok) throw new Error("Backend not responding");
        return res.json();
      })
      .then((data) => {
        setMenu(data);
        setLoading(false);
      })
      .catch(() => {
        console.warn("⚠️ .NET Engine offline. Switching to Demo Mode.");
        setIsDemoMode(true);
        // Fallback Data for Portfolio Showcase
        setMenu([
          { id: 1, name: "Chicken Shawarma", price: 18, category: "Mains" },
          { id: 2, name: "Mexican Shawarma", price: 25, category: "Mains" },
          { id: 3, name: "Avocado Shake", price: 12, category: "Drinks" },
          { id: 4, name: "Falafel Plate", price: 15, category: "Mains" },
          { id: 5, name: "Hummus & Meat", price: 20, category: "Starters" },
          { id: 6, name: "Pepsi", price: 5, category: "Drinks" },
        ]);
        setLoading(false);
      });
  }, []);

  // --- SMART CART LOGIC ---
  const updateQuantity = (item: MenuItem, change: number) => {
    setCart((prevCart) => {
      const existing = prevCart.find((i) => i.id === item.id);
      
      if (!existing && change > 0) {
        // Add new item
        return [...prevCart, { ...item, quantity: 1 }];
      }
      
      if (existing) {
        const newQuantity = existing.quantity + change;
        // Remove item if quantity goes to 0
        if (newQuantity <= 0) {
          return prevCart.filter((i) => i.id !== item.id);
        }
        // Update quantity
        return prevCart.map((i) => 
          i.id === item.id ? { ...i, quantity: newQuantity } : i
        );
      }
      
      return prevCart;
    });
  };

  const getItemQuantity = (id: number) => cart.find((i) => i.id === id)?.quantity || 0;

  const sendOrderToWhatsApp = () => {
    const orderText = cart.map(i => `${i.quantity}x ${i.name} (${i.price * i.quantity} AED)`).join('%0a');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const message = `*New Order from SaaS:*%0a%0a${orderText}%0a%0a*Total: ${total} AED*`;
    window.open(`https://wa.me/971500000000?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* --- HERO SECTION --- */}
      <div className="relative h-64 bg-emerald-900 overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 opacity-40 bg-black"></div>
        <div 
            className="absolute inset-0 opacity-40 bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop')" }}
        ></div>
        
        <div className="relative z-10 h-full flex flex-col justify-center items-center text-white p-4">
          <h1 className="text-5xl font-extrabold tracking-tight drop-shadow-lg">Dubai Eats</h1>
          <p className="mt-2 text-xl font-light opacity-90">Direct Ordering. No Fees.</p>
          {isDemoMode && (
            <span className="mt-4 px-3 py-1 bg-yellow-500 text-black text-xs font-bold rounded-full uppercase tracking-wide">
              Demo Mode Active
            </span>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8 -mt-10 relative z-20">
        
        {/* --- MENU GRID --- */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              🔥 Popular Menu
            </h2>

            {loading ? (
              <div className="text-center py-10 animate-pulse text-gray-400">Loading Enterprise Engine...</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {menu.map((item) => (
                  <div key={item.id} className="border border-gray-100 rounded-xl p-4 hover:shadow-md transition-shadow bg-white flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
                        <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-1 rounded-md">
                          {item.price} AED
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">{item.category}</p>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      {getItemQuantity(item.id) > 0 ? (
                        <div className="flex items-center bg-gray-100 rounded-lg overflow-hidden">
                          <button 
                            onClick={() => updateQuantity(item, -1)}
                            className="w-10 h-9 flex items-center justify-center text-gray-600 hover:bg-gray-200 font-bold text-lg"
                          >
                            -
                          </button>
                          <span className="w-8 text-center font-bold text-emerald-700">{getItemQuantity(item.id)}</span>
                          <button 
                            onClick={() => updateQuantity(item, 1)}
                            className="w-10 h-9 flex items-center justify-center text-emerald-700 hover:bg-emerald-100 font-bold text-lg"
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <button 
                          onClick={() => updateQuantity(item, 1)}
                          className="w-full py-2 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition active:scale-95"
                        >
                          Add to Order
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* --- STICKY CART --- */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 sticky top-4">
            <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Your Order</h2>
            
            {cart.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <p className="text-4xl mb-2">🛒</p>
                <p>Your cart is empty</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="max-h-60 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-emerald-700">{item.quantity}x</span>
                        <span className="text-gray-700">{item.name}</span>
                      </div>
                      <span className="font-semibold">{item.price * item.quantity} AED</span>
                    </div>
                  ))}
                </div>
                
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center text-xl font-extrabold text-gray-900 mb-4">
                    <span>Total</span>
                    <span>{cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)} AED</span>
                  </div>
                  
                  <button 
                    onClick={sendOrderToWhatsApp}
                    className="w-full bg-[#25D366] text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-[#1ebc57] transition transform hover:-translate-y-1 flex justify-center items-center gap-2"
                  >
                    <span>Checkout via WhatsApp</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
