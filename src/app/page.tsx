import Image from "next/image";

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-linear-to-br from-primary-50 via-white to-accent-50 dark:from-gray-900 dark:via-gray-800 dark:to-accent-900/20 py-24 sm:py-40 lg:py-48">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-1/4 w-72 h-72 bg-primary-200 dark:bg-primary-900/20 rounded-full blur-3xl opacity-20"></div>
          <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-accent-200 dark:bg-accent-900/20 rounded-full blur-3xl opacity-20"></div>
        </div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <span className="inline-block px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-semibold rounded-full mb-6 backdrop-blur-sm">
              ✨ Trusted by 100+ Schools Worldwide
            </span>
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tighter text-gray-900 dark:text-white mb-8">
              <span className="block">Manage Your School</span>
              <span className="block bg-linear-to-r from-primary-600 via-primary-500 to-accent-600 bg-clip-text text-transparent">Effortlessly</span>
            </h1>
            <p className="mx-auto max-w-3xl text-lg sm:text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-12 leading-relaxed font-light">
              The all-in-one ERP platform built for modern K-12 institutions. Streamline admissions, attendance, fees, and communication in one powerful system.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <button className="group px-8 py-4 bg-linear-to-r from-primary-600 to-primary-700 text-gray-900 dark:text-white font-semibold rounded-xl shadow-2xl dark:hover:bg-primary-900/10 hover:shadow-3xl hover:from-primary-700 hover:to-primary-800 transition-all transform hover:scale-105 active:scale-95">
                <span className="flex items-center gap-2">
                  Get Started Free
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </button>
              <button className="px-8 py-4 border-2 border-primary-600/30 text-gray-900 dark:text-white font-semibold rounded-xl hover:bg-primary-50 dark:hover:bg-primary-900/10 hover:border-primary-600 transition-all backdrop-blur-sm">
                Watch Demo →
              </button>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm">No credit card required • 14-day free trial • Cancel anytime</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-linear-to-r from-white via-primary-50/50 to-white dark:from-gray-800 dark:via-gray-800/50 dark:to-gray-800 py-16 sm:py-20 border-b border-primary-100 dark:border-gray-700">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="text-gray-700 dark:text-gray-300 text-5xl sm:text-6xl font-bold bg-linear-to-br from-primary-600 to-primary-700 bg-clip-text mb-3 group-hover:scale-110 transition-transform">100+</div>
              <p className="text-gray-600 dark:text-gray-400 font-medium text-lg">Schools Trust Us</p>
              <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">Growing every day</p>
            </div>
            <div className="text-center group">
              <div className="text-gray-700 dark:text-gray-300 text-5xl sm:text-6xl font-bold bg-linear-to-br from-accent-600 to-accent-700 bg-clip-text mb-3 group-hover:scale-110 transition-transform">50K+</div>
              <p className="text-gray-600 dark:text-gray-400 font-medium text-lg">Students Managed</p>
              <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">Across all platforms</p>
            </div>
            <div className="text-center group">
              <div className="text-gray-700 dark:text-gray-300 text-5xl sm:text-6xl font-bold bg-linear-to-br from-primary-600 to-primary-700 bg-clip-text mb-3 group-hover:scale-110 transition-transform">99.9%</div>
              <p className="text-gray-600 dark:text-gray-400 font-medium text-lg">Uptime SLA</p>
              <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">Enterprise-grade infrastructure</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="py-24 sm:py-32 bg-linear-to-b from-white via-primary-50/30 to-white dark:from-gray-900 dark:via-gray-900/50 dark:to-gray-900" id="features">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="inline-block px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-semibold rounded-full mb-4 backdrop-blur-sm">
              Features
            </span>
            <h2 className="text-5xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6">Everything You Need</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-light">Complete suite of modern tools to streamline every aspect of school management</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '👥',
                title: 'Student Management',
                desc: 'Centralized student information, enrollment, and documents',
                color: 'from-primary-500 to-primary-600'
              },
              {
                icon: '✓',
                title: 'Attendance Tracking',
                desc: 'Digital attendance with real-time notifications to parents',
                color: 'from-accent-500 to-accent-600'
              },
              {
                icon: '💳',
                title: 'Fee Management',
                desc: 'Online payments, invoicing, and financial reporting',
                color: 'from-primary-600 to-primary-700'
              },
              {
                icon: '📊',
                title: 'Analytics & Reports',
                desc: 'Real-time dashboards with actionable insights',
                color: 'from-accent-600 to-accent-700'
              },
              {
                icon: '📱',
                title: 'Mobile First',
                desc: 'Dedicated apps for parents, teachers, and administrators',
                color: 'from-primary-500 to-primary-600'
              },
              {
                icon: '🔒',
                title: 'Enterprise Security',
                desc: 'Bank-level encryption and compliance standards',
                color: 'from-accent-500 to-accent-600'
              },
            ].map((f, i) => (
              <div key={i} className="group relative overflow-hidden rounded-2xl p-8 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-primary-200 dark:hover:border-primary-800 transition-all duration-300">
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-linear-to-br ${f.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                {/* Shadow effect */}
                <div className="absolute inset-0 shadow-lg shadow-primary-500/0 group-hover:shadow-xl group-hover:shadow-primary-500/10 dark:group-hover:shadow-primary-900/20 rounded-2xl transition-shadow duration-300 pointer-events-none"></div>

                <div className="relative z-10">
                  <div className="text-5xl mb-6 transform group-hover:scale-110 group-hover:-translate-y-2 transition-transform duration-300">{f.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-transparent group-hover:bg-linear-to-r group-hover:from-primary-600 group-hover:to-accent-600 group-hover:bg-clip-text transition-all">{f.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-light">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 sm:py-32 bg-linear-to-r from-primary-600 via-primary-500 to-accent-600 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/3 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>
        </div>
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-5xl sm:text-6xl font-bold text-gray-800 dark:text-gray-400 dark:hover:text-white mb-8">Ready to Transform Your School?</h2>
          <p className="text-lg text-primary-100 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Join 100+ schools already saving time, improving operations, and enhancing student outcomes with our platform.
          </p>
          <button className="group px-10 py-4 bg-white text-primary-600 font-semibold rounded-xl hover:bg-primary-50 transition-all shadow-2xl hover:shadow-3xl transform hover:scale-105">
            <span className="flex items-center gap-2 justify-center text-black">
              Start Your Free Trial
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </span>
          </button>
        </div>
      </section>
    </div>
  );
}
