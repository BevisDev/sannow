import Footer from "components/Footer";
import Header from "components/Header";
import MainContent from "components/MainContent";
import Menu from "components/sections/Menu";

export default function Home() {
  return (
    <section>
      {/* Header */}
      <Header />

      {/* Menu */}
      <Menu />

      {/* Main */}
      <MainContent />

      {/* Footer */}
      <Footer />
    </section>
  );
}
