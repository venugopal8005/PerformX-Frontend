import api from "../../../../api/axios";
import { useState, useEffect } from "react";

export default function ConnectStep({ next }) {
  const [connected, setConnected] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleConnect = async () => {
    // setLoading(true);

    // // Simulate API call (replace with real OAuth later)
    // setTimeout(() => {
    //   setConnected(true);
    //   setLoading(false);
    // }, 1000);
    const clientId = "1583432426079339";
    const redirectUri = "http://localhost:3000/api/meta/callback";

    const url = `https://www.facebook.com/v18.0/dialog/oauth?client_id=${clientId}&redirect_uri=${redirectUri}&scope=ads_read,ads_management`;

    window.location.href = url;
  };
  //   const connectMeta = () => {

  //   };
  useEffect(() => {
    const checkConnection = async () => {
      setLoading(true);
      console.log("useeffect is working!!!");

      const res = await api.get("/meta/status");

      if (res.data.connected) {
        // real state
        setConnected(true);
        setLoading(false);
        console.log("connected");
      }
    };

    checkConnection();
  }, []);

  return (
    <div className="border border-gray-700 rounded-xl p-6 bg-[#020817] max-w-2xl mx-auto">
      {/* Title */}
      <h2 className="text-white text-lg font-semibold mb-2">
        Connect Your Meta Account
      </h2>
      <p className="text-gray-400 mb-6">
        Authenticate with Facebook to access your ad accounts.
      </p>

      {/* Connection Box */}
      <div className="border border-gray-700 rounded-xl p-8 flex flex-col items-center justify-center bg-[#020817]">
        {/* Icon */}
        <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center mb-4">
          <span className="text-white font-bold text-xl">f</span>
        </div>

        {/* Status */}
        {connected ? (
          <div className="bg-green-900/30 text-green-400 px-4 py-2 rounded-full text-sm flex items-center gap-2">
            ✓ Connected Successfully
          </div>
        ) : (
          <button
            onClick={handleConnect}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg"
          >
            {loading ? "Connecting..." : "Connect with Facebook"}
          </button>
        )}
      </div>

      {/* Footer */}
      <div className="flex justify-end mt-6">
        <button
          onClick={next}
          disabled={!connected}
          className={`px-4 py-2 rounded-lg text-white ${
            connected
              ? "bg-purple-600 hover:bg-purple-500"
              : "bg-gray-700 cursor-not-allowed"
          }`}
        >
          Next →
        </button>
      </div>
    </div>
  );
}
