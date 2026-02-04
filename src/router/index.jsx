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
            // { path: ":slug", element: <ProductDetails/> },
            { path: "sign-up", element: <SignUp/>},
            { path: "about-us", element: <AboutUs /> },
            // { path: "categories", element: <Categories/> },
            // { path: 'cart-page', element: <Cart/>}
            { path: "user-profile", element: <UserProfile/>},
            { path: "features", element: <Features />},
            { path: "benefits", element: <Benefits />},
        ]
    },
]);

export default router