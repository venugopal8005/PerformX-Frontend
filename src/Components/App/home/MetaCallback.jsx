import { useEffect } from "react";
import api from "../../../api/axios";
import { useNavigate } from "react-router-dom";

const MetaCallback = () => {
 const nav = useNavigate();
  return (
  <>
    <div className="h-screen w-full bg-black text-white flex items-center justify-center flex-col gap-4">
      Connected to Meta...

      <div className="py-2 px-4 rounded-2xl text-white bg-blue-500 cursor-pointer" onClick={()=>nav('/app/meta/adAccounts')} >
        Fetch add accounts
      </div>
    </div>

  </>

  );
};

export default MetaCallback;