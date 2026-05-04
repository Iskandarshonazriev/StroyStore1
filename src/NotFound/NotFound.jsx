// NotFound.jsx
import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100 text-center px-4">
      
      <h1 className="text-9xl font-bold text-gray-800">404</h1>
      
      <h2 className="text-2xl md:text-3xl font-semibold mt-4">
        Not Found
      </h2>
      
      <p className="text-gray-500 mt-2 max-w-md">
        Страница, которую вы ищете, не существует или была удалена.
      </p>

     

    </div>
  );
};

export default NotFound;