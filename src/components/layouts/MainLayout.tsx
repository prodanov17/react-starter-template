import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, User, LogOut, Wrench } from "lucide-react";
import { NAVIGATION_CONFIG } from "@/constants/navigation";

export const MainLayout = () => {
    const { user, logout } = useAuth();

    // Filter navigation items based on the current user's role
    const availableNavItems = NAVIGATION_CONFIG.filter(item =>
        user && item.roles.includes(user.role)
    );

    return (
        <div className="flex flex-col min-h-screen">
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-14 items-center justify-between">
                    {/* Left side: Logo and Desktop Nav */}
                    <div className="flex items-center space-x-4">
                        <a className="flex items-center space-x-2" href="/">
                            <Wrench className="h-6 w-6" />
                            <span className="font-bold">Template</span>
                        </a>
                        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                            {availableNavItems.map(item => (
                                <NavLink key={item.to} to={item.to} className={({ isActive }) => isActive ? "text-foreground" : "text-muted-foreground transition-colors hover:text-foreground"}>
                                    {item.label}
                                </NavLink>
                            ))}
                        </nav>
                    </div>

                    {/* Right side: User Info and Logout */}
                    <div className="hidden md:flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                            <User className="h-5 w-5 text-muted-foreground" />
                            <span className="text-sm font-medium">{user?.name}</span>
                        </div>
                        <Button variant="ghost" size="icon" onClick={logout}>
                            <LogOut className="h-5 w-5" />
                        </Button>
                    </div>

                    {/* Mobile Menu */}
                    <div className="md:hidden">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon">
                                    <Menu className="h-6 w-6" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left">
                                <nav className="grid gap-6 text-lg font-medium mt-10">
                                    {availableNavItems.map(item => (
                                        <NavLink key={item.to} to={item.to} className={({ isActive }) => isActive ? "text-foreground" : "text-muted-foreground transition-colors hover:text-foreground"}>
                                            {item.label}
                                        </NavLink>
                                    ))}
                                    <div className="border-t pt-4">
                                        <div className="flex items-center space-x-2 mb-4">
                                            <User className="h-5 w-5 text-muted-foreground" />
                                            <span className="text-sm font-medium">{user?.name}</span>
                                        </div>
                                        <Button variant="outline" className="w-full justify-start" onClick={logout}>
                                            <LogOut className="mr-2 h-4 w-4" />
                                            Logout
                                        </Button>
                                    </div>
                                </nav>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </header>
            <main className="flex-1 container py-8">
                <Outlet />
            </main>
        </div>
    );
};
