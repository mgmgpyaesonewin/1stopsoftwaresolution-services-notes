import { Link } from 'react-router-dom';
import { Check, Clock, TrendingUp, Handshake, DollarSign } from 'lucide-react';

export function Services() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-white mb-6">Flexible Pricing Models</h1>
          <p className="text-blue-100 max-w-3xl">
            Choose the pricing model that fits your needs. All options include direct architect access, full code ownership, and our quality guarantee.
          </p>
        </div>
      </section>

      {/* Pricing Models */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Value-Based Subscription */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-blue-600 text-white p-6">
                <div className="flex items-center mb-2">
                  <Clock className="w-6 h-6 mr-2" />
                  <h3 className="text-white">Value-Based Subscription</h3>
                </div>
                <p className="text-blue-100">Monthly plans with flexible features</p>
              </div>
              <div className="p-6">
                <div className="space-y-6 mb-6">
                  <div className="border-b pb-4">
                    <div className="flex items-baseline mb-2">
                      <span className="text-gray-900">$1,000</span>
                      <span className="text-gray-600">/month</span>
                    </div>
                    <p className="text-gray-700 mb-3">Starter</p>
                    <p className="text-gray-600">MVP, up to 2 features</p>
                  </div>
                  <div className="border-b pb-4">
                    <div className="flex items-baseline mb-2">
                      <span className="text-gray-900">$2,000</span>
                      <span className="text-gray-600">/month</span>
                    </div>
                    <p className="text-gray-700 mb-3">Growth</p>
                    <p className="text-gray-600">Up to 5 features/month</p>
                  </div>
                  <div>
                    <div className="flex items-baseline mb-2">
                      <span className="text-gray-900">$5,000</span>
                      <span className="text-gray-600">/month</span>
                    </div>
                    <p className="text-gray-700 mb-3">Scale</p>
                    <p className="text-gray-600">Complex systems, unlimited features</p>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-600">✓ Pause or cancel anytime</p>
                </div>
              </div>
            </div>

            {/* Profit-Sharing Partnership */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-green-500">
              <div className="bg-green-600 text-white p-6">
                <div className="flex items-center mb-2">
                  <Handshake className="w-6 h-6 mr-2" />
                  <h3 className="text-white">Profit-Sharing Partnership</h3>
                </div>
                <p className="text-green-100">We invest in your success</p>
              </div>
              <div className="p-6">
                <div className="space-y-4 mb-6">
                  <div className="flex items-start">
                    <Check className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Zero upfront cost for qualifying startups</span>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">5–15% equity + $500/month retainer</span>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">We grow when you grow</span>
                  </div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <p className="text-green-800">
                    Perfect for early-stage startups with high potential
                  </p>
                </div>
              </div>
            </div>

            {/* Outcome-Based Pricing */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-purple-600 text-white p-6">
                <div className="flex items-center mb-2">
                  <TrendingUp className="w-6 h-6 mr-2" />
                  <h3 className="text-white">Outcome-Based Pricing</h3>
                </div>
                <p className="text-purple-100">Pay only for results</p>
              </div>
              <div className="p-6">
                <div className="space-y-4 mb-6">
                  <div className="flex items-start">
                    <Check className="w-5 h-5 text-purple-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Pay only when milestones are achieved</span>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-5 h-5 text-purple-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Defined success metrics</span>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-5 h-5 text-purple-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">No results, no payment</span>
                  </div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                  <p className="text-purple-800">
                    Completely risk-free for clients
                  </p>
                </div>
              </div>
            </div>

            {/* Developer-as-a-Service */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-orange-600 text-white p-6">
                <div className="flex items-center mb-2">
                  <DollarSign className="w-6 h-6 mr-2" />
                  <h3 className="text-white">Developer-as-a-Service (DaaS)</h3>
                </div>
                <p className="text-orange-100">Hourly rates for flexibility</p>
              </div>
              <div className="p-6">
                <div className="mb-6">
                  <div className="flex items-baseline mb-4">
                    <span className="text-gray-900">$25</span>
                    <span className="text-gray-600">/hour</span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <Check className="w-5 h-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">Transparent time tracking</span>
                    </div>
                    <div className="flex items-start">
                      <Check className="w-5 h-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">Code reviews included</span>
                    </div>
                    <div className="flex items-start">
                      <Check className="w-5 h-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">Minimum 10 hours/month</span>
                    </div>
                  </div>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                  <p className="text-orange-800">
                    Great for ongoing support and maintenance
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Start Packages */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-gray-900 mb-12 text-center">Quick Start Packages</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-lg border-2 border-blue-200">
              <h3 className="text-gray-900 mb-4">MVP Launchpad</h3>
              <div className="mb-4">
                <div className="text-gray-900 mb-2">$1,000 one-time + $500/month</div>
                <p className="text-gray-600">4 weeks to MVP, production-ready</p>
              </div>
              <ul className="space-y-2 text-gray-600">
                <li>• Discovery & architecture</li>
                <li>• Core features development</li>
                <li>• Production deployment</li>
                <li>• 30-day support included</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-lg border-2 border-green-200">
              <h3 className="text-gray-900 mb-4">Product Accelerator</h3>
              <div className="mb-4">
                <div className="text-gray-900 mb-2">$2,000/month minimum</div>
                <p className="text-gray-600">Add features as needed, pause anytime</p>
              </div>
              <ul className="space-y-2 text-gray-600">
                <li>• Continuous feature development</li>
                <li>• Weekly demos & iterations</li>
                <li>• Full transparency & tracking</li>
                <li>• Pause or cancel flexibility</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Guarantee */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-white mb-8 text-center">Our Guarantee</h2>
          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg border border-white/20">
            <div className="space-y-6">
              <div>
                <h3 className="text-white mb-3">If it doesn't work as agreed:</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>• We fix it for free, or</li>
                  <li>• Refund 100% of that sprint</li>
                </ul>
              </div>
              <div className="border-t border-white/20 pt-6">
                <h3 className="text-white mb-3">Code Ownership:</h3>
                <p className="text-gray-300">
                  You always own 100% of the code with full repository access from day one. No vendor lock-in, no hidden terms.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-white mb-6">Ready to Get Started?</h2>
          <p className="text-blue-100 mb-8">
            Schedule a free 30-minute consultation to discuss your idea, assess technical needs, and find the perfect pricing model.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
          >
            Schedule Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
