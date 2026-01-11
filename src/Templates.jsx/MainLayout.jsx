import React from 'react'
import Footer from './Footer'

const MainLayout = ({children}) => {
  return (
    <>
    <Navbar/>
    {children}
    </>
  );
};

export default MainLayout