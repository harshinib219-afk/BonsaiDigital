import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter,RouterProvider} from 'react-router-dom'
import Home from './pages/Home.jsx';
import Login from './components/Login.jsx';
import Signup from './components/Signup.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import Guide from './components/Guide.jsx';
import { GardenProvider } from './context/GardenContext.jsx'
import MyGarden from './components/MyGarden.jsx'

const router = createBrowserRouter([
  {
    path:'/',
    element:<App />,
    children:[
      {
        path:"/",
        element:<Home/>,
      },
      {
        path:"/login",
        element:<Login/>,
      },
      {
        path:"/signup",
        element:<Signup/>,
      },
      {
        path:"/guide",
        element:<Guide/>
      },
      {
        path:"/my-garden",
        element:<MyGarden />
      }
    ],
  },
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <GardenProvider>
    <RouterProvider router={router} />
    </GardenProvider>
    </AuthProvider>
  </StrictMode>,
)
