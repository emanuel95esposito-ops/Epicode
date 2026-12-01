import './App.css';
import BookList from './components/BookList.jsx';
import Footer from './components/fixedComponents/Footer.jsx';
import Navigation from './components/fixedComponents/Navigation.jsx';
import Welcome from './components/fixedComponents/Welcome.jsx';

function App() {
  return (
    <>
      <Navigation />
      <Welcome />
      <BookList />
      <Footer />
    </>
  );
}

export default App;