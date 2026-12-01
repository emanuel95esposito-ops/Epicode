import './App.css';
import BookList from './components/BookList.jsx';
import Footer from './components/Footer.jsx';
import Navigation from './components/Navigation.jsx';
import Welcome from './components/Welcome.jsx';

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