import React from "react";
import { Outlet } from "react-router-dom";
import Navigation from "../Navigation/Navigation";
import DemoBanner from "../Common/DemoBanner/DemoBanner";
import DemoNotice from "../Common/DemoNotice/DemoNotice";
import { useLocation } from 'react-router-dom';

const Layout = () => {
    const location = useLocation();
    const mainRoute = location.pathname.split('/')[1];
    const secondaryRoute = location.pathname.split('/')[2];
    const noNavBarMainRoutes = ['account', 'verification', 'csv'];
    const noNavBarSecondaryRoutes = ['withdraw', 'deposit']
    const isHomeRoute = location.pathname === '/';
    const showNav = isHomeRoute || 
                (!noNavBarMainRoutes.includes(mainRoute) && 
                 !noNavBarSecondaryRoutes.includes(secondaryRoute));

    return (
        <div className={`inner-wrap ${showNav ? '' : 'no-padding'}`}>
            <DemoBanner />
            <Outlet />
            {showNav && <Navigation />}
            <DemoNotice />
        </div>
    );
};

export default Layout;
