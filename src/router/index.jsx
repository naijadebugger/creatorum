// import { createBrowserRouter } from "react-router";
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import LandingPage from "../components/landing-page/LandingPage";
import Home from "../pages/Home";
import SignUp from "../pages/SignUp";
import AboutUs from "../pages/AboutUs";
import UserProfile from "../pages/UserProfile";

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

        ]
    },
]);

export default router