import { useState, useEffect, useRef } from 'react';
import { LogOut, Archive, Clock, Flame, BellRing, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import './CuisineBoard.css';

const CUISINE_PASSWORD = "cuisine314";

interface OrderItem {
  name: string;
  qty: number;
  unitPrice: number;
  price: number;
}

interface Order {
  id: string;
  tableNumber: string;
  items: OrderItem[];
  note: string;
  total: number;
  status: 'pending' | 'preparing' | 'ready' | 'served';
  timestamp: number;
  statusUpdatedAt: number;
}

export function CuisineBoard() {
  const { isAuthenticated, login, logout } = useAuth('cuisine');
  const [password, setPassword] = useState('');
  const [currentTime, setCurrentTime] = useState<string>('');
  const [orders, setOrders] = useState<Order[]>([]);
  const prevOrdersRef = useRef<Order[]>([]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchOrders = () => {
      const stored = JSON.parse(localStorage.getItem('legrm_orders') || '[]');
      setOrders(stored);

      // Check for new orders
      if (prevOrdersRef.current.length > 0) {
        const prevIds = prevOrdersRef.current.map(o => o.id);
        const newOrders = stored.filter((o: Order) => !prevIds.includes(o.id) && o.status === 'pending');
        if (newOrders.length > 0) {
          playOrderBeep();
          setTimeout(playOrderBeep, 250);
        }
      }
      prevOrdersRef.current = stored;
    };

    fetchOrders();
    const interval = setInterval(fetchOrders, 3000);
    
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'legrm_orders') fetchOrders();
    };
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [isAuthenticated]);

  const playOrderBeep = () => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.setValueAtTime(1100, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.4);
    } catch {}
  };

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    const newOrders = orders.map(o => {
      if (o.id === orderId) {
        return { ...o, status: newStatus, statusUpdatedAt: Date.now() };
      }
      return o;
    });
    setOrders(newOrders);
    prevOrdersRef.current = newOrders;
    localStorage.setItem('legrm_orders', JSON.stringify(newOrders));
  };

  const archiveServed = () => {
    if (window.confirm('Archiver les commandes servies depuis plus de 2 heures ?')) {
      const cutoff = Date.now() - 2 * 60 * 60 * 1000;
      const filtered = orders.filter(o => !(o.status === "served" && o.statusUpdatedAt < cutoff));
      setOrders(filtered);
      prevOrdersRef.current = filtered;
      localStorage.setItem('legrm_orders', JSON.stringify(filtered));
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="cuisine-login-page">
        <div className="cuisine-login-card page-enter">
          <h1 className="cuisine-login-title">3.14 / Cuisine</h1>
          <form onSubmit={(e) => {
            e.preventDefault();
            if (password === CUISINE_PASSWORD) login();
            else alert('Mot de passe incorrect');
          }}>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="Mot de passe brigade" 
              autoFocus 
            />
            <button type="submit">Entrer</button>
          </form>
        </div>
      </div>
    );
  }

  const activeCount = orders.filter(o => o.status === 'pending' || o.status === 'preparing').length;

  const renderColumn = (status: Order['status'], icon: any, title: string, color: string) => {
    let colOrders = orders.filter(o => o.status === status);
    if (status === 'served') {
      colOrders = colOrders.sort((a,b) => b.statusUpdatedAt - a.statusUpdatedAt).slice(0, 10);
    } else {
      colOrders = colOrders.sort((a,b) => a.timestamp - b.timestamp);
    }

    return (
      <div className="kanban-col">
        <div className="kanban-header" style={{ borderBottomColor: color }}>
          <div className="kanban-header-title" style={{ color }}>
            {icon} {title}
          </div>
          <div className="kanban-badge" style={{ backgroundColor: color }}>{colOrders.length}</div>
        </div>
        <div className="kanban-list">
          {colOrders.map(order => {
            const minutesElapsed = Math.floor((Date.now() - order.timestamp) / 60000);
            let timeColor = 'rgba(255,255,255,0.5)';
            if (status !== 'served' && status !== 'ready') {
              if (minutesElapsed >= 20) timeColor = '#C9603A';
              else if (minutesElapsed >= 10) timeColor = '#D4AF37';
            }

            return (
              <div key={order.id} className="order-card" style={{ borderLeftColor: color }}>
                <div className="order-card-header">
                  <span className="order-table">Table {order.tableNumber}</span>
                  <span className="order-time" style={{ color: timeColor }}>
                    Il y a {minutesElapsed} min
                  </span>
                </div>
                
                <div className="order-items">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="order-item-line">
                      <span className="qty">{item.qty}×</span> {item.name}
                    </div>
                  ))}
                </div>

                {order.note && (
                  <div className="order-note">
                    <AlertCircle size={14} />
                    <span>{order.note}</span>
                  </div>
                )}

                {status === 'pending' && (
                  <button className="action-btn btn-pending" onClick={() => updateOrderStatus(order.id, 'preparing')}>
                    Prendre en charge
                  </button>
                )}
                {status === 'preparing' && (
                  <button className="action-btn btn-preparing" onClick={() => updateOrderStatus(order.id, 'ready')}>
                    Commande prête
                  </button>
                )}
                {status === 'ready' && (
                  <button className="action-btn btn-ready" onClick={() => updateOrderStatus(order.id, 'served')}>
                    Marquer servie
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="cuisine-board page-enter">
      <header className="cuisine-topbar">
        <div className="cuisine-brand">CUISINE</div>
        <div className="cuisine-time">{currentTime}</div>
        <div className="cuisine-actions">
          <div className="cuisine-active-badge">
            <Flame size={14} /> {activeCount} actives
          </div>
          <button className="cuisine-btn" onClick={archiveServed} title="Archiver les commandes servies">
            <Archive size={16} />
          </button>
          <button className="cuisine-btn" onClick={logout} title="Déconnexion">
            <LogOut size={16} />
          </button>
        </div>
      </header>

      <div className="kanban-board">
        {renderColumn('pending', <Clock size={18} />, 'EN ATTENTE', '#D4AF37')}
        {renderColumn('preparing', <Flame size={18} />, 'EN PRÉPARATION', '#C9603A')}
        {renderColumn('ready', <BellRing size={18} />, 'PRÊT', '#2E7D59')}
        {renderColumn('served', <CheckCircle size={18} />, 'SERVI', 'rgba(255,255,255,0.25)')}
      </div>
    </div>
  );
}
