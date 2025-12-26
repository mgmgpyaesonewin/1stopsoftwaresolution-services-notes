import { Search, Layers, Code, Rocket, Shield, CheckCircle } from 'lucide-react';

export function Process() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-purple-900 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-white mb-6">Our Development Process</h1>
          <p className="text-purple-100 max-w-3xl">
            A streamlined, transparent process designed to deliver working software quickly while keeping you in the loop every step of the way.
          </p>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {/* Week 1 */}
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center">
                  <Search className="w-8 h-8" />
                </div>
              </div>
              <div className="flex-1">
                <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
                  <h3 className="text-gray-900 mb-3">Week 1: Discovery</h3>
                  <p className="text-gray-600 mb-4">
                    We dive deep into your requirements to ensure we understand your vision and technical needs.
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Requirements gathering & analysis</li>
                    <li>• Technical feasibility assessment</li>
                    <li>• Timeline estimation</li>
                    <li>• Cost breakdown & pricing model selection</li>
                    <li>• Initial wireframes or mockups</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Week 2 */}
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center">
                  <Layers className="w-8 h-8" />
                </div>
              </div>
              <div className="flex-1">
                <div className="bg-purple-50 border-l-4 border-purple-600 p-6 rounded-r-lg">
                  <h3 className="text-gray-900 mb-3">Week 2: Architecture</h3>
                  <p className="text-gray-600 mb-4">
                    Our solution architect designs a robust system that scales with your needs.
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    <li>• System architecture design</li>
                    <li>• Technology stack selection</li>
                    <li>• Database schema design</li>
                    <li>• API structure planning</li>
                    <li>• First working prototype</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Week 3+ */}
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center">
                  <Code className="w-8 h-8" />
                </div>
              </div>
              <div className="flex-1">
                <div className="bg-green-50 border-l-4 border-green-600 p-6 rounded-r-lg">
                  <h3 className="text-gray-900 mb-3">Week 3+: Development</h3>
                  <p className="text-gray-600 mb-4">
                    Iterative development in 2-week sprints with continuous feedback and deployment.
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    <li>• 2-week sprint cycles</li>
                    <li>• Weekly demos & feedback sessions</li>
                    <li>• Continuous integration & deployment</li>
                    <li>• Real-time progress tracking</li>
                    <li>• Direct architect access via Slack</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Launch */}
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-orange-600 text-white rounded-full flex items-center justify-center">
                  <Rocket className="w-8 h-8" />
                </div>
              </div>
              <div className="flex-1">
                <div className="bg-orange-50 border-l-4 border-orange-600 p-6 rounded-r-lg">
                  <h3 className="text-gray-900 mb-3">Launch & Support</h3>
                  <p className="text-gray-600 mb-4">
                    We ensure a smooth launch and provide ongoing support to keep your product running flawlessly.
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Production environment setup</li>
                    <li>• Deployment & launch</li>
                    <li>• 30-day warranty period</li>
                    <li>• Performance monitoring</li>
                    <li>• Optional ongoing maintenance plans</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sprint Workflow */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-gray-900 mb-12 text-center">Inside a 2-Week Sprint</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-blue-600 mb-2">Day 1</div>
              <h3 className="text-gray-900 mb-2">Sprint Planning</h3>
              <p className="text-gray-600">
                Define goals, prioritize features, and establish success metrics for the sprint.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-green-600 mb-2">Days 2-6</div>
              <h3 className="text-gray-900 mb-2">Development Phase 1</h3>
              <p className="text-gray-600">
                Build core features with daily commits and progress updates via Slack.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-purple-600 mb-2">Day 7</div>
              <h3 className="text-gray-900 mb-2">Mid-Sprint Review</h3>
              <p className="text-gray-600">
                Demo progress, gather feedback, and adjust priorities if needed.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-orange-600 mb-2">Days 8-13</div>
              <h3 className="text-gray-900 mb-2">Development Phase 2</h3>
              <p className="text-gray-600">
                Complete features, perform testing, and prepare for deployment.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md md:col-span-2 lg:col-span-1">
              <div className="text-pink-600 mb-2">Day 14</div>
              <h3 className="text-gray-900 mb-2">Sprint Demo</h3>
              <p className="text-gray-600">
                Present completed features and gather comprehensive feedback.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md md:col-span-2 lg:col-span-1">
              <div className="text-indigo-600 mb-2">Day 14</div>
              <h3 className="text-gray-900 mb-2">Deployment</h3>
              <p className="text-gray-600">
                Deploy to production or staging environment for testing.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md md:col-span-2">
              <div className="text-teal-600 mb-2">Continuous</div>
              <h3 className="text-gray-900 mb-2">Communication</h3>
              <p className="text-gray-600">
                24/7 Slack access, 4-hour response time guarantee, and weekly sync meetings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency & Tools */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-gray-900 mb-12 text-center">Full Transparency</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-gray-900 mb-3">Code Access</h3>
              <p className="text-gray-600">
                Full repository access from day one. See every commit, every change, in real-time.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-full mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-gray-900 mb-3">Time Tracking</h3>
              <p className="text-gray-600">
                Transparent time logs for every hour worked. Know exactly what you're paying for.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 text-purple-600 rounded-full mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-gray-900 mb-3">Progress Dashboard</h3>
              <p className="text-gray-600">
                Real-time project dashboard showing tasks, progress, and upcoming features.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-full mb-6">
              <Shield className="w-10 h-10" />
            </div>
            <h2 className="text-white mb-4">Quality Assurance</h2>
            <p className="text-gray-300 max-w-3xl mx-auto">
              Every line of code is reviewed, tested, and validated before deployment.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-lg border border-white/10">
              <h3 className="text-white mb-2">Code Reviews</h3>
              <p className="text-gray-300">
                Every pull request reviewed by the solution architect before merging.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-lg border border-white/10">
              <h3 className="text-white mb-2">Automated Testing</h3>
              <p className="text-gray-300">
                Unit tests, integration tests, and end-to-end testing for reliability.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-lg border border-white/10">
              <h3 className="text-white mb-2">Security Audits</h3>
              <p className="text-gray-300">
                Regular security checks and vulnerability scanning.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-lg border border-white/10">
              <h3 className="text-white mb-2">Performance Optimization</h3>
              <p className="text-gray-300">
                Load testing and optimization for speed and scalability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Getting Started */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-white mb-6">Ready to Start Your Project?</h2>
          <p className="text-blue-100 mb-8">
            Book a free 30-minute consultation to discuss your requirements and see how our process can accelerate your product development.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
          >
            Schedule Free Consultation
          </a>
        </div>
      </section>
    </div>
  );
}
