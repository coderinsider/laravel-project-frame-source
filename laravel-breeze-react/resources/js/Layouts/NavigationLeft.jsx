import { FaHome, FaUsers } from "react-icons/fa";
import { IoSettings } from "react-icons/io5";
import { TbReportSearch } from "react-icons/tb";
export const NavigationLeft = ({sidebarStatus, activeBar})  => {
    if(!sidebarStatus) return null;
    console.log(activeBar);
    return (
        <aside
            className="fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-800 shadow-lg z-20 transition-transform duration-300 transform"
            style={{ transform: sidebarStatus ? 'translateX(0)' : 'translateX(-100%)' }}
        >
            <div className="p-4">
                <h2 className="text-2xl font-bold mb-6">⚙️ Admin</h2>
                <nav className="space-y-4">
                    <a 
                        href="#" 
                        className={`flex items-center gap-2 hover:text-blue-500 ${(activeBar === 'dashboard') ? 'activeNavigate' : ''} `}
                    >
                        <span><FaHome /></span> Dashboard
                    </a>
                    <a 
                        href="#" 
                        className={`flex items-center gap-2 hover:text-blue-500 ${(activeBar === 'users') ? 'activeNavigate' : ''} `}
                    >
                        <span><FaUsers /></span> Users
                    </a>
                    <a 
                        href="#" 
                        className={`flex items-center gap-2 hover:text-blue-500 ${(activeBar === 'reports') ? 'activeNavigate' : ''} `}
                    >
                        <span><TbReportSearch /></span> Reports
                    </a>
                    <a 
                        href="#" 
                        className={`flex items-center gap-2 hover:text-blue-500 ${(activeBar === 'settings') ? 'activeNavigate' : ''} `}
                    >  
                        <span><IoSettings /></span> Settings
                    </a>
                </nav>
            </div>
        </aside>    
    );
}