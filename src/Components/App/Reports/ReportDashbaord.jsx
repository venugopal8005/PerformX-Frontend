import React, { useEffect, useState } from "react";
import CreateReportOverlay from "./CreateReportOverlay";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

const ReportDashbaord = () => {
  const nav = useNavigate();
  const location = useLocation();
  useEffect(() => {
    const isCreatePage = location.pathname === "/app/reports/createNew";
    setCreateOverlay(isCreatePage);
    nav("/app/reports/createNew");
  }, []);
  const [createOverlay, setCreateOverlay] = useState(false);
  console.log(createOverlay);
  return (
    <div className="w-full h-full  flex flex-col">
      <div className="w-full h-fit flex flex-col  py-3 px-6 text-white   gap-1">
        <span className="text-3xl font-bold">Your Reports</span>
        <span className="text-gray-400">
          Manage and monitor your automated Meta Ads reporting.
        </span>
      </div>
      {/* reports */}
      <div
        className="text-white w-full h-full p-6"
        onClick={() => {
          setCreateOverlay(true);
          nav("/app/reports/createNew");
        }}
      >
        {/* create report */}
        <div className="w-full max-w-sm ">
          <div className="border border-dashed border-gray-700 rounded-2xl bg-[#020817] hover:bg-[#020817]/80 transition cursor-pointer p-10 flex flex-col items-center justify-center text-center">
            <div className="w-14 h-14 rounded-full bg-gray-800 flex items-center justify-center mb-4">
              <span className="text-3xl text-gray-300">+</span>
            </div>

            <h3 className="text-white text-lg font-medium">
              Create New Report
            </h3>

            <p className="text-gray-400 text-sm mt-1">
              Automate a new data flow
            </p>
          </div>
        </div>
        {/* create report */}
      </div>
      {createOverlay && (
        <CreateReportOverlay setCreateOverlay={setCreateOverlay} />
      )}
    </div>
  );
};

export default ReportDashbaord;
