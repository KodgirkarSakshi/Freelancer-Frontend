import React from 'react';
import AppRouter from './router';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => (
  <>
    <AppRouter />
    <ToastContainer position="top-center" autoClose={3000} />
  </>
);

export default App;
