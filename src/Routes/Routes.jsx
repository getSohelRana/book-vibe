import React from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../pages/Root/Root';
import ErrowPage from '../pages/Root/ErrowPage/ErrowPage';
import Home from '../pages/Home/Home';

export const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        errorElement: <ErrowPage></ErrowPage>,
        children: [
            {
                index: true, 
                path: '/',
                loader : () => fetch('./booksData.json'),
                Component: Home,
            }
        ]
    },
    
])