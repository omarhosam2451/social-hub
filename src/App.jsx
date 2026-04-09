import { BrowserRouter, createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Register from "./components/register/Register";
import Login from "./components/login/Login";
import Home from "../home/Home";
import Feed from "../home/Feed";
import Profile from "../home/Profile";
import Notification from './../home/Notificaion';
import PostComments from "../home/PostComments";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Login /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      {
        path: "home",
        element: (
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        ),
        children: [
          { index: true, element: <Feed /> },
          { path: "feed", element: <Feed /> },
          { path: "post/:id/comments", element: <PostComments /> },
          { path: "profile/:id?", element: <Profile /> },
          { path: "profile", element: <Profile /> },
          { path: "notification", element: <Notification /> },
        ],
      },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={routes} />
    </>
  );
}

export default App;