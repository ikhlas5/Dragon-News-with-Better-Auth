import Header from '@/componetnts/shared/header/Header';
import React from 'react';

const DetailsLayout = ({ children }) => {
    return (
        <div>
            <Header/>
            {children}
        </div>
    );
};

export default DetailsLayout;