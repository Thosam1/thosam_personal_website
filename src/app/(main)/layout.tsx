import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer';
import Newsletter from '@/components/Newsletter';
import ScrollToTopButton from '@/components/ScrollToTopButton';

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar/>
      <main>
        {children}
      </main>
      <ScrollToTopButton/>
      <Newsletter/>
      <Footer/>
    </>
  );
}
