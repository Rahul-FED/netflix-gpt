import React, { useState } from "react";
import Header from "./Header";

const Login = () => {
  const [isSignIn, setIsSignIn] = useState(true);

  const toggleSignUp = () => {
    setIsSignIn(!isSignIn);
  };
  return (
    <div>
      <Header />
      <div className="absolute ">
        <img
          src="https://assets.nflxext.com/ffe/siteui/vlv3/0b0dad79-ad4d-42b7-b779-8518da389976/web/IN-en-20250908-TRIFECTA-perspective_0647b106-80e1-4d25-9649-63099752b49a_large.jpg"
          alt=""
        />
      </div>

      <form className="p-12 bg-black/80 absolute w-[400px] mx-auto my-36 right-0 left-0 ">
        <h1 className="font-bold text-2xl text-white py-4">
          {isSignIn ? "Sign In" : "Sign Up"}
        </h1>
        <input
          type="text"
          placeholder="Email Address"
          className="p-4 my-4  bg-gray-700 text-white w-full"
        />
        {!isSignIn && (
          <input
            type="text"
            placeholder="Name"
            className="p-4 my-4  bg-gray-700 text-white w-full"
          />
        )}
        <input
          type="password'"
          placeholder="Email Password"
          className="p-4 my-4 bg-gray-700 text-white w-full"
        />
        <button className="w-full p-4 my-6 bg-[red] rounded-lg text-white w-100">
          {isSignIn ? " Sign In" : "Sign Up"}
        </button>
        <p
          className="p-4 my-1 text-white w-full cursor-pointer"
          onClick={toggleSignUp}
        >
          {isSignIn
            ? " New to Netflix ? Sign Up"
            : "Already registered? Sign In Now"}
        </p>
      </form>
    </div>
  );
};

export default Login;
