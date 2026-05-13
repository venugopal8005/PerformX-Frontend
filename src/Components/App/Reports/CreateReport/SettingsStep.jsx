export default function SettingsStep({
  next,
  back,
  formData,
  setFormData,
}) {
  const isValid =
    formData.email.trim() !== "" && formData.frequency !== "";

  return (
    <div className="border border-gray-700 rounded-xl p-6 bg-[#020817] max-w-2xl mx-auto">

      {/* Title */}
      <h2 className="text-white text-lg font-semibold mb-2">
        Configure Report
      </h2>
      <p className="text-gray-400 mb-6">
        Set up delivery preferences for your automated report.
      </p>

      {/* Email Input */}
      <div className="mb-5">
        <label className="text-sm text-gray-400 mb-2 block">
          Recipient Email
        </label>
        <input
          type="email"
          placeholder="team@company.com"
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
          className="w-full bg-[#0B1220] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500"
        />
      </div>

      {/* Frequency */}
      <div>
        <label className="text-sm text-gray-400 mb-2 block">
          Delivery Frequency
        </label>

        <div className="grid grid-cols-5 gap-4">
          {["15-min","hourly","daily", "weekly", "monthly"].map((freq) => {
            const active = formData.frequency === freq;

            return (
              <button
                key={freq}
                onClick={() =>
                  setFormData({ ...formData, frequency: freq })
                }
                className={`border rounded-lg py-3 text-sm capitalize
                  ${
                    active
                      ? "border-purple-500 bg-purple-500/10 text-purple-400"
                      : "border-gray-700 text-gray-300 hover:border-gray-500"
                  }
                `}
              >
                {freq}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between mt-8">
        <button onClick={back} className="text-gray-400">
          Back
        </button>

        <button
          onClick={next}
          disabled={!isValid}
          className={`px-4 py-2 rounded-lg text-white ${
            isValid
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