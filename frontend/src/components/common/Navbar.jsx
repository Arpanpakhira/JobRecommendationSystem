import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { BriefcaseBusiness } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const links = [
    { name: "Home", path: "/" },
    { name: "Upload", path: "/upload" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Analytics", path: "/analytics" },
];

export default function Navbar() {
    const location = useLocation();

    return (
        <motion.nav
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="sticky top-0 z-50 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-lg"
        >
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                <Link
                    to="/"
                    className="flex items-center gap-2 font-bold text-xl"
                >
                    <BriefcaseBusiness size={28} />
                    JobReco
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`transition-all duration-300 ${location.pathname === link.path
                                ? "font-semibold"
                                : "opacity-70 hover:opacity-100"
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                <ThemeToggle />
            </div>
        </motion.nav>
    );
}
