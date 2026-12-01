import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider } from './store';
import { Navbar, Footer, Toast, EmergencyFab, CookieNotice } from './components/layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Artisans from './pages/Artisans';
import ArtisanDetail from './pages/ArtisanDetail';
import { HowItWorks, Join, Support } from './pages/Info';
import Report from './pages/Report';
import Admin from './pages/Admin';
import PolicyPage from './pages/Policies';
import { SeasonalSnow } from './components/SeasonalGreetings';
export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <div className="min-h-screen">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/artisans" element={<Artisans />} />
            <Route path="/artisan/:id" element={<ArtisanDetail />} />
            <Route path="/book" element={<Navigate to="/artisans" replace />} />
            <Route path="/jobs" element={<Navigate to="/artisans" replace />} />
            <Route path="/report" element={<Report />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/join" element={<Join />} />
            <Route path="/support" element={<Support />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/privacy" element={<PolicyPage kind="privacy" />} />
            <Route path="/terms" element={<PolicyPage kind="terms" />} />
            <Route path="/refunds" element={<PolicyPage kind="refund" />} />
            <Route path="*" element={<Home />} />
          </Routes>
          <Footer />
          <EmergencyFab />
          <Toast />
          <CookieNotice />
          <SeasonalSnow />
        </div>
      </BrowserRouter>
    </StoreProvider>
  );
}
