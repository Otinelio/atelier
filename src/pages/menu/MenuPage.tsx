import { useState, useEffect } from 'react';
import { CategoryNav } from '../../components/ui/CategoryNav';
import { MenuItemCard } from '../../components/ui/MenuItemCard';
import { CartFab } from '../../components/cart/CartFab';
import { CartDrawer } from '../../components/cart/CartDrawer';
import { TableModal } from '../../components/shared/TableModal';
import { useRestaurantData } from '../../hooks/useRestaurantData';
import { Clock, Flame, BellRing, CheckCircle } from 'lucide-react';
import './MenuPage.css';

interface MenuPageProps {
  scanMode?: boolean;
}

export function MenuPage({ scanMode = false }: MenuPageProps) {
  const { data } = useRestaurantData();
  const [activeCategory, setActiveCategory] = useState<string>(data.categories[0]?.id || '');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [tableNumber, setTableNumber] = useState<string>('');
  const [showTableModal, setShowTableModal] = useState(scanMode);
  const [lastOrder, setLastOrder] = useState<any>(null);

  useEffect(() => {
    // If we're in scanMode, check if we already have a table number
    if (scanMode) {
      const storedTable = localStorage.getItem('tableNumber');
      if (storedTable) {
        setTableNumber(storedTable);
        setShowTableModal(false);
      }
    }
  }, [scanMode]);

  useEffect(() => {
    if (data.categories.length > 0 && !data.categories.find(c => c.id === activeCategory)) {
      setActiveCategory(data.categories[0].id);
    }
  }, [data.categories, activeCategory]);

  useEffect(() => {
    if (!scanMode) return;
    
    const fetchLastOrder = () => {
      const lastOrderId = localStorage.getItem('legrm_last_order_id');
      if (lastOrderId) {
        const orders = JSON.parse(localStorage.getItem('legrm_orders') || '[]');
        const order = orders.find((o: any) => o.id === lastOrderId);
        if (order) {
          setLastOrder(order);
        } else {
          setLastOrder(null);
        }
      } else {
        setLastOrder(null);
      }
    };

    fetchLastOrder();
    const interval = setInterval(fetchLastOrder, 3000);
    
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'legrm_orders' || e.key === 'legrm_last_order_id') {
        fetchLastOrder();
      }
    };
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [scanMode]);

  const handleTableConfirm = (table: string) => {
    localStorage.setItem('tableNumber', table);
    setTableNumber(table);
    setShowTableModal(false);
  };

  const handleScanOrder = (cartItems: any[], note: string) => {
    const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    const orderId = "order_" + Date.now();
    const order = {
      id: orderId,
      tableNumber: tableNumber || "?",
      items: cartItems.map(i => ({ name: i.name, qty: i.qty, unitPrice: i.price, price: i.price * i.qty })),
      note: note || "",
      total: total,
      status: "pending",
      timestamp: Date.now(),
      statusUpdatedAt: Date.now()
    };
    
    const orders = JSON.parse(localStorage.getItem('legrm_orders') || '[]');
    orders.push(order);
    localStorage.setItem('legrm_orders', JSON.stringify(orders));
    localStorage.setItem('legrm_last_order_id', orderId);
    
    // Send WhatsApp msg as well
    const itemsList = cartItems.map(item => `${item.qty}x ${item.name}`).join('\n');
    const message = `Commande — Table ${tableNumber} :\n${itemsList}\n\nTotal : ${total.toLocaleString('fr-FR')} FCFA\n\nNote: ${note || 'Aucune'}`;
    window.open(`https://wa.me/${data.restaurant.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleNewOrder = () => {
    localStorage.removeItem('legrm_last_order_id');
    setLastOrder(null);
  };

  const getOrderStatusConfig = (status: string) => {
    switch (status) {
      case 'pending': return { icon: <Clock size={20} />, text: 'En attente de la cuisine', color: 'rgba(240, 237, 230, 0.6)' };
      case 'preparing': return { icon: <Flame size={20} />, text: 'En préparation...', color: '#D4AF37' };
      case 'ready': return { icon: <BellRing size={20} />, text: 'Votre commande est prête !', color: '#2E7D59', animate: true };
      case 'served': return { icon: <CheckCircle size={20} />, text: 'Commande servie · Bon appétit !', color: '#2E7D59' };
      default: return null;
    }
  };

  const availableItems = data.items.filter(i => i.available);

  return (
    <div className={`menu-page page-enter ${scanMode ? 'scan-mode' : ''}`}>
      {showTableModal && <TableModal onConfirm={handleTableConfirm} />}

      <div className="container">
        {!scanMode && (
          <h1 className="menu-page-title page-enter">Notre Menu</h1>
        )}
        
        {scanMode && tableNumber && !showTableModal && (
          <div className="scan-header page-enter">
            <h1 className="scan-title">Table {tableNumber}</h1>
            <p className="scan-subtitle">Faites votre sélection</p>
          </div>
        )}

        {scanMode && lastOrder && (
          <div className={`order-tracker ${getOrderStatusConfig(lastOrder.status)?.animate ? 'animate-pulse-ready' : ''}`}>
            <div className="order-tracker-content" style={{ color: getOrderStatusConfig(lastOrder.status)?.color }}>
              {getOrderStatusConfig(lastOrder.status)?.icon}
              <span className="order-tracker-text">{getOrderStatusConfig(lastOrder.status)?.text}</span>
            </div>
            {lastOrder.status === 'served' && (
              <button className="new-order-btn" onClick={handleNewOrder}>
                Nouvelle commande
              </button>
            )}
          </div>
        )}

        <CategoryNav 
          categories={data.categories} 
          activeCategoryId={activeCategory} 
          onSelectCategory={setActiveCategory} 
        />

        <div className="menu-items-grid">
          {availableItems
            .filter(item => item.categoryId === activeCategory)
            .sort((a, b) => a.order - b.order)
            .map(item => (
              <MenuItemCard key={item.id} item={item} />
            ))
          }
        </div>
      </div>

      <CartFab onClick={() => setIsCartOpen(true)} />
      
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        tableNumber={scanMode ? tableNumber : undefined}
        onScanOrder={scanMode ? handleScanOrder : undefined}
      />
    </div>
  );
}
