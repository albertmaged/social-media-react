import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import MainLayout from "./Layout/MainLayout";
import Profile from "./Pages/Profile";
import NotFound from "./Pages/NotFound";
import Feed from "./Pages/Feed";
import AuthLayaout from "./Layout/AuthLayaout";
import SignIn from "./Pages/SignIn";
import SignUp from "./Pages/SignUp";
import ProtectedRoute from "./Routes/ProtectedRoute";
import GuestRoute from "./Routes/GuestRoute";
import AuthContextProvider from "./Contexts/authContext";
import PostDetails from "./components/postDetails";
import { ToastProvider } from "@heroui/toast";
const router = createBrowserRouter([
  {
    path: "",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: (
          <ProtectedRoute>
            <Feed />
          </ProtectedRoute>
        ),
      },
      {
        path: ":postId",
        element: (
          <ProtectedRoute>
            <PostDetails />
          </ProtectedRoute>
        ),
      },
      {
        path: "/profile",
        element: (
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        ),
      },
      {
        path: "/auth",
        element: <AuthLayaout />,
        children: [
          {
            path: "signin",
            element: (
              <GuestRoute>
                <SignIn />
              </GuestRoute>
            ),
          },
          {
            path: "signup",
            element: (
              <GuestRoute>
                <SignUp />
              </GuestRoute>
            ),
          },
        ],
      },
    ],
  },

  {
    path: "*",
    element: <NotFound />,
  },
]);

function App() {
  return (
    <>
      <AuthContextProvider>
        <HeroUIProvider>
          <ToastProvider placement="top-center" />
          <RouterProvider router={router} />
        </HeroUIProvider>
      </AuthContextProvider>
    </>
  );
}

export default App;
