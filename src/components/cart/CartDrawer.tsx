import { useState } from 'react';
import { ShoppingCart, Minus, Plus, Trash2, MessageCircle, X } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useRestaurantData } from '../../hooks/useRestaurantData';
import './CartDrawer.css';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  tableNumber?: string;
  onScanOrder?: (cartItems: any[], note: string) => void;
}

export function CartDrawer({ isOpen, onClose, tableNumber, onScanOrder }: CartDrawerProps) {
  const { cart, addToCart, decrementQuantity, removeFromCart, totalPrice, clearCart } = useCart();
  const { data } = useRestaurantData();
  const [note, setNote] = useState('');

  if (!isOpen) return null;

  const handleOrder = () => {
    if (cart.length === 0) return;

    if (onScanOrder) {
      onScanOrder(cart, note);
      clearCart();
      onClose();
      return;
    }

    // Public mode
    const itemsList = cart.map(item => `${item.qty}x ${item.name}`).join('\n');
    const message = `Commande :\n${itemsList}\n\nTotal : ${totalPrice.toLocaleString('fr-FR')} FCFA\n\nNote: ${note || 'Aucune'}`;
    window.open(`https://wa.me/${data.restaurant.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
    clearCart();
    onClose();
  };

  return (
    <>
      <div className="cart-drawer-overlay" onClick={onClose}></div>
      <div className="cart-drawer">
        <div className="cart-drawer-handle" onClick={onClose}></div>
        
        <div className="cart-drawer-header">
          <h2 className="cart-drawer-title">Votre commande</h2>
          {tableNumber && <span className="cart-table-badge">Table {tableNumber}</span>}
          <button className="cart-close-btn" onClick={onClose}><X size={24} /></button>
        </div>

        <div className="cart-drawer-content">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <ShoppingCart size={48} className="cart-empty-icon" />
              <p>Votre panier est vide</p>
            </div>
          ) : (
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-info">
                    <span className="cart-item-name">{item.name}</span>
                    <span className="cart-item-price">{(item.price * item.qty).toLocaleString('fr-FR')} FCFA</span>
                  </div>
                  <div className="cart-item-actions">
                    <div className="cart-qty-controls">
                      <button onClick={() => decrementQuantity(item.id)}><Minus size={14} /></button>
                      <span>{item.qty}</span>
                      <button onClick={() => addToCart(item)}><Plus size={14} /></button>
                    </div>
                    <button className="cart-remove-btn" onClick={() => removeFromCart(item.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-drawer-footer">
            <textarea 
              className="cart-note" 
              placeholder="Note pour la cuisine (optionnel)" 
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
            ></textarea>
            
            <div className="cart-total">
              <span>Total</span>
              <span>{totalPrice.toLocaleString('fr-FR')} FCFA</span>
            </div>
            
            <button className="cart-checkout-btn" onClick={handleOrder}>
              <MessageCircle size={20} />
              Commander via WhatsApp
            </button>
          </div>
        )}
      </div>
    </>
  );
}
