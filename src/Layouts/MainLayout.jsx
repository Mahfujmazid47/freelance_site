import React, { Suspense } from 'react';
import { Outlet, useNavigation } from 'react-router';
import Loading from '../Component/Loading';
import Navbar from '../Component/Navbar';
import Footer from '../Component/Footer';

const MainLayout = () => {
    const {state} = useNavigation();
    return (
        <div>
            <nav>
                <Navbar></Navbar>
            </nav>

            <main>
                <Suspense fallback={<Loading></Loading>}>
                    {state == "loading" ? <Loading></Loading> : <Outlet></Outlet>}
                </Suspense>
            </main>

            <footer>
                <Footer></Footer>
            </footer>
        </div>
    );
};

export default MainLayout;