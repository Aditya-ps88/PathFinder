import Header from "@/components/Header";
import SubjectScoreChart from "@/components/SubjectScoreChart";
import TaskProgressChart from "@/components/TaskProgressChart";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-pathfinder-light p-4 sm:p-6">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
          </pattern>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 xl:grid-cols-2 gap-6 sm:gap-8">
          {/* Left Column - Subject Score Chart */}
          <div className="space-y-6">
            <SubjectScoreChart />

            {/* Feedback Section */}
            <div className="bg-white rounded-xl p-4 sm:p-6 shadow-lg">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center mt-1">
                  <span className="text-white text-sm font-bold">!</span>
                </div>
                <div>
                  <p className="text-pathfinder-dark text-sm leading-relaxed">
                    You're strong in Algorithms but need improvement in Databases.
                  </p>
                  <button className="mt-4 bg-pathfinder-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-pathfinder-secondary transition-colors shadow-md">
                    Download Report
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Task Progress Chart */}
          <div>
            <TaskProgressChart />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
