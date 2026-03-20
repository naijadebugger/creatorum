// import { createBrowserRouter } from "react-router";
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import LandingPage from "../components/landing-page/LandingPage";
import Home from "../pages/Home";
import SignUp from "../pages/SignUp";
import Features from "../pages/Features";
import Benefits from "../pages/Benefits";
import UserProfile from "../pages/UserProfile";
import AudienceView from '../pages/AudienceView'
// import AudienceViewProductDetails from '../pages/AudienceView/components/cards/digital/DigitalDetails'
import DigitalDetails from '../components/audience-view/cards/digital/DigitalDetails'
import ProductsDetails from '../components/audience-view/cards/products/ProductsDetails'
import FundItDetails from '../components/audience-view/cards/fund-it/FundItDetails'
// import Cart from 'components/audience-view/sub-views/Cart';
import Cart from '../components/audience-view/sub-views/Cart';
import Checkout from '../components/audience-view/sub-views/Checkout'
// import ProductsCard from "../pages/AudienceView/components/cards/products/ProductsCard";
// AudienceViewProductDetails
// import 

const router = createBrowserRouter([
    // {
    //     path: "/",
    //     element: <SignUp />
    // },
    // { path: "/", element: <LandingPage /> },

    {
        // path: "/main",
        // path: "/home",
        path: "/",
        element: <MainLayout />,
        children:[
            // { path: "/", element: <LandingPage /> },
            { index:true, element: <LandingPage /> },
            // { index: true, element: <Home/> },
            { path: "home", element: <Home/> },
            { path: "sign-up", element: <SignUp/>},
            // { path: "categories", element: <Categories/> },
            // { path: 'cart-page', element: <Cart/>}
            { path: "user-profile", element: <UserProfile/>},
            { path: "features", element: <Features />},
            { path: "benefits", element: <Benefits />},
            { path: "audience-view", element: <AudienceView />},
            { path: "audience-view/gadgets-and-things/digital/:slug", element: <DigitalDetails/> },
            { path: "audience-view/gadgets-and-things/products/:slug", element: <ProductsDetails /> },
            { path: "audience-view/gadgets-and-things/fund-it/:slug", element: <FundItDetails />},
            { path: "audience-view/gadgets-and-things/products/your-cart", element: <Cart />},
            { path: "audience-view/gadgets-and-things/products/check-out", element: <Checkout />},
        ]
    },
]);

export default router