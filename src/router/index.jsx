// import { createBrowserRouter } from "react-router";
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import LandingPage from "../components/landing-page/LandingPage";
import Home from "../pages/Home";
import SignUp from "../pages/SignUp";
import Features from "../pages/Features";
import Benefits from "../pages/Benefits";
import AboutUs from "../pages/AboutUs";
import UserProfile from "../pages/UserProfile";
import AudienceView from '../pages/AudienceView/AudienceView'
// import AudienceViewProductDetails from '../pages/AudienceView/components/cards/digital/DigitalDetails'
import DigitalDetails from '../pages/AudienceView/components/cards/digital/DigitalDetails'
import ProductsDetails from '../pages/AudienceView/components/cards/products/ProductsDetails'
import Cart from '../pages/AudienceView/sub-views/Cart';
import Checkout from '../pages/AudienceView/sub-views/Checkout'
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
            { path: "about-us", element: <AboutUs /> },
            // { path: "categories", element: <Categories/> },
            // { path: 'cart-page', element: <Cart/>}
            { path: "user-profile", element: <UserProfile/>},
            { path: "features", element: <Features />},
            { path: "benefits", element: <Benefits />},
            { path: "audience-view", element: <AudienceView />},
            { path: "audience-view/gadgets-and-things/digital/:slug", element: <DigitalDetails/> },
            { path: "audience-view/gadgets-and-things/products/:slug", element: <ProductsDetails /> },
            { path: "audience-view/gadgets-and-things/products/your-cart", element: <Cart />},
            { path: "audience-view/gadgets-and-things/products/check-out", element: <Checkout />},
        ]
    },
]);

export default router