import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../pages/RootLayout";

const AppRouter = createBrowserRouter([
    {
        element: <RootLayout />,
        children: [
            {
                path: "/",
                lazy: () => import("../pages/Home").then(({ default: Home }) => ({ element: <Home /> }))
            },
            {
                path: "/home",
                lazy: () => import("../pages/Home").then(({ default: Home }) => ({ element: <Home /> }))
            },
            {
                path: "/proker",
                lazy: () => import("../pages/Proker").then(({ default: Proker }) => ({ element: <Proker /> }))
            },
            {
                path: "/proker:id",
                lazy: () => import("../pages/Details").then(({ default: Details }) => ({ element: <Details /> }))
            },
            {
                path: "/gallery",
                lazy: () => import("../pages/Gallery").then(({ default: Gallery }) => ({ element: <Gallery /> }))
            },
            {
                path: "/team",
                lazy: () => import("../pages/Team").then(({ default: Team }) => ({ element: <Team /> }))
            },
            {
                path: "*",
                lazy: () => import("../pages/NotFound").then(({ default: NotFound }) => ({ element: <NotFound /> }))
            }
        ]
    }
])

export default AppRouter;