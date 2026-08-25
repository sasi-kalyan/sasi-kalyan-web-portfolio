import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import Navbar from './components/Navbar'
import Profile from './components/Profile'
import './App.css'
import Footer from './components/Footer'

function App() {
  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <div className="app">
        <Navbar />
        <Profile />
        <Footer />
      </div>
    </StrictMode>
  )
}

export default App;