import axios from "axios";
import {
  createContext,
  useEffect,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import type { User } from "../Interfaces/user";

type AuthContextProviderProps = {
  children: ReactNode;
};

type AuthContextType = {
  isAuthenticated: boolean;
  setisAuthenticated: Dispatch<SetStateAction<boolean>>;
user?:User;
logout: () => void;
};

// eslint-disable-next-line react-refresh/only-export-components
export const authContext = createContext<AuthContextType>({
  isAuthenticated: false,
  setisAuthenticated: () => {},
  logout: () => {},
});

export default function AuthContextProvider({
  children,
}: AuthContextProviderProps) {
  const [isAuthenticated, setisAuthenticated] = useState(
    !!localStorage.getItem("token"),
  );

  async function getUserProfile() {
    axios
      .get("https://route-posts.routemisr.com/users/profile-data", {
        headers: {
          token: localStorage.getItem("token"),
        },
      })
      .then((res) => {
        const user: User = res.data.data.user;
        setuser(user);
      })
      .catch((err) => {
        if (err.response && err.response.status == 401) {
          localStorage.removeItem("token");
          setisAuthenticated(false);
        }
      });
  }

  function logout(){
      setuser(undefined)
      setisAuthenticated(false)
      localStorage.removeItem("token")
  }
  const [user, setuser] = useState<User>();
  useEffect(() => {
    if (localStorage.getItem("token")) {
      getUserProfile();
    }
  }, []);

  return (
    <authContext.Provider value={{ isAuthenticated, setisAuthenticated, user, logout }}>
      {children}
    </authContext.Provider>
  );
}
