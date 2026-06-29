import {Outlet} from 'react-router-dom';
import './App.css'
import Navbar from './components/Navbar'
import { useS } from 'react';
function App() {
 

  return (
    <div className='app'>
          <Navbar></Navbar>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default App
