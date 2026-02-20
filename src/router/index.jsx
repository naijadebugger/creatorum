// import { createBrowserRouter } from "react-router";
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import LandingPage from "../components/landing-page/LandingPage";
import Home from "../pages/Home";
import SignUp from "../pages/SignUp";
import UserProfile from "../pages/UserProfile";
// import AudienceView from '../pages/AudienceView/AudienceView'
import AudienceView from '../pages/AudienceView/AudienceView'
import AudienceViewProductDetails from "../pages/AudienceView/components/AudienceViewProductDetails";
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
            { path: "products/:slug", element: <AudienceViewProductDetails/> },
            // { index: true, element: <Home/> },
            { path: "home", element: <Home/> },
            // { path: ":slug", element: <ProductDetails/> },
            { path: "sign-up", element: <SignUp/>},
            { path: "user-profile", element: <UserProfile/>},
            { path: "audience-view", element: <AudienceView />},
        ]
    },
]);

export default router