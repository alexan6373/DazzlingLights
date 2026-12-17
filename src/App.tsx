import { Home } from './pages/Home'
import { About } from './pages/About'

import React from 'react';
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
