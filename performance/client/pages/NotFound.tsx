import PathfinderNav from "@/components/PathfinderNav";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-pathfinder-bg p-6">
      <div className="max-w-6xl mx-auto">
        <PathfinderNav />
        
        <div className="bg-pathfinder-card rounded-2xl p-8 text-center">
          <h1 className="text-4xl font-bold text-pathfinder-text mb-4">404 - Page Not Found</h1>
          <p className="text-pathfinder-muted mb-6">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <Link to="/">
            <Button className="bg-pathfinder-primary hover:bg-pathfinder-primary/90 text-white px-6 py-3 rounded-xl font-medium">
              Back to Performance Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
