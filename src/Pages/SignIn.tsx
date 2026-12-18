import { addToast, Button, Form, Input } from "@heroui/react";
import { EyeFilledIcon } from "../Icons/EyeFilledIcon";

import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { EyeSlashFilledIcon } from "../Icons/EyeSlashFilledIcon ";

import { zodResolver } from "@hookform/resolvers/zod";

import { schema } from "../Schemas/signInSchemas";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { authContext } from "../Contexts/authContext";

export default function SignIn() {


  const [isVisible, setIsVisible] = useState(false);

  const [isLoading, setisLoading] = useState(false);

  const toggleVisibility = () => setIsVisible(!isVisible);
const {setisAuthenticated} = useContext(authContext)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    shouldFocusError: false,
  });
  const navigate = useNavigate();

  async function handleSignin(data: object) {
    setisLoading(true);
    await axios
      .post("https://route-posts.routemisr.com/users/signin", data)
      .then((response) => {
        addToast({
          title: "Success",
          description: response.data.message,
          color: "success",
          hideIcon: true,
        });
        localStorage.setItem("token", response.data.data.token);
        setisAuthenticated(true)
        // navigate("/");
      })
      .catch((error) => {
        addToast({
          title: "Error",
          description: error.response?.data?.message || "An error occurred",
          color: "danger",
          hideIcon: true,
        });
      })
      .finally(() => {
        setisLoading(false);
        console.log("Request completed");
      });
  }

  return (
    <div className="grid gap-7">
      <h1 className="text-3xl font-bold text-center">SignIn</h1>

      <Form
        onSubmit={handleSubmit(handleSignin)}
        className="grid gap-7"
        validationBehavior="aria"
      >
        {/* Email */}

        <Input
          isRequired
          {...register("email")}
          type="email"
          validationBehavior="aria"
          label="Email"
          isInvalid={!!errors.email?.message}
          errorMessage={errors.email?.message as string}
          placeholder="Enter your email"
        />

        {/* Password */}

        <Input
          isRequired
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Password must be at least 8 characters",
            },
            pattern: {
              value:
                /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
              message:
                "Password must contain at least one uppercase letter, one number, and one special character",
            },
          })}
          placeholder="********"
          type={isVisible ? "text" : "password"}
          label="Password"
          isInvalid={!!errors.password}
          errorMessage={errors.password?.message as string}
          endContent={
            <button
              aria-label="Toggle password visibility"
              className="focus:outline-none"
              type="button"
              onClick={toggleVisibility}
            >
              {isVisible ? (
                <EyeSlashFilledIcon className="text-2xl text-default-400 pointer-events-none" />
              ) : (
                <EyeFilledIcon className="text-2xl text-default-400 pointer-events-none" />
              )}
            </button>
          }
        />

        <Button
          isLoading={isLoading}
          type="submit"
          color="primary"
          size="lg"
          className="w-full"
        >
          Sign in
        </Button>
      </Form>
      <Button
        variant="light"
        onPress={() => navigate("/auth/signup")} 
      >
        Don't have an account? Sign up
      </Button>
    </div>
  );
}
