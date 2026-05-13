import { useEffect, useState } from "react";
import api from "../../../../api/axios";

function AccountStep({ next, back, formData, setFormData }) {
  const [adAccounts, setAdaccounts] = useState([]);
  useEffect(() => {
    const fetchAdAccounts = async () => {
      const res = await api.get("/meta/ad-accounts");
      if (res) {
        console.log(res.data.accounts);
        setAdaccounts(res.data.accounts);
      } else {
        console.log("got none");
      }
    };
    fetchAdAccounts();
  }, []);

  return (
    <div className="border border-gray-700 rounded-xl p-6 bg-[#020817] max-w-2xl mx-auto">
      <h2 className="text-white text-lg font-semibold mb-2">
        Select Ad Account
      </h2>
      <p className="text-gray-400 mb-4">
        Choose which ad account you want to generate reports for.
      </p>

      <select
        className="w-full bg-gray-900 border border-gray-700 p-3 rounded-lg text-white"
        value={formData.ad_account_id}
        onChange={(e) =>
          setFormData({ ...formData, ad_account_id: e.target.value })
        }
      >
        <option value="">Select an account</option>

        {adAccounts.map((account) => (
          <option key={account.id} value={account.account_id}>
            {account.name}
          </option>
        ))}
      </select>

      <div className="flex justify-between mt-6">
        <button onClick={back} className="text-gray-400">
          Back
        </button>
        <button
          onClick={next}
          className="bg-purple-600 px-4 py-2 rounded-lg text-white"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default AccountStep;
