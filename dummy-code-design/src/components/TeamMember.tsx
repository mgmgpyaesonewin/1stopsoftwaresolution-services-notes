import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Mail, Linkedin, Github, Briefcase, GraduationCap, Code } from 'lucide-react';
import { teamMembers } from '../data/teamData';

export function TeamMember() {
  const { id } = useParams<{ id: string }>();
  const member = teamMembers.find((m) => m.id === id);

  if (!member) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-gray-900 mb-4">Team Member Not Found</h1>
          <Link to="/" className="text-blue-600 hover:text-blue-700">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center text-gray-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </section>

      {/* Profile Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden sticky top-24">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h1 className="text-gray-900 mb-2">{member.name}</h1>
                  <p className="text-blue-600 mb-4">{member.role}</p>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center text-gray-600">
                      <Briefcase className="w-5 h-5 mr-3 flex-shrink-0" />
                      <span>{member.experience} Experience</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <GraduationCap className="w-5 h-5 mr-3 flex-shrink-0" />
                      <span>{member.education}</span>
                    </div>
                  </div>

                  <div className="border-t pt-6 space-y-3">
                    <a
                      href={`mailto:${member.contact.email}`}
                      className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      <Mail className="w-5 h-5 mr-3" />
                      <span>Email</span>
                    </a>
                    {member.contact.linkedin && (
                      <a
                        href={member.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
                      >
                        <Linkedin className="w-5 h-5 mr-3" />
                        <span>LinkedIn</span>
                      </a>
                    )}
                    {member.contact.github && (
                      <a
                        href={member.contact.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
                      >
                        <Github className="w-5 h-5 mr-3" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* About */}
              <div className="mb-12">
                <h2 className="text-gray-900 mb-4">About</h2>
                <p className="text-gray-600 leading-relaxed">
                  {member.fullBio}
                </p>
              </div>

              {/* Expertise */}
              <div className="mb-12">
                <div className="flex items-center mb-4">
                  <Code className="w-6 h-6 text-blue-600 mr-2" />
                  <h2 className="text-gray-900">Core Expertise</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {member.expertise.map((skill, index) => (
                    <div
                      key={index}
                      className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-3 text-gray-700"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <h2 className="text-gray-900 mb-6">Notable Projects</h2>
                <div className="space-y-6">
                  {member.projects.map((project, index) => (
                    <div
                      key={index}
                      className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                    >
                      <h3 className="text-gray-900 mb-3">{project.name}</h3>
                      <p className="text-gray-600 mb-4">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="mt-12 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-8 border border-blue-200">
                <h3 className="text-gray-900 mb-2">Work with {member.name.split(' ')[0]}</h3>
                <p className="text-gray-600 mb-6">
                  {member.name.split(' ')[0]} is available to work on your project. Get started with a free consultation today.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Schedule a Consultation
                  <ArrowLeft className="ml-2 w-5 h-5 rotate-180" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
