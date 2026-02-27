export const metadata = {
  title: "About Us - YourERP",
  description: "Learn about the team behind YourERP",
};

export default function AboutPage() {
  return (
    <div className="bg-gradient-to-b from-white via-primary-50/30 to-white dark:from-gray-900 dark:via-gray-900/50 dark:to-gray-900">
      {/* Hero Section */}
      <section className="py-24 sm:py-32">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-semibold rounded-full mb-4 backdrop-blur-sm">
              Our Story
            </span>
            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Transforming Education Through Technology
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 font-light max-w-2xl mx-auto">
              We believe every school deserves access to modern, powerful tools that help educators focus on what matters most: teaching and learning.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 border border-gray-100 dark:border-gray-700 shadow-xl hover:shadow-2xl transition-all">
              <div className="text-5xl mb-6">🎯</div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Our Mission</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-light mb-4">
                To empower K-12 schools with intuitive, secure, and comprehensive technology solutions that streamline operations and enhance the educational experience for students, teachers, and administrators.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-light">
                We are committed to making school management simple, so educators can dedicate more time to what truly matters: inspiring the next generation of leaders.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 border border-gray-100 dark:border-gray-700 shadow-xl hover:shadow-2xl transition-all">
              <div className="text-5xl mb-6">🌟</div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Our Vision</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-light mb-4">
                To be the most trusted and innovative education technology platform in India, where technology genuinely enhances teaching and learning outcomes.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-light">
                We envision a future where schools of all sizes have access to enterprise-grade tools that help them operate more efficiently and create better educational experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 sm:py-24 bg-gradient-to-r from-primary-50 to-accent-50 dark:from-gray-800 dark:to-gray-800">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 font-light">
              These principles guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: '🔒',
                title: 'Security First',
                desc: 'We prioritize the safety and privacy of every student, parent, and educator on our platform.'
              },
              {
                icon: '❤️',
                title: 'Education Focused',
                desc: 'Every feature is designed with educators and students in mind, not just administrators.'
              },
              {
                icon: '🚀',
                title: 'Innovation',
                desc: 'We constantly evolve and improve our platform based on real feedback from schools.'
              },
              {
                icon: '🤝',
                title: 'Partnership',
                desc: 'We view our customers as partners, invested in their success and growth.'
              },
            ].map((value, i) => (
              <div key={i} className="bg-white dark:bg-gray-900 rounded-xl p-8 border border-gray-100 dark:border-gray-800">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{value.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 font-light">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 sm:py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center">Our Journey</h2>
          
          <div className="space-y-12">
            {[
              {
                year: '2026',
                title: 'Founded',
                desc: 'A small team of education and tech enthusiasts identified a critical gap: modern schools needed modern tools. YourERP was born with a simple vision.'
              },
              {
                year: '2027',
                title: 'First Schools',
                desc: 'Our first 10 schools went live with YourERP. Their feedback was invaluable in shaping our product roadmap and features.'
              },
              {
                year: '2028',
                title: 'Rapid Growth',
                desc: 'Within 2 years, 100+ schools across India trusted YourERP to manage their operations. Student base grew to 50,000+.'
              },
              {
                year: 'Today',
                title: 'Market Leaders',
                desc: 'We continue to innovate and expand, serving diverse school types from small private schools to large educational groups.'
              },
            ].map((milestone, i) => (
              <div key={i} className="flex gap-8">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-accent-600 rounded-full flex items-center justify-center text-white font-bold text-lg mb-4">
                    {i + 1}
                  </div>
                  {i < 3 && <div className="w-1 h-16 bg-gradient-to-b from-primary-400 to-primary-200 dark:from-primary-600 dark:to-gray-700"></div>}
                </div>
                <div className="pb-8">
                  <div className="text-primary-600 dark:text-primary-400 font-bold mb-2">{milestone.year}</div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{milestone.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 font-light">{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-primary-600 to-accent-600">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '100+', label: 'Active Schools' },
              { number: '50K+', label: 'Students Managed' },
              { number: '200+', label: 'Team Members' },
              { number: '24/7', label: 'Support' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-4xl sm:text-5xl font-bold text-white mb-2">{stat.number}</div>
                <p className="text-primary-100 font-light">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 sm:py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Ready to Join the YourERP Family?</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 font-light">
            Hundreds of schools are already transforming their operations. It's time for yours to be next.
          </p>
          <button className="px-10 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-xl hover:shadow-lg transition-all">
            <span className="flex items-center gap-2 justify-center">
              Start Your Free Trial
              <span>→</span>
            </span>
          </button>
        </div>
      </section>
    </div>
  );
}
