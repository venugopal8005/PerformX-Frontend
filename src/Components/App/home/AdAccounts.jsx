import { useEffect, useState } from "react";
import api from "../../../api/axios";

const AdAccounts = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const res = await api.get(
          "http://localhost:3000/api/meta/ad-accounts",
          {
            withCredentials: true, // REQUIRED if using cookies
          },
        );

        if (res.data.success) {
          setAccounts(res.data.accounts);
        } else {
          setError(res.data.message);
        }
      } catch (err) {
        setError(err.response?.data?.message || "Something broke");
      } finally {
        setLoading(false);
      }
    };

    fetchAccounts();
  }, []);

  const handleSelectAccount = async (accountId) => {
    try {
      const response = await api.post(
        "http://localhost:3000/api/meta/select-account",
        { ad_account_id: accountId },
      );
      console.log("select called");
      console.log(response.data);
      if(response.data.selected){
      window.location.href = "/app/meta/campaigns";


      }
      else{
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
      <h1 className="text-xl mb-4">Ad Accounts</h1>

      {accounts.length === 0 ? (
        <div>No ad accounts found</div>
      ) : (
        accounts.map((acc) => (
          <div
            key={acc.id}
            onClick={() => handleSelectAccount(acc.id)} // IMPORTANT
            className="p-4 mb-2 bg-zinc-900 rounded-lg cursor-pointer text-white hover:bg-zinc-800"
          >
            <div>{acc.name}</div>
            <div>{acc.account_id}</div>
          </div>
        ))
      )}
    </div>
  );
};

export default AdAccounts;
