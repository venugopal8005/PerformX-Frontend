import React from "react";
import api from "../../../api/axios";
import { useState, useEffect } from "react";

const Campaigns = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const res = await api.get("http://localhost:3000/api/meta/campaigns");
        // API response may be { data: [...] } or [...], so normalize.
        const responseData = res.data;
        const normalizedCampaigns = Array.isArray(responseData)
          ? responseData
          : Array.isArray(responseData?.data)
            ? responseData.data
            : [];

        if (normalizedCampaigns.length > 0) {
          setCampaigns(normalizedCampaigns);
        } else {
          setCampaigns([]);
          setError("There are no campaigns");
        }
      } catch (err) {
        setError(err.response?.data?.message || "Something broke");
      } finally {
        setLoading(false);
      }
    };

    fetchCampaigns();
  }, []);
  const handleSelectCampaign = async (campId) => {
    try {
      const response = await api.post(
        "http://localhost:3000/api/meta/select-account",
        { ad_account_id: accountId },
      );
      console.log("select called");
      console.log(response.data);
      if (response.data.selected) {
        window.location.href = "/app/meta/campaigns";
      } else {
        alert("account not selected");
      }

      // navigate to campaigns page
      // window.location.href = "/app/meta/campaigns";
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  if (loading) return <div className="text-black">Loading...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div className="text-black p-6">
      <h1 className="text-xl mb-4">Ad Campaigns</h1>

      {campaigns.length === 0 ? (
        <div>No ad campaigns found</div>
      ) : (
        campaigns.map((camp) => (
          <div
            key={camp.id}
            onClick={() => handleSelectCampaign(camp.id)} // IMPORTANT?
            className="p-4 mb-2 bg-zinc-900 rounded-lg cursor-pointer text-white hover:bg-zinc-800"
          >
            <div>{camp.name}</div>
            <div>{camp.status}</div>
          </div>
        ))
      )}
    </div>
  );
};

export default Campaigns;
