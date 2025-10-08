import { useState, useMemo } from "react";
import { Outlet, NavLink, Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    LogOut,
    User,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import { NAVIGATION_CONFIG, type NavItem } from "@/constants/navigation";


export const SidebarLayout = () => {
    const { user, logout } = useAuth();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    // Memoize the grouped navigation items to avoid re-calculating on every render
    const navGroups = useMemo(() => {
        if (!user) return [];

        // Filter items based on user role first
        const availableItems = NAVIGATION_CONFIG.filter(item => item.roles.includes(user.role));

        // Then, group them by the 'group' property
        const groups = availableItems.reduce<Record<string, NavItem[]>>((acc, item) => {
            const group = item.group || 'General';
            if (!acc[group]) {
                acc[group] = [];
            }
            acc[group].push(item);
            return acc;
        }, {});

        return Object.entries(groups).map(([title, items]) => ({ title, items }));
    }, [user]);


    return (
        <div className="flex min-h-screen bg-muted/40">
            <aside
                className={cn(
                    "flex flex-col border-r bg-background transition-all duration-300 ease-in-out",
                    isSidebarOpen ? "w-64" : "w-20"
                )}
            >
                {/* Logo and Header */}
                <div className="flex h-16 items-center border-b px-6">
                    <Link className={"flex items-center gap-2 font-semibold"} to="/">
                        <LayoutDashboard className="h-6 w-6" />
                        <span className={cn("transition-opacity", isSidebarOpen ? "opacity-100" : "opacity-0 w-0 pointer-events-none")}>Dashboard</span>
                    </Link>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-auto py-4">
                    <ul className="grid items-start px-4 text-sm font-medium">
                        {navGroups.map((group) => (
                            <li key={group.title} className="mb-4 last:mb-0">
                                <h3 className={cn("px-3 py-2 text-xs font-semibold text-muted-foreground transition-opacity", isSidebarOpen ? "opacity-100" : "opacity-0 h-0 p-0")}>
                                    {group.title}
                                </h3>
                                <ul>
                                    {group.items.map(({ to, label, icon: Icon }) => (
                                        <li key={to}>
                                            <NavLink
                                                to={to}
                                                className={({ isActive }) => cn(
                                                    "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                                                    isActive && "bg-muted text-primary"
                                                )}
                                            >
                                                <Icon className="h-4 w-4" />
                                                <span className={cn(!isSidebarOpen && "hidden")}>{label}</span>
                                            </NavLink>
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Footer with User and Logout */}
                <div className="mt-auto border-t p-4">
                    <Button variant="ghost" onClick={logout} className="w-full justify-start">
                        <div className="flex items-center gap-3">
                            <LogOut className="h-4 w-4" />
                            <span className={cn(!isSidebarOpen && "hidden")}>Logout</span>
                        </div>
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex flex-1 flex-col">
                <header className="flex h-16 items-center gap-4 border-b bg-background px-6">
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
                        {isSidebarOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                    </Button>
                    <div className="flex items-center gap-2 text-sm font-medium">
                        <User className="h-5 w-5 text-muted-foreground" />
                        <h1>Welcome, {user?.name}</h1>
                    </div>
                </header>
                <main className="flex-1 p-6 overflow-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
