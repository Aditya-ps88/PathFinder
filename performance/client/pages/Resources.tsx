import PathfinderNav from "@/components/PathfinderNav";

export default function Resources() {
  return (
    <div className="min-h-screen bg-pathfinder-bg p-6">
      <div className="max-w-6xl mx-auto">
        <PathfinderNav />
        
        <div className="bg-pathfinder-card rounded-2xl p-8 text-center">
          <h1 className="text-3xl font-bold text-pathfinder-text mb-4">Resources Page</h1>
          <p className="text-pathfinder-muted mb-6">
            This page is a placeholder. Continue prompting to add content for the Resources section.
          </p>
          <div className="text-sm text-pathfinder-muted">
            Features coming soon: Study materials, documentation, tutorials, and learning resources.
          </div>
        </div>
      </div>
    </div>
  );
}
