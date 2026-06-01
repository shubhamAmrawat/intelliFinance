import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { PortfolioProvider } from './context/PortfolioContext';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { FDCompare } from './pages/FDCompare';
import { RDCompare } from './pages/RDCompare';
import { Calculators } from './pages/Calculators';
import { Dashboard } from './pages/Dashboard';
import { ProductDetails } from './pages/ProductDetails';
import { Login } from './pages/Login';
import { NativeYield } from './pages/NativeYield';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <PortfolioProvider>
          <BrowserRouter>
            <div className="flex flex-col min-h-screen transition-colors duration-300">
              {/* Navigation Header */}
              <Navbar />

              {/* Main Page Area */}
              <div className="flex-1 w-full bg-[#fcfcfd] dark:bg-[#09090b]">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/compare-fd" element={<FDCompare />} />
                  <Route path="/compare-rd" element={<RDCompare />} />
                  <Route path="/calculators" element={<Calculators />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/product/:bankId" element={<ProductDetails />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/invest-natively" element={<NativeYield />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </div>

              {/* Footer containing trust declarations */}
              <Footer />
            </div>
          </BrowserRouter>
        </PortfolioProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

