import { FaToggleOn } from "react-icons/fa";
import { FaToggleOff } from "react-icons/fa";

export const DashboardTopPanel = ({isSidebarActive, getSideBarActive}) => {
    return (
        <header className={`fixed w-full h-16 bg-white dark:bg-gray-800 shadow flex items-center justify-between px-6 z-10 transition-all ${isSidebarActive ? 'md:ml-64' : 'md:ml-0'}`}>
            <div className="flex items-center gap-4">
            <button 
                onClick={() => getSideBarActive(!isSidebarActive)}
                className="text-xl p-2 rounded bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600">
                { !isSidebarActive ? <FaToggleOn /> : <FaToggleOff />}
            </button>
            <h1 className="text-xl font-semibold">Dashboard</h1>
        </div>
      </header>
    );
}