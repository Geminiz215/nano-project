import * as Yup from "yup";
import { ObjectId } from "mongodb";

export interface Transaction {
  _id?: ObjectId;
  phone: string;
  transactionId: string;
  transactionDate: Date;
  product: string;
  voucher: string;
  transactionStatus: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export const TransactionValidator = Yup.object({
  phone: Yup.string().required("Phone is required").min(8).max(20),
  transactionId: Yup.string().required("Transaction ID is required"),
  transactionDate: Yup.date().required("Transaction date is required"),
  product: Yup.string().required("Product is required"),
  voucher: Yup.string().required("Voucher is required"),
  transactionStatus: Yup.string()
    .oneOf(["PENDING", "SUCCESS", "FAILED"], "Invalid status")
    .required("Transaction status is required"),
});
