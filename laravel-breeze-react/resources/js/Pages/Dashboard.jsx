import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { NavigationLeft } from '@/Layouts/NavigationLeft';
import { DashboardTopPanel } from '@/Layouts/DashboardTopPanel';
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

                    <DashboardTopPanel
                        isSidebarActive={sidebarOpen}
                        getSideBarActive={setSideBarOpen}
                    />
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
