import { NavLink } from "react-router-dom";

const Item = ({ to, label }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `px-3 py-2 rounded-md text-lg
         ${isActive ? "bg-[#2F76ED] text-white" : "text-gray-400 hover:bg-[#121213]"}`
      }
    >
      {label}
    </NavLink>
  );
};
const Navbar = () => {
  return (
    <div className='h-full w-60  border-r border-gray-700 flex flex-col gap-3'>
            <div className="text-amber-50 pl-15 text-2xl border-b border-gray-500 h-10"> PerformX</div>
       <div className="flex flex-col gap-1 p-3">
        <Item to="/app/reports" label="Reports" />
        <Item to="/app/settings" label="Settings" />
        {/* <Item to="/app/myspace/matrix" label="Personality Matrix" /> */}
      </div>
      
    </div>
  );
};

export default Navbar;