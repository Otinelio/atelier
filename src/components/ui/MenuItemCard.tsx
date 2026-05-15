import { Plus, Minus } from 'lucide-react';
import type { MenuItem } from '../../hooks/useRestaurantData';
import { useCart } from '../../contexts/CartContext';
import './MenuItemCard.css';

interface MenuItemCardProps {
  item: MenuItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  const { cart, addToCart, decrementQuantity } = useCart();
  const cartItem = cart.find((i) => i.id === item.id);
  const qty = cartItem ? cartItem.qty : 0;

  return (
    <div className="menu-item-card page-enter">
      <div className="menu-item-img-container">
        <img src={item.imageUrl} alt={item.name} className="menu-item-img" />
      </div>
      <div className="menu-item-content">
        <div className="menu-item-header">
          <h3 className="menu-item-name">{item.name}</h3>
        </div>
        <p className="menu-item-desc">{item.description}</p>
        
        <div className="menu-item-footer">
          <div className="menu-item-price">{item.price.toLocaleString('fr-FR')} FCFA</div>
          
          <div className="menu-item-actions">
            {qty > 0 ? (
              <div className="menu-item-qty-controls animate-spring">
                <button className="qty-btn" onClick={() => decrementQuantity(item.id)}>
                  <Minus size={18} />
                </button>
                <span className="qty-count">{qty}</span>
                <button className="qty-btn add" onClick={() => addToCart(item)}>
                  <Plus size={18} />
                </button>
              </div>
            ) : (
              <button className="add-btn" onClick={() => addToCart(item)}>
                <Plus size={18} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
