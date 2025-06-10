import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { NavigationLeft } from '@/Layouts/NavigationLeft';
export default function Dashboard() {
    const [sidebarOpen, setSideBarOpen] = useState(true);
    return (
        <>
            <Head
                title="Admin Dashboard"
            />
            
            <main>
                
                <section className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
                    {/* Side bar left */}
                    <NavigationLeft 
                        sidebarStatus={sidebarOpen}
                        activeBar="dashboard"
                    />
                    {/* {sidebarOpen &&
                    <aside
                        className="fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-800 shadow-lg z-20 transition-transform transform md:translate-x-0"
                        x-transition:enter="transition ease-out duration-300"
                        x-transition:leave="transition ease-in duration-300"
                        x-transition:leave-start="translate-x-0"
                        x-transition:leave-end="-translate-x-full"
                        x-transition:enter-start="-translate-x-full"
                        x-transition:enter-end="translate-x-0"
                    >
                        <div className="p-4">
                            <h2 className="text-2xl font-bold mb-6">⚙️ Admin</h2>
                            <nav className="space-y-4">
                                <a href="#" className="flex items-center gap-2 hover:text-blue-500"><span>🏠</span> Dashboard</a>
                                <a href="#" className="flex items-center gap-2 hover:text-blue-500"><span>👥</span> Users</a>
                                <a href="#" className="flex items-center gap-2 hover:text-blue-500"><span>📊</span> Reports</a>
                                <a href="#" className="flex items-center gap-2 hover:text-blue-500"><span>⚙️</span> Settings</a>
                            </nav>
                        </div>
                    </aside>    
                    } */}
                    {/* <!-- Topbar --> */}
  <header className="fixed w-full h-16 bg-white dark:bg-gray-800 shadow flex items-center justify-between px-6 z-10 transition-all" className={sidebarOpen ? 'md:ml-64' : 'md:ml-0'}>
    <div className="flex items-center gap-4">
      <button 
      onClick={() => setSideBarOpen(!sidebarOpen)}
        className="text-xl p-2 rounded bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600">
        { sidebarOpen ? 'Hide' : 'Show'}
      </button>
      <h1 className="text-xl font-semibold">Dashboard</h1>
    </div>
  </header>
                    {/* <!-- Main Content --> */}
  <main className={sidebarOpen ? "md:ml-64 pt-20 p-6 transition-all" : "md:ml-0 pt-20 p-6 transition-all"}>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow hover:shadow-lg transition">
        <h3 className="text-sm uppercase text-gray-500">Total Users</h3>
        <p className="text-3xl font-bold mt-2">1,204</p>
      </div>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow hover:shadow-lg transition">
        <h3 className="text-sm uppercase text-gray-500">Revenue</h3>
        <p className="text-3xl font-bold mt-2">$23,409</p>
      </div>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow hover:shadow-lg transition">
        <h3 className="text-sm uppercase text-gray-500">New Orders</h3>
        <p className="text-3xl font-bold mt-2">152</p>
      </div>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow hover:shadow-lg transition">
        <h3 className="text-sm uppercase text-gray-500">Visitors</h3>
        <p className="text-3xl font-bold mt-2">8,901</p>
      </div>
    </div>

    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
      <ul className="space-y-2">
        <li>✅ User John created a new account</li>
        <li>📦 Order #1234 was completed</li>
        <li>🔒 Admin changed system settings</li>
      </ul>
    </div>
  </main>               
                </section>
            </main>

        </>
        
    );
    // return (
    //     <AuthenticatedLayout
    //         header={
    //             <h2 className="text-xl font-semibold leading-tight text-gray-800">
    //                 Dashboard
    //             </h2>
    //         }
    //     >
    //         <Head title="Dashboard" />

    //         <div className="py-12 bg-white dark:bg-gray-800 rounded shadow">
    //             <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
    //                 <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
    //                     <div className="p-6 text-gray-900">
    //                         You're logged in!
    //                     </div>
    //                 </div>
    //             </div>
    //         </div>
    //     </AuthenticatedLayout>
    // );
}
