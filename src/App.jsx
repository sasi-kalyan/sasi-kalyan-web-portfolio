import Dev from './components/Dev.jsx';
import Navbar from './_static/Navbar.jsx';
import About from './_static/About.jsx';
import Footer from './_static/Footer.jsx';
import Root from './components/Root.jsx';
import Collection from './components/Collection.jsx';
import GitHub from './components/GitHub.jsx';
import {BrowserRouter, Routes, Route} from 'react-router-dom';

function App() {

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <section className="min-h-screen flex flex-col">
        <Navbar />
        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/root" element = {<Root />} />
          <Route path="/dev" element = {<Dev />} />
          <Route path="/collection" element = {<Collection />} />
          <Route path="/github" element = {<GitHub />} />
        </Routes>
        <Footer />
      </section>
    </BrowserRouter>
  )
}

export default App;