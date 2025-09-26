import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

export default function PathfinderNav() {
  const location = useLocation();
  
  const navItems = [
    { name: "Profile", path: "/profile" },
    { name: "Performance", path: "/" },
    { name: "Resources", path: "/resources" },
    { name: "Career", path: "/career" },
  ];

  return (
    <div className="bg-pathfinder-primary rounded-2xl p-5 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F3ef00927ee7d42ee9b777f7e70c8a367%2Fafd4a244462d4f7c959ed4cf2671b8dd?format=webp&width=800"
            alt="Pathfinder Logo"
            className="h-10 w-auto"
          />
        </div>
        
        <nav className="flex space-x-1">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "px-10 py-2 rounded-lg text-sm font-medium transition-colors",
                location.pathname === item.path
                  ? "bg-white text-pathfinder-text"
                  : "text-white hover:bg-white/20"
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
