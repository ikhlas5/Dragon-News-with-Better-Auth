import BreakingNews from '@/componetnts/shared/BreakingNews/BreakingNews';
import Header from '@/componetnts/shared/header/Header';
import Navbar from '@/componetnts/shared/Navbar/Navbar';
import React from 'react';

const MainLayout  = ({children}) => {
    return (
        <div>
            <Header />
            <BreakingNews />
            <Navbar/>
            {children}
        </div>
    );
};

export default MainLayout ;