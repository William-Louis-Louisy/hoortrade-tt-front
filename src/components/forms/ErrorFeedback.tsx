import React from "react";
import { FieldError } from "react-hook-form";

export default function ErrorFeedback({ errors }: { errors?: FieldError }) {
  return (
    <>
      {errors ? (
        <p className="text-red-600 text-xs">{errors.message}</p>
      ) : (
        <p className="text-transparent text-xs">Placeholder</p>
      )}
    </>
  );
}
