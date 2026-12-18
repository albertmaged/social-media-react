import {
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Navbar as HeroUINavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Avatar,
} from "@heroui/react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import { useContext } from "react";
import { authContext } from "../Contexts/authContext";

export default function Navbar() {
  const navigate = useNavigate();
  const auth = useContext(authContext);
  const { isAuthenticated: isAuththorized, setisAuthenticated, logout } = auth;
  const user = (
    auth as typeof auth & {
      user?: { photo?: string; name?: string; email?: string };
    }
  ).user;

  return (
    <>
      <HeroUINavbar shouldHideOnScroll>
        <NavbarBrand>
          <p className="font-bold text-inherit">
            <Link to={"/"}>Circle </Link>
          </p>
        </NavbarBrand>
        {/* if the user is logged in, show the feed and profile links */}
        {isAuththorized && (
          <NavbarContent className="hidden sm:flex gap-4" justify="center">
            <NavbarItem>
              <NavLink color="foreground" to="/">
                Feed
              </NavLink>
            </NavbarItem>
            <NavbarItem>
              <NavLink aria-current="page" to="/profile">
                profile
              </NavLink>
            </NavbarItem>
          </NavbarContent>
        )}
        {/* //if the user is not logged in, show Sign In and Sign Up buttons, if the user is logged in, show Log Out button */}
        {!isAuththorized ? (
          <NavbarContent justify="end">
            <NavbarItem className="hidden lg:flex">
              <NavLink to="auth/signin">Sign In</NavLink>
            </NavbarItem>
            <NavbarItem>
              <NavLink color="primary" to="auth/signup">
                Sign Up
              </NavLink>
            </NavbarItem>
          </NavbarContent>
        ) : (
          <NavbarContent
            justify="end"
            className="justify-center flex items-center gap-7"
          >
            {/* <NavbarItem >
              <Button
                onPress={() => {
                  localStorage.removeItem("token");
                setisAuthenticated(false)
                  // navigate("/auth/signin");
                }}
                color="danger"
                variant="flat"
              >
                Log Out
              </Button>

              
            </NavbarItem>
             */}

            <NavbarContent as="div" justify="end">
              <Dropdown placement="bottom-end">
                <DropdownTrigger>
                  <Avatar
                    isBordered
                    as="button"
                    className="transition-transform"
                    color="secondary"
                    name="Jason Hughes"
                    size="sm"
                    src={user?.photo}
                  />
                </DropdownTrigger>
                <DropdownMenu aria-label="Profile Actions" variant="flat">
                  <DropdownItem key="profile" className="h-14 gap-2">
                    <p className="font-semibold">Signed in as {user?.name}</p>
                    <p className="font-semibold">{user?.email}</p>
                  </DropdownItem>

                  <DropdownItem
                    key="my-profile"
                    onPress={() => navigate("/profile")}
                  >
                    My Profile
                  </DropdownItem>

                  <DropdownItem
                    onPress={() => {
                      localStorage.removeItem("token");
                      setisAuthenticated(false);
                      // navigate("/auth/signin");
                    }}
                    key="logout"
                    color="danger"
                  >
                    Log Out
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </NavbarContent>
          </NavbarContent>
        )}
      </HeroUINavbar>
    </>
  );
}
