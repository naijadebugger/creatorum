// import { createBrowserRouter } from "react-router";
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import AudienceLayout from '../layouts/AudienceLayout'
import CreatorLayout from '../layouts/CreatorLayout'

import LandingPage from "../components/landing-page/LandingPage";
import Home from "../pages/Home";
import SignUp from "../pages/SignUp";
import UserProfile from "../pages/UserProfile";
// import AudienceView from '../pages/AudienceView/AudienceView'
import AudienceView from '../pages/AudienceView/AudienceView'
import AudienceViewProductDetails from "../pages/AudienceView/components/AudienceViewProductDetails";
// import 
import Features from "../pages/Features";
import Benefits from "../pages/Benefits";
import UserProfile from "../pages/UserProfile";

import AudienceView from '../pages/audience-view/AudienceView'
import DigitalDetailsPage from '../pages/audience-view/DigitalDetailsPage'
import ProductsDetailsPage from '../pages/audience-view/ProductsDetailsPage'
import FundItPage from '../pages/audience-view/FundItPage'
import AudienceViewCartPage from '../pages/audience-view/AudienceViewCartPage';

// import DigitalDetailsPage from '../features/audience-view/cards/digital/DigitalDetails'
// import ProductsDetails from '../features/audience-view/cards/products/ProductsDetails'
// import FundItDetails from '../features/audience-view/cards/fund-it/FundItDetails'
// import Cart from 'features/audience-view/sub-views/Cart';
import AudienceViewCheckoutPage from '../pages/audience-view/AudienceViewCheckoutPage'

import CreatorView from '../pages/creator-view/CreatorView'
import InsightPage from '../pages/creator-view/CreatorView'
import ProfilePage from '../pages/creator-view/profile/CreatorProfilePage'
import StorePage from '../pages/creator-view/StorePage'
import WalletPage from '../pages/creator-view/WalletPage'

const router = createBrowserRouter([

    {
        path: "/",
        element: <MainLayout />,
        children:[
            { index:true, element: <LandingPage /> },
            { path: "products/:slug", element: <AudienceViewProductDetails/> },
            // { index: true, element: <Home/> },
            { path: "home", element: <Home/> },
            { path: "sign-up", element: <SignUp/>},
            { path: "user-profile", element: <UserProfile/>},
            { path: "audience-view", element: <AudienceView />},
        ]
    },

    {
        path: "/audience-view",
        element: <AudienceLayout />, 
        children: [
            { index: true, element: <AudienceView /> },
            { path: "gadgets-and-things/digital/:slug", element: <DigitalDetailsPage /> },
            { path: "gadgets-and-things/products/:slug", element: <ProductsDetailsPage /> },
            { path: "gadgets-and-things/fund-it/:slug", element: <FundItPage />},
            { path: "gadgets-and-things/products/your-cart", element: <AudienceViewCartPage />},
            { path: "gadgets-and-things/products/check-out", element: <AudienceViewCheckoutPage />},
        ]
    },

    // {
    //     path: "/creator",
    //     element: <CreatorLayout />,
    //     children: [
    //         {index: true, element: <Dashboard />},
    //         {path: "profile", element: <ProfilePage />},
    //         // { path: "insights", element: <InsightPage />},
    //         // { path: "store", element: <StorePage /> },
    //         // { path: "wallet", element: <WalletPage /> },
    //     ]
    // }

    {
        path: "/creator",
        element: <CreatorLayout />,
        children: [
            {index: true, element: <CreatorView />},
            {path: "profile", element: <ProfilePage />},
            // { path: "insights", element: <InsightPage />},
            // { path: "store", element: <StorePage /> },
            // { path: "wallet", element: <WalletPage /> },
        ]
    }
    
]);

export default router