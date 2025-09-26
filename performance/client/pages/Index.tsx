import PathfinderNav from "@/components/PathfinderNav";
import PerformanceChart from "@/components/PerformanceChart";
import CircularProgress from "@/components/CircularProgress";
import { Button } from "@/components/ui/button";
import { Lightbulb, Download } from "lucide-react";

export default function Index() {
  const improvementData = [30, 35, 45, 50, 55, 60, 70, 75];
  const operatingSystemData = [30, 35, 45, 50, 55, 60, 70, 82];

  return (
    <div className="min-h-screen bg-pathfinder-bg p-6">
      <div className="max-w-6xl mx-auto">
        <PathfinderNav />
        
        {/* Overview Section */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-pathfinder-text mb-6">Overview</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Total Score & Rank */}
            <div className="bg-pathfinder-card rounded-2xl p-6 space-y-4">
              <div className="text-center">
                <h2 className="text-lg font-semibold text-pathfinder-text mb-2">Total Score</h2>
                <div className="text-5xl font-bold text-pathfinder-text">88</div>
              </div>
              <div className="text-center border-t pt-4">
                <h2 className="text-lg font-semibold text-pathfinder-text mb-2">Level</h2>
                <div className="text-5xl font-bold text-pathfinder-text">5</div>
              </div>
            </div>
            
            {/* Improvement Chart */}
            <div className="bg-pathfinder-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-pathfinder-text mb-4">Improvement</h2>
              <PerformanceChart data={improvementData} height={120} className="pl-8 pb-6" />
            </div>
            
            {/* Completion */}
            <div className="bg-pathfinder-card rounded-2xl p-6 flex flex-col items-center justify-center">
              <h2 className="text-lg font-semibold text-pathfinder-text mb-4">Completion</h2>
              <CircularProgress percentage={71} size={100} />
            </div>
          </div>
        </div>
        
        {/* Subject Breakdown Section */}
        <div>
          <h1 className="text-2xl font-bold text-pathfinder-text mb-6">Subject Breakdown</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Algorithm */}
            <div className="bg-pathfinder-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-pathfinder-text mb-4">Algorithm</h2>
              <div className="text-5xl font-bold text-pathfinder-text mb-4">98</div>
              <div className="flex items-center justify-between">
                <span className="inline-block bg-pathfinder-good text-white px-3 py-1 rounded-full text-sm font-medium">
                  Good
                </span>
                <span className="text-sm text-pathfinder-muted">Attempt 2</span>
              </div>
            </div>
            
            {/* Databases */}
            <div className="bg-pathfinder-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-pathfinder-text mb-4">Databases</h2>
              <div className="text-5xl font-bold text-pathfinder-text mb-4">70</div>
              <div className="flex items-center justify-between">
                <span className="inline-block bg-pathfinder-improvement text-white px-3 py-1 rounded-full text-sm font-medium">
                  Need Improvement
                </span>
                <span className="text-sm text-pathfinder-muted">Attempt 2</span>
              </div>
            </div>
            
            {/* Operating System */}
            <div className="bg-pathfinder-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-pathfinder-text mb-4 flex items-center justify-between">
                Operating System
                <span className="text-2xl font-bold">82</span>
              </h2>
              <PerformanceChart data={operatingSystemData} height={100} className="pl-8 pb-6" />
            </div>
          </div>
        </div>
        
        {/* Bottom Actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-8 gap-4">
          <div className="flex items-center gap-2 text-pathfinder-text">
            <Lightbulb className="w-5 h-5" />
            <span className="font-medium">Tip: Focus more in Database</span>
          </div>
          
          <Button 
            className="bg-pathfinder-primary hover:bg-pathfinder-primary/90 text-white px-6 py-3 rounded-xl font-medium"
          >
            <Download className="w-4 h-4 mr-2" />
            Download Report
          </Button>
        </div>
      </div>
    </div>
  );
}
