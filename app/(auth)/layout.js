import React from "react";

// This is  a layout component for authentication pages like sign-in and sign-up
function AuthLayout({ children }) {
  return <div className="flex justify-center pt-40 "> {children}</div>;
}

export default AuthLayout;
