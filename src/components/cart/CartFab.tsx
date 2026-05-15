import { useEffect, useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import './CartFab.css';

interface CartFabProps {
  onClick: () => void;
}

export function CartFab({ onClick }: CartFabProps) {
  const { totalItems, totalPrice } = useCart();
  const [bounce, setBounce] = useState(false);
  const [prevCount, setPrevCount] = useState(totalItems);

  useEffect(() => {
    if (totalItems > prevCount) {
      setBounce(true);
      const timer = setTimeout(() => setBounce(false), 400);
      return () => clearTimeout(timer);
    }
    setPrevCount(totalItems);
  }, [totalItems, prevCount]);

  return (
    <button
      className={`cart-fab ${totalItems === 0 ? 'cart-fab--empty' : ''} ${bounce ? 'cart-fab--bounce' : ''}`}
      onClick={onClick}
      aria-label={`Panier (${totalItems} articles)`}
    >
      <ShoppingCart size={22} />
      {totalItems > 0 && (
        <>
          <span className="cart-fab-badge">{totalItems}</span>
          <span className="cart-fab-price">{totalPrice.toLocaleString('fr-FR')} FCFA</span>
        </>
      )}
    </button>
  );
}
