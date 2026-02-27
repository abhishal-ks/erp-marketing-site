import features from "../../../data/features.json";

export const metadata = {
  title: "Features - YourERP",
  description: "Explore the key modules of the YourERP platform",
};

export default function FeaturesPage() {
  return (
    <section className="py-24 sm:py-32 bg-gradient-to-b from-white via-primary-50/30 to-white dark:from-gray-900 dark:via-gray-900/50 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-semibold rounded-full mb-4 backdrop-blur-sm">
            Comprehensive Modules
          </span>
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            All-in-One School Management
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-light">
            Powerful modules designed to handle every aspect of school operations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f) => (
            <div 
              key={f.title} 
              className="group relative overflow-hidden rounded-2xl p-8 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-primary-200 dark:hover:border-primary-800 transition-all duration-300 hover:shadow-xl"
            >
              {/* Gradient accent on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-accent-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100 dark:bg-primary-900/20 rounded-full -top-16 -right-16 group-hover:scale-150 transition-transform duration-500"></div>
              
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-primary-600/20 to-accent-600/20 rounded-xl mb-6 group-hover:from-primary-600/40 group-hover:to-accent-600/40 transition-all">
                  <span className="text-2xl">📌</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-primary-600 group-hover:to-accent-600 group-hover:bg-clip-text transition-all">
                  {f.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-light">
                  {f.description}
                </p>
                <div className="mt-6 flex items-center text-primary-600 dark:text-primary-400 font-semibold opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-6 transition-all duration-300">
                  Learn more →
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Features Grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { icon: '⚡', title: 'Lightning Fast', desc: 'Optimized for performance' },
            { icon: '🔐', title: 'Secure', desc: 'Enterprise-grade security' },
            { icon: '📱', title: 'Mobile Ready', desc: 'Native mobile apps' },
            { icon: '🌍', title: 'Global Scale', desc: 'Works worldwide' },
          ].map((item, i) => (
            <div key={i} className="text-center p-6 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100/50 dark:from-gray-800 dark:to-gray-800/50 border border-primary-100 dark:border-gray-700">
              <div className="text-4xl mb-3">{item.icon}</div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">{item.title}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
