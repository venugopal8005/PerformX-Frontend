import { CheckCircle } from "lucide-react";

export default function SuccessScreen({  onActivate,onSendNow ,formData }) {
  return (
    <div className="flex  justify-center min-h-[70vh]  ">
      <div className="text-center max-w-md w-full">

        {/* Icon */}
        <div className="w-16 h-16 mx-auto rounded-full bg-green-900/30 flex items-center justify-center mb-6">
          <CheckCircle className="text-green-400 w-8 h-8" />
        </div>

        {/* Title */}
        <h2 className="text-white text-xl font-semibold mb-2">
          Report Created Successfully
        </h2>

        {/* Subtitle */}
        <p className="text-gray-400 mb-6">
          Your automated report has been set up and is ready to go.
        </p>

        {/* Primary Action */}
        <button
          onClick={onActivate}
          className="w-full bg-purple-600 hover:bg-purple-500 text-white py-3 rounded-lg mb-3"
        >
          Activate Automation
        </button>

        {/* Secondary Action */}
        <button
          onClick={onSendNow}
          className="w-full border border-gray-700 text-gray-300 py-3 rounded-lg hover:border-gray-500 flex items-center justify-center gap-2"
        >
          Send Now
        </button>
      </div>
    </div>
  );
}