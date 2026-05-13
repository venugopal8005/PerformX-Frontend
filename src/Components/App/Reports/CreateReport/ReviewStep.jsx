export default function ReviewStep({ back, formData, handleSubmit }) {
  return (
    <div className="border border-gray-700 rounded-xl p-6 bg-[#020817] max-w-2xl mx-auto">

      {/* Title */}
      <h2 className="text-white text-lg font-semibold mb-2">
        Review & Confirm
      </h2>
      <p className="text-gray-400 mb-6">
        Double-check your configuration before creating the report.
      </p>

      {/* Summary */}
      <div className="space-y-4">

        <div className="flex justify-between border-b border-gray-800 pb-3">
          <span className="text-gray-400">Ad Account</span>
          <span className="text-white font-medium">
            {formData.ad_account_id || "—"}
          </span>
        </div>

        <div className="flex justify-between border-b border-gray-800 pb-3">
          <span className="text-gray-400">Recipient Email</span>
          <span className="text-white font-medium">
            {formData.email || "—"}
          </span>
        </div>

        <div className="flex justify-between border-b border-gray-800 pb-3">
          <span className="text-gray-400">Frequency</span>
          <span className="text-white font-medium capitalize">
            {formData.frequency || "—"}
          </span>
        </div>

      </div>

      {/* Footer */}
      <div className="flex justify-between mt-8">
        <button onClick={back} className="text-gray-400">
          Back
        </button>

        <button
          onClick={handleSubmit}
          className="bg-green-600 hover:bg-green-500 px-4 py-2 rounded-lg text-white"
        >
          Create Report
        </button>
      </div>
    </div>
  );
}