import { useState } from 'react';
import { LogOut, Save, Trash2, Copy, AlertCircle } from 'lucide-react';
import { useRestaurantData, resetRestaurantData, type RestaurantData } from '../../hooks/useRestaurantData';
import { useAuth } from '../../hooks/useAuth';
import './AdminDashboard.css';

const ADMIN_PASSWORD = "admin314lome";

export function AdminDashboard() {
  const { isAuthenticated, login, logout } = useAuth('admin');
  const { data, updateData } = useRestaurantData();
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'menu' | 'categories' | 'settings' | 'export'>('menu');
  const [localData, setLocalData] = useState<RestaurantData>(data);

  if (!isAuthenticated) {
    return (
      <div className="admin-login-page">
        <div className="admin-login-card page-enter">
          <h1 className="admin-logo">3.14</h1>
          <p className="admin-subtitle">Dashboard Administration</p>
          <form onSubmit={(e) => {
            e.preventDefault();
            if (password === ADMIN_PASSWORD) login();
            else alert('Mot de passe incorrect');
          }}>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="Mot de passe" 
              autoFocus 
            />
            <button type="submit">Connexion</button>
          </form>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    updateData(localData);
    alert('Modifications sauvegardées avec succès.');
  };

  const handleExport = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    alert('Configuration JSON copiée dans le presse-papier.');
  };

  const handleReset = () => {
    if (window.confirm('Voulez-vous vraiment réinitialiser toutes les données aux valeurs par défaut ? Cette action est irréversible.')) {
      const resetData = resetRestaurantData();
      setLocalData(resetData);
      alert('Données réinitialisées.');
    }
  };

  const toggleItemAvailability = (id: string) => {
    setLocalData(prev => ({
      ...prev,
      items: prev.items.map(item => item.id === id ? { ...item, available: !item.available } : item)
    }));
  };

  const deleteItem = (id: string) => {
    if (window.confirm('Supprimer ce plat ?')) {
      setLocalData(prev => ({
        ...prev,
        items: prev.items.filter(item => item.id !== id)
      }));
    }
  };

  return (
    <div className="admin-dashboard page-enter">
      <header className="admin-header">
        <div className="admin-brand">3.14 / Admin</div>
        <button className="admin-logout-btn" onClick={logout}>
          <LogOut size={16} /> Déconnexion
        </button>
      </header>

      <div className="admin-layout">
        <nav className="admin-sidebar">
          <button className={activeTab === 'menu' ? 'active' : ''} onClick={() => setActiveTab('menu')}>Menu</button>
          <button className={activeTab === 'categories' ? 'active' : ''} onClick={() => setActiveTab('categories')}>Catégories</button>
          <button className={activeTab === 'settings' ? 'active' : ''} onClick={() => setActiveTab('settings')}>Paramètres</button>
          <button className={activeTab === 'export' ? 'active' : ''} onClick={() => setActiveTab('export')}>Export & Reset</button>
        </nav>

        <main className="admin-content">
          <div className="admin-content-header">
            <h2>
              {activeTab === 'menu' && 'Gestion du Menu'}
              {activeTab === 'categories' && 'Gestion des Catégories'}
              {activeTab === 'settings' && 'Paramètres du Restaurant'}
              {activeTab === 'export' && 'Export et Réinitialisation'}
            </h2>
            {activeTab !== 'export' && (
              <button className="admin-save-btn" onClick={handleSave}>
                <Save size={16} /> Sauvegarder
              </button>
            )}
          </div>

          <div className="admin-panel">
            {activeTab === 'menu' && (
              <div className="admin-list">
                {localData.categories.sort((a,b) => a.order - b.order).map(cat => (
                  <div key={cat.id} className="admin-cat-section">
                    <h3>{cat.name}</h3>
                    <div className="admin-items-grid">
                      {localData.items.filter(i => i.categoryId === cat.id).map(item => (
                        <div key={item.id} className={`admin-item-card ${!item.available ? 'disabled' : ''}`}>
                          <div className="admin-item-info">
                            <strong>{item.name}</strong>
                            <span>{item.price} FCFA</span>
                          </div>
                          <div className="admin-item-actions">
                            <button onClick={() => toggleItemAvailability(item.id)}>
                              {item.available ? 'Masquer' : 'Afficher'}
                            </button>
                            <button onClick={() => deleteItem(item.id)} className="danger"><Trash2 size={16} /></button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="admin-form">
                <div className="form-group">
                  <label>Nom du restaurant</label>
                  <input 
                    type="text" 
                    value={localData.restaurant.name} 
                    onChange={e => setLocalData({...localData, restaurant: {...localData.restaurant, name: e.target.value}})} 
                  />
                </div>
                <div className="form-group">
                  <label>Tagline</label>
                  <input 
                    type="text" 
                    value={localData.restaurant.tagline} 
                    onChange={e => setLocalData({...localData, restaurant: {...localData.restaurant, tagline: e.target.value}})} 
                  />
                </div>
                <div className="form-group">
                  <label>WhatsApp (sans le +)</label>
                  <input 
                    type="text" 
                    value={localData.restaurant.whatsapp} 
                    onChange={e => setLocalData({...localData, restaurant: {...localData.restaurant, whatsapp: e.target.value}})} 
                  />
                </div>
                <div className="form-group">
                  <label>Horaires</label>
                  <input 
                    type="text" 
                    value={localData.restaurant.hours} 
                    onChange={e => setLocalData({...localData, restaurant: {...localData.restaurant, hours: e.target.value}})} 
                  />
                </div>
              </div>
            )}

            {activeTab === 'export' && (
              <div className="admin-export">
                <div className="export-note">
                  <AlertCircle size={20} />
                  <span>Les modifications sont visibles uniquement sur ce navigateur (localStorage). Pour persister pour tous les utilisateurs, exportez le JSON et mettez à jour DEFAULT_DATA dans le code source.</span>
                </div>
                <div className="export-actions">
                  <button className="export-btn" onClick={handleExport}>
                    <Copy size={16} /> Copier la config JSON
                  </button>
                  <button className="reset-btn" onClick={handleReset}>
                    <Trash2 size={16} /> Réinitialiser aux données par défaut
                  </button>
                </div>
                <pre className="json-preview">
                  {JSON.stringify(localData, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
