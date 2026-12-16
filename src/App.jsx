import React from 'react';
import { Home } from './pages/Home.jsx'
import { About } from './pages/About.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const router = createBrowserRouter([
    { path: '/', element: <Home /> },
    { path: '/about', element: <About /> }
]);

export default function App() {
    return (
        <RouterProvider router={router} />
    );
}
