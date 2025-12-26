import { CheckCircle, Target, TrendingUp } from 'lucide-react';

export function About() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-white mb-6">About Our Lean Model</h1>
          <p className="text-gray-300 max-w-3xl">
            We've reimagined software development to eliminate waste, reduce costs, and deliver faster results through direct collaboration.
          </p>
        </div>
      </section>

      {/* The Lean Model */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4">Our Solution: The Lean Model</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              A streamlined approach to software development that puts you in direct contact with the people building your product.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-gray-900 mb-6">Team Structure</h3>
              <div className="space-y-6">
                <div className="bg-blue-50 border-l-4 border-blue-600 p-6">
                  <h4 className="text-gray-900 mb-2">1 Solution Architect</h4>
                  <p className="text-gray-600">
                    Your direct technical partner who understands both technology and business. Available for all major decisions and technical discussions.
                  </p>
                </div>
                <div className="bg-green-50 border-l-4 border-green-600 p-6">
                  <h4 className="text-gray-900 mb-2">2 Full-Stack Developers</h4>
                  <p className="text-gray-600">
                    Experienced developers who handle end-to-end delivery. They work on both frontend and backend, ensuring seamless integration.
                  </p>
                </div>
                <div className="bg-purple-50 border-l-4 border-purple-600 p-6">
                  <h4 className="text-gray-900 mb-2">No Middlemen</h4>
                  <p className="text-gray-600">
                    Direct access to the people building your product. No account managers, no project coordinators, just builders.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1576936422505-18d321d54d40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBkZXZlbG9wZXJ8ZW58MXx8fHwxNzY2NjgyMjc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Developer coding"
                className="w-full h-full object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* The 1-Stop Advantage */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-gray-900 mb-12 text-center">The 1-Stop Advantage</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mr-4">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-gray-900">Direct Communication</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Talk directly to the solution architect</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Real answers, no delays</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Iterate in hours, not weeks</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mr-4">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="text-gray-900">Reduced Costs</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">No marketing or sales overhead</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">No account managers</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Every dollar goes into building your product</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-gray-900 mb-12 text-center">What Makes Us Different</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-lg">
              <h3 className="text-gray-900 mb-4">Marketing-Free Zone</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• No sales pitches or brochures</li>
                <li>• Just working software</li>
                <li>• Our work is our marketing</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-lg">
              <h3 className="text-gray-900 mb-4">Architect Direct Guarantee</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Response within 4 hours</li>
                <li>• Architect in every meeting</li>
                <li>• No junior developers learning on your budget</li>
                <li>• Technical decisions explained in business terms</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Specialization */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-gray-900 mb-12 text-center">Our Specialization</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-gray-900 mb-6">Industries</h3>
              <div className="space-y-3">
                <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-blue-600">
                  <p className="text-gray-900">Healthcare Tech</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-green-600">
                  <p className="text-gray-900">E-commerce</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-purple-600">
                  <p className="text-gray-900">FinTech</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-orange-600">
                  <p className="text-gray-900">SaaS Platforms</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-pink-600">
                  <p className="text-gray-900">Internal Tools</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-gray-900 mb-6">Technologies</h3>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="text-gray-700 mb-2">Frontend</p>
                  <p className="text-gray-600">React, Next.js, Vue, TypeScript</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="text-gray-700 mb-2">Backend</p>
                  <p className="text-gray-600">Node.js, Python, Go</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="text-gray-700 mb-2">Databases</p>
                  <p className="text-gray-600">PostgreSQL, MongoDB</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="text-gray-700 mb-2">Cloud & DevOps</p>
                  <p className="text-gray-600">AWS, Docker, CI/CD</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Clients Choose Us */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-white mb-12 text-center">Why Clients Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-white mb-2">Faster Time-to-Market</h3>
              <p className="text-blue-100">
                Launch your product weeks faster with our streamlined process
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-white mb-2">Full Transparency</h3>
              <p className="text-blue-100">
                Access to code, commits, and time tracking at all times
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-white mb-2">60% Lower Cost</h3>
              <p className="text-blue-100">
                Save significantly compared to traditional agencies
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-white mb-2">Low Risk</h3>
              <p className="text-blue-100">
                Pause anytime, pay only for working features
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-white mb-2">You Own the Code</h3>
              <p className="text-blue-100">
                100% code ownership with full repository access
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-white mb-2">Quality Guarantee</h3>
              <p className="text-blue-100">
                We fix issues for free or refund 100% of that sprint
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
