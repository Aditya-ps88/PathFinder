import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const Header = () => {
  const location = useLocation();

  const navItems = [
    { name: "Profile", path: "/profile" },
    { name: "Performance", path: "/performance" },
    { name: "Resources", path: "/resources" },
    { name: "Career", path: "/career" },
  ];

  return (
    <header className="w-full bg-pathfinder-primary px-4 sm:px-6 py-4 rounded-2xl shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 sm:gap-8">

<Link to="/" className="flex items-center">
  <div className="bg-pathfinder-dark px-1 py-1 rounded-lg flex justify-center items-center">
    <img src="/pathlogo.png"
     alt="PathFinders Logo" 
     className="h-10 w-auto" />
  </div>
</Link>

          <nav className="hidden sm:flex gap-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                  location.pathname === item.path || (item.path === "/" && location.pathname === "/")
                    ? "bg-white text-pathfinder-dark shadow-md"
                    : "text-white hover:bg-white/10"
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        <button className="bg-white text-pathfinder-dark px-3 sm:px-4 py-2 rounded-lg font-medium shadow-md hover:shadow-lg transition-shadow flex items-center gap-2">
          <span className="hidden sm:inline"><img src="" alt="" /></span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 3h6v18h-6M10 17l5-5-5-5M3 12h12"/>
          </svg>
        </button>
      </div>

      {/* Mobile Navigation */}
      <nav className="sm:hidden mt-4 flex gap-2 overflow-x-auto">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap",
              location.pathname === item.path || (item.path === "/" && location.pathname === "/")
                ? "bg-white text-pathfinder-dark shadow-md"
                : "text-white hover:bg-white/10"
            )}
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </header>
  );
};

export default Header;
