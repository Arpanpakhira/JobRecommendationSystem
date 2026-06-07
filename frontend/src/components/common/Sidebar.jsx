import { Link } from "react-router-dom";
import {
    LayoutDashboard,
    Upload,
    BarChart3,
    User,
} from "lucide-react";

const menuItems = [
    {
        icon: LayoutDashboard,
        name: "Dashboard",
        path: "/dashboard",
    },
    {
        icon: Upload,
        name: "Upload",
        path: "/upload",
    },
    {
        icon: BarChart3,
        name: "Analytics",
        path: "/analytics",
    },
    {
        icon: User,
        name: "Profile",
        path: "/profile",
    },
];

export default function Sidebar() {
    return (
        <aside className="w-64 min-h-screen border-r border-gray-200 dark:border-gray-800 hidden md:block">
            <div className="p-6">
                <h2 className="font-bold text-xl">
                    Dashboard
                </h2>
            </div>

            <nav className="px-4">
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 transition-all"
                    >
                        <item.icon size={20} />
                        {item.name}
                    </Link>
                ))}
            </nav>
        </aside>
    );
}