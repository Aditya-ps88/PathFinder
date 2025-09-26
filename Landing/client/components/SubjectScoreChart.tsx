const SubjectScoreChart = () => {
  const subjects = [
    { name: "SUB1", score: 6, color: "bg-pathfinder-secondary" },
    { name: "SUB2", score: 9, color: "bg-pathfinder-primary" },
    { name: "SUB3", score: 4, color: "bg-pathfinder-accent" },
    { name: "SUB4", score: 7.5, color: "bg-pathfinder-secondary" },
    { name: "SUB5", score: 5.5, color: "bg-pathfinder-primary" },
    { name: "SUB6", score: 3, color: "bg-pathfinder-accent" },
  ];

  const maxScore = 10;

  return (
    <div className="bg-white rounded-xl p-4 sm:p-6 shadow-lg">
      <h3 className="text-lg font-semibold text-pathfinder-dark mb-4 sm:mb-6">
        Subject-wise Score
      </h3>

      <div className="relative h-48 sm:h-64 flex items-end justify-between gap-2 sm:gap-3">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500 -ml-4 sm:-ml-6">
          <span>10</span>
          <span>8</span>
          <span>6</span>
          <span>4</span>
          <span>2</span>
          <span>0</span>
        </div>

        {/* Grid lines */}
        <div className="absolute inset-0 flex flex-col justify-between">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="w-full h-px bg-gray-200" />
          ))}
        </div>

        {/* Bars */}
        {subjects.map((subject, index) => (
          <div key={index} className="flex flex-col items-center flex-1 relative z-10">
            <div
              className={`w-full ${subject.color} rounded-t-md transition-all duration-500 ease-out`}
              style={{
                height: `${(subject.score / maxScore) * 100}%`,
                minHeight: "4px",
              }}
            />
            <span className="text-xs text-gray-600 mt-2 font-medium">
              {subject.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubjectScoreChart;
