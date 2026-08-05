import { MongoServerError } from "mongodb";
import { IErrorResponse } from "../interface/error";

const handlerDuplicateError = (
  err: MongoServerError
): IErrorResponse => {
  const field = Object.keys(err.keyPattern || {})[0];
  const value = err.keyValue?.[field];

  return {
    success: false,
    statusCode: 409,
    message: "Duplicate Error",
    errorMessage: `${field} '${value}' already exists.`,
    errorDetails: err,
  };
};

export default handlerDuplicateError;
// import mongoose from "mongoose";
// import { IErrorResponse } from "../interface/error";

// const handlerDuplicateError = (
//   err: mongoose.Error.ValidationError,
// ): IErrorResponse => {
//   const regex = /"(.*?)"/;
//   const matches = err.message.match(regex);
//   return {
//     success: false,
//     statusCode: 409,
//     message: "Duplicate Error",
//     errorMessage: `${matches![1]} is already exists!`,
//     errorDetails: { err },
//   };
// };

// export default handlerDuplicateError;
