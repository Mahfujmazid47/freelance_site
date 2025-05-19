import React, { Suspense } from 'react';
import { Outlet } from 'react-router';
import Loading from '../Component/Loading';
import Navbar from '../Component/Navbar';

const MainLayout = () => {
    return (
        <div>
            <nav>
                <Navbar></Navbar>
            </nav>
            <div>
                <Suspense fallback={<Loading></Loading>}>
                    <Outlet></Outlet>
                </Suspense>
            </div>
        </div>
    );
};

export default MainLayout;