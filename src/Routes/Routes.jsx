import { createBrowserRouter } from "react-router";
import MainLayout from "../Layouts/MainLayout";
import Home from "../Pages/Home";
import ErrorPage from "../Component/ErrorPage";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import BrowseTasks from "../Pages/BrowseTasks";
import AddTask from "../Pages/AddTask";
import MyPostedTasks from "../Pages/PostedTasks";
import ContactDetails from "../Component/ContactDetails";
import Terms from "../Component/Terms";
import PrivateRoute from "../Provider/PrivateRoute";
import TaskDetails from "../Pages/TaskDetails";
import PostedTaskCard from "../Component/PostedTaskCard";
import UpdateTask from "../Pages/UpdateTask";
import Loading from "../Component/Loading";

const router = createBrowserRouter([
    {
        path: "/",
        Component: MainLayout,
        children: [
            {
                index: true,
                loader: () => fetch(`https://b11a10-freelance-server-side.vercel.app/featuredTasks`),
                Component: Home,
                hydrateFallbackElement: <Loading></Loading>,
            },
            {
                path: "/login",
                Component: Login
            },
            {
                path: "/register",
                Component: Register
            },
            {
                path: "/browseTasks",
                loader: () => fetch('https://b11a10-freelance-server-side.vercel.app/tasks'),
                Component: BrowseTasks,
                hydrateFallbackElement: <Loading></Loading>,
            },
            {
                path: "/addTask",
                element: <PrivateRoute>
                    <AddTask />
                </PrivateRoute>
            },
            {
                path: "/myPostedTasks",
                loader: () => fetch('https://b11a10-freelance-server-side.vercel.app/tasks'),
                hydrateFallbackElement: <Loading></Loading>,
                element: <PrivateRoute>
                    <MyPostedTasks />
                </PrivateRoute>
            },
            {
                path: "/contactDetails",
                Component: ContactDetails
            },
            {
                path: "/terms",
                Component: Terms
            },
            {
                path: "/postedTasks",
                Component: MyPostedTasks
            },
            {
                path: "/taskDetails/:id",
                loader: ({ params }) => fetch(`https://b11a10-freelance-server-side.vercel.app/tasks/${params.id}`),
                hydrateFallbackElement: <Loading></Loading>,
                element: (
                    <PrivateRoute>
                        <TaskDetails />
                    </PrivateRoute>
                )
            },
            {
                path: "/postedTasksCard",
                loader: () => fetch(`https://b11a10-freelance-server-side.vercel.app/tasks`),
                hydrateFallbackElement: <Loading></Loading>,
                Component: PostedTaskCard
            },
            {
                path: "/updateTask/:id",
                loader: ({ params }) => fetch(`https://b11a10-freelance-server-side.vercel.app/tasks/${params.id}`),
                hydrateFallbackElement: <Loading></Loading>,
                element: (
                    <PrivateRoute>
                        <UpdateTask></UpdateTask>
                    </PrivateRoute>
                )
            },

        ]
    },
    {
        path: "/*",
        Component: ErrorPage
    }
]);

export default router;