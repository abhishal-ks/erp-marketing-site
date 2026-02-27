export const metadata = {
  title: "Pricing - YourERP",
  description: "View subscription tiers for YourERP school management software",
};

export default function PricingPage() {
  return (
    <section className="py-24 sm:py-32 bg-linear-to-b from-white via-primary-50/30 to-white dark:from-gray-900 dark:via-gray-900/50 dark:to-gray-900">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-semibold rounded-full mb-4 backdrop-blur-sm">
            Transparent Pricing
          </span>
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Plans Built for Every School
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-light">
            Start free, scale as needed. No hidden fees, no contracts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Starter Plan */}
          <div className="relative group rounded-2xl p-8 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-primary-200 dark:hover:border-primary-800 transition-all duration-300 hover:shadow-xl">
            <div className="absolute inset-0 bg-linear-to-br from-primary-500/5 to-accent-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl duration-300"></div>
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-semibold rounded-full mb-4">
                For Getting Started
              </span>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Free</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-gray-900 dark:text-white">₹0</span>
                <p className="text-gray-600 dark:text-gray-400 mt-2">Perfect for testing the platform</p>
              </div>
              <button className="w-full px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white font-semibold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-all">
                Get Started
              </button>
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-primary-600 dark:text-primary-400 font-bold">✓</span>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Up to 40 students</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Basic features</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-primary-600 dark:text-primary-400 font-bold">✓</span>
                  <p className="font-medium text-gray-900 dark:text-white">Core modules</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-primary-600 dark:text-primary-400 font-bold">✓</span>
                  <p className="font-medium text-gray-900 dark:text-white">Email support</p>
                </div>
              </div>
            </div>
          </div>

          {/* Professional Plan (Featured) */}
          <div className="relative group md:scale-105 rounded-2xl p-8 bg-linear-to-br from-primary-600 to-primary-700 dark:text-white border border-primary-500 shadow-2xl hover:shadow-3xl transition-all duration-300">
            <div className="absolute -top-7 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-accent-500 dark:text-white text-xs font-bold rounded-full">
              MOST POPULAR
            </div>
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm text-primary-100 text-xs font-semibold rounded-full mb-4">
                For Growing Schools
              </span>
              <h3 className="text-2xl font-bold mb-2">Standard</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold">₹5,000</span>
                <p className="text-primary-100 mt-2">/month • Perfect for most schools</p>
              </div>
              <button className="w-full px-6 py-3 bg-white text-gray-900 font-semibold rounded-xl hover:bg-primary-50 transition-all shadow-lg hover:shadow-xl">
                Start Free Trial
              </button>
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-accent-300 font-bold">✓</span>
                  <div>
                    <p className="font-medium">Up to 500 students</p>
                    <p className="text-sm text-primary-100">Everything in Free</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-accent-300 font-bold">✓</span>
                  <p className="font-medium">Advanced analytics & reports</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-accent-300 font-bold">✓</span>
                  <p className="font-medium">Mobile apps for all users</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-accent-300 font-bold">✓</span>
                  <p className="font-medium">Priority support</p>
                </div>
              </div>
            </div>
          </div>

          {/* Enterprise Plan */}
          <div className="relative group rounded-2xl p-8 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-primary-200 dark:hover:border-primary-800 transition-all duration-300 hover:shadow-xl">
            <div className="absolute inset-0 bg-linear-to-br from-primary-500/5 to-accent-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl duration-300"></div>
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-semibold rounded-full mb-4">
                For Large Districts
              </span>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Enterprise</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-gray-900 dark:text-white">Custom</span>
                <p className="text-gray-600 dark:text-gray-400 mt-2">Unlimited users, custom features</p>
              </div>
              <button className="w-full px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white font-semibold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-all">
                Contact Sales
              </button>
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-primary-600 dark:text-primary-400 font-bold">✓</span>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Unlimited students & users</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Everything in Standard</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-primary-600 dark:text-primary-400 font-bold">✓</span>
                  <p className="font-medium text-gray-900 dark:text-white">Dedicated account manager</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-primary-600 dark:text-primary-400 font-bold">✓</span>
                  <p className="font-medium text-gray-900 dark:text-white">Custom integrations</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-primary-600 dark:text-primary-400 font-bold">✓</span>
                  <p className="font-medium text-gray-900 dark:text-white">24/7 phone support</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20 text-center">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-12">Frequently Asked Questions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                q: 'Can I change plans anytime?',
                a: 'Yes! Upgrade or downgrade your plan at any time. Changes take effect immediately.'
              },
              {
                q: 'Is there a setup fee?',
                a: 'No setup fees, no contracts, and no hidden charges. Pay only for what you use.'
              },
              {
                q: 'Do you offer discounts for annual billing?',
                a: 'Yes! Save up to 20% when you commit to annual billing.'
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept all major credit cards, bank transfers, and multiple regional payment methods.'
              },
            ].map((item, i) => (
              <div key={i} className="text-left p-6 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">{item.q}</h4>
                <p className="text-gray-600 dark:text-gray-400 font-light">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
