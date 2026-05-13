import React from "react";
// import { Navigate } from "react-router-dom";

const Home = () => {
  // const nav = Navigate;
  const connectMeta = () => {
    const clientId = "1583432426079339";
    const redirectUri = "http://localhost:3000/api/meta/callback";

    const url = `https://www.facebook.com/v18.0/dialog/oauth?client_id=${clientId}&redirect_uri=${redirectUri}&scope=ads_read,ads_management`;

    window.location.href = url;
  };
  return (
    <div className="h-screen w-full bg-black flex items-center justify-center">
      <div className="py-2 px-4 rounded-2xl text-white bg-blue-500 cursor-pointer" onClick={connectMeta}>
        Connect to Meta
      </div>
    </div>
  );
};

export default Home;
