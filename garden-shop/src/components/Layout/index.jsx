import { Outlet } from 'react-router-dom';
import Header from '../Header';
import ContactSection from '../ContactSection';
import ScrollToTop from '../ScrollToTop';

export default function Layout() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Outlet />
      </main>
      <ContactSection />
    </>
  );
}
