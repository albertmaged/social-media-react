import {
  addToast,
  Button,
  Form,
  Input,
  Select,
  SelectItem,
} from "@heroui/react";
import { EyeFilledIcon } from "../Icons/EyeFilledIcon";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { EyeSlashFilledIcon } from "../Icons/EyeSlashFilledIcon ";

import { zodResolver } from "@hookform/resolvers/zod";

import { schema } from "../Schemas/signUpSchemas";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function SignUp() {
  const [isVisible, setIsVisible] = useState(false);
  const [isRePasswordVisible, setIsRePasswordVisible] = useState(false);
  const [isLoading, setisLoading] = useState(false);
  const navigate = useNavigate();
  const toggleVisibility = () => setIsVisible(!isVisible);

  const toggleRePasswordVisibility = () =>
    setIsRePasswordVisible(!isRePasswordVisible);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
   
    resolver: zodResolver(schema),
    shouldFocusError: false,
  });

  async function handleSignup(data: object) {
    setisLoading(true);
    await axios
      .post("https://route-posts.routemisr.com/users/signup", data)
      .then((response) => {
        addToast({
          title: "Success",
          description: response.data.message,
          color: "success",
          hideIcon: true,
        });
        navigate("/auth/signin");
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
      <h1 className="text-3xl font-bold text-center">SignUp</h1>

      <Form
        onSubmit={handleSubmit(handleSignup)}
        className="grid gap-7"
        validationBehavior="aria"
      >
        {/* Name */}

        <Input
          isRequired
          {...register("name")}
          type="text"
          label="Name"
          isInvalid={!!errors.name?.message}
          errorMessage={errors.name?.message as string}
          placeholder="Ex: Albert"
        />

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

        {/* Date of Birth */}

        <Input
          isRequired
          {...register("dateOfBirth")}
          type="date"
          label="Date of Birth"
          isInvalid={!!errors.dateOfBirth}
          errorMessage={errors.dateOfBirth?.message as string}
        />

        {/* Gender */}

        <Select
          isRequired
          label="Gender"
          placeholder="Select your gender"
          {...register("gender")}
          isInvalid={!!errors.gender}
          errorMessage={errors.gender?.message as string}
        >
          <SelectItem key="male">Male</SelectItem>
          <SelectItem key="female">Female</SelectItem>
        </Select>

        {/* Password */}

        <Input
          isRequired
          {...register("password")}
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

        {/* Confirm Password */}

        <Input
          isRequired
          {...register("rePassword")}
          placeholder="********"
          type={isRePasswordVisible ? "text" : "password"}
          label="Confirm Password"
          isInvalid={!!errors.rePassword}
          errorMessage={errors.rePassword?.message as string}
          endContent={
            <button
              aria-label="Toggle confirm password visibility"
              className="focus:outline-none"
              type="button"
              onClick={toggleRePasswordVisibility}
            >
              {isRePasswordVisible ? (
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
          Sign Up
        </Button>
      </Form>
      <Button
        variant="light"
        onPress={() => navigate("/auth/signin")}
      >
        Already have an account? Sign in
      </Button>
    </div>
  );
}
    