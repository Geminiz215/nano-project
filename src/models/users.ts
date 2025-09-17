import * as yup from "yup";

export interface User {
  email: string;
  otp?: string;
}

export const UserValidator = yup.object().shape({
  email: yup.string().required("Type is required").email("must be email"),
  otp: yup.string().max(4, "Value must be at most 1000 characters"),
});
