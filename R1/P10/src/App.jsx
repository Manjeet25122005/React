import React from 'react';
import './App.css';
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Navbar from './component/Navbar';
import Home from './component/Home';
import About from './component/About';
import Dashboard from './component/Dashboard';
import ParamComp from './component/ParamComp';
import Reports from './component/Reports';
import Mocktest from './component/Mocktest';
import Course from './component/Course';
import NotFound from './component/NotFound';

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <div>
        <Navbar />
        <Home />
      </div>
    )
  },
  {
    path: "/about",
    element: (
      <div>
        <Navbar />
        <About />
      </div>
    )
  },
  {
    path:"/student/:id",
    element:
    <div>
      <Navbar/>
      <ParamComp/>
    </div>
  },
  {
    path: "/dashboard",
    element: (
      <div>
        <Navbar />
        <Dashboard />
      </div>
    ),
    children: [
        {
          path:'course',
          element:<Course/>
        },
        {
          path:'mock-test',
          element:<Mocktest/>
        },
        {
          path:'reports',
          element:<Reports/>
        }
      ]
  },
  {
  path:'*',
  element: <NotFound/>
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
