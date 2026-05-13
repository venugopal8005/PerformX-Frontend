const steps = ["Connect", "Account", "Settings", "Review"];

function StepIndicator({ step }) {
  return (
    <div className="flex gap-35 w-full justify-center mb-4">
      {steps.map((label, i) => {
        const s = i + 1;
        const active = s === step;
        const completed = s < step;

        return (
          <div key={label} className="flex flex-col items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center
              ${active ? "bg-[#325CF8] text-white" : completed ? "bg-[#325CF8] text-white" : "bg-gray-700"}`}
            >
              {completed ? "✓" : s}
            </div>
            <span className="text-sm mt-2 text-gray-400">{label}</span>
          </div>
        );
      })}
    </div>
  );
}

export default StepIndicator;