import * as zod from "zod";
import { calculateAge } from "../helpers/date";

export const schema = zod
  .object({
    name: zod
      .string()
      .nonempty("Name is required")
      .min(3, "Name must be at least 3 characters long")
      .max(20, "Name must be at most 20 characters long"),
    email: zod
      .string()
      .nonempty("Email is required")
      .regex(
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please enter a valid email address",
      ),
    dateOfBirth: zod
      .string()
      .nonempty("Date of Birth is required")
      .refine((date) => calculateAge(date) >= 18, {
        message: "Age must be at least 18 years old",
      }),
    gender: zod
      .string()
      .nonempty("Gender is required")
      .regex(/^(male|female)$/, "Gender must be either male or female"),
    password: zod
      .string()
      .nonempty("Password is required")
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "Password must contain at least one uppercase letter, one number, and one special character",
      ),
    rePassword: zod.string().nonempty("Please confirm your password"),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"], // This specifies that the error should be associated with the rePassword field
  });
