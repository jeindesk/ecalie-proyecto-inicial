import Hero from './components/Hero';
import History from './components/History';
import Purpose from './components/Purpose';
import CoffeeInfo from './components/CoffeeInfo';
import Products from './components/Products';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <History />
      <Purpose />
      <CoffeeInfo />
      <Products />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;