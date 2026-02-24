import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router'
import { RouterProvider } from 'react-router'
import {About,Contact,Home,User,Github,githubInfoLoader} from "./components"
import Layout from "./Layout"

// let router = createBrowserRouter([
//   {
//     path : "/",
//     element : <Layout />,
//     children : [
//       {
//         path : "",
//         element : <Home />
//       },
//       {
//         path : "/contact",
//         element : <Contact />
//       },
//       {
//         path : "/about",
//         element : <About />
//       }
//     ]
//   }
// ])

let router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route path="" element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
      <Route path="/user/:userId" element={<User />} />
      
      <Route 
      path="/github" 
      element={<Github />} 
      loader={githubInfoLoader}
      />
    </Route>
  )
)





createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
