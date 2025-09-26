import Header from "./Header";

interface PlaceholderPageProps {
  title: string;
  description?: string;
}

const PlaceholderPage = ({ title, description }: PlaceholderPageProps) => {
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
        <Header />

        <div className="mt-8 sm:mt-12 flex items-center justify-center px-4">
          <div className="bg-white rounded-xl p-8 sm:p-12 shadow-lg text-center max-w-md w-full">
            <div className="w-16 h-16 bg-pathfinder-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            
            <h1 className="text-2xl font-bold text-pathfinder-dark mb-4">
              {title} Page
            </h1>
            
            <p className="text-pathfinder-dark/70 mb-6 leading-relaxed">
              {description || `The ${title.toLowerCase()} page is coming soon. Continue prompting to help build out this section of the application.`}
            </p>
            
            <div className="bg-pathfinder-light border border-pathfinder-primary/20 rounded-lg p-4 text-sm text-pathfinder-dark/80">
              💡 This is a placeholder page. Ask me to help build out the content for this section!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceholderPage;
