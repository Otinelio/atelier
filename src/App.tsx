import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/public/Home';
import { About } from './pages/public/About';
import { Contact } from './pages/public/Contact';
import { MenuPage } from './pages/menu/MenuPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { CuisineBoard } from './pages/kitchen/CuisineBoard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/menu" element={<MenuPage scanMode={false} />} />
          <Route path="/menu/scan" element={<MenuPage scanMode={true} />} />
        </Route>
        
        {/* Restricted routes outside Layout to not show public navbar/footer */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/cuisine" element={<CuisineBoard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
