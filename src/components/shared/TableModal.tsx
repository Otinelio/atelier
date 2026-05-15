import { useState } from 'react';
import { Hash } from 'lucide-react';
import './TableModal.css';

interface TableModalProps {
  onConfirm: (tableNumber: string) => void;
}

export function TableModal({ onConfirm }: TableModalProps) {
  const [table, setTable] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (table.trim()) {
      onConfirm(table.trim());
    }
  };

  return (
    <div className="table-modal-overlay">
      <div className="table-modal page-enter">
        <div className="table-modal-icon">
          <Hash size={40} />
        </div>
        <h2 className="table-modal-title">Votre numéro de table ?</h2>
        <p className="table-modal-subtitle">Entrez le numéro affiché sur votre table</p>
        
        <form onSubmit={handleSubmit} className="table-modal-form">
          <input 
            type="text" 
            value={table}
            onChange={(e) => setTable(e.target.value)}
            placeholder="ex : 12"
            autoFocus
            required
            className="table-modal-input"
          />
          <button type="submit" className="table-modal-btn">
            Confirmer
          </button>
        </form>
      </div>
    </div>
  );
}
