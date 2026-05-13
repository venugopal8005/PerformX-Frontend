import React from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import StepIndicator from "./CreateReport/StepIndicator";
import AccountStep from "./CreateReport/AccountStep";
import ConnectStep from "./CreateReport/ConnectStep";
import ReviewStep from "./CreateReport/ReviewStep";
import SettingsStep from "./CreateReport/SettingsStep";
import api from "../../../api/axios";
import SuccessScreen from "./CreateReport/SuccessScreen";
const CreateReportOverlay = ({ setCreateOverlay }) => {
  const [reportCreated,setReportCreated] = useState(false);
  const [reportId,setReportId] = useState("");
  const [step, setStep] = useState(1);
  const nav = useNavigate();
  const [formData, setFormData] = useState({
    ad_account_id: "",
    email: "",
    frequency: "",
  });
  const handleSubmit = async () => {
    const res = await api.post("/reports/create", {
      method: "POST",
      formData,
    });
    // console.log(res);
    if (res.data.success) {
      setStep(5);
      setReportId(res.data.report._id);
      console.log(res.data.report._id);
      // setReportCreated(true);
    }
    // redirect or reset flow
  };
  const onActivate = async ()=>{
      const res = await api.post("/reports/start-report",{
        method:"POST",
        reportId,
      });
    console.log(res.data.success);
    if(res.data.success){
      alert("report activated!!");
    }
      
  };
  const onSendNow = async ()=>{
      const res = await api.post("/reports/manual-send",{
        method:"POST",
        reportId,
      });
    console.log(res.data.success);
    if(res.data.success){
      alert("report sent!!");
    }
      
  };
  const next = () => setStep((s) => s + 1);
  const back = () => setStep((s) => s - 1);
  return (
    <div className="absolute w-full h-full flex justify-center items-center  p-1 backdrop-blur-sm">
      <div className=" w-full h-full bg-[#02050f] rounded-xl px-4 py-3 flex flex-col">
        <div className="w-full  bg-amber-200 relative">
          <span
            className="absolute right-0 text-xl text-blue-900 cursor-pointer"
            onClick={() => {
              setCreateOverlay(false);
              nav("/app/reports");
            }}
          >
            X
          </span>
        </div>
        <div className="h-full w-full  px-6 py-20 flex flex-col">
          {!step===5 && <StepIndicator step={step} />}

          <div className="h-full w-full p-10  ">
            {/* Step Content */}
            {step === 1 && <ConnectStep next={next} />}
            {step === 2 && (
              <AccountStep
                next={next}
                back={back}
                formData={formData}
                setFormData={setFormData}
              />
            )}
            {step === 3 && (
              <SettingsStep
                next={next}
                back={back}
                formData={formData}
                setFormData={setFormData}
              />
            )}
            {step === 4 && (
              <ReviewStep
                back={back}
                formData={formData}
                handleSubmit={handleSubmit}
              />
            )}
            {step === 5 && <SuccessScreen formData={formData} onActivate={onActivate} onSendNow={onSendNow} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateReportOverlay;
