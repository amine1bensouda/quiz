import { Metadata } from 'next';
import Image from 'next/image';
import { SITE_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn more about ${SITE_NAME} and our mission to provide quality mathematics education for ACT and SAT exam success`,
};

export default function AboutUsPage() {
  return (
    <div className="bg-gradient-to-b from-white via-gray-50 to-white">
      <div className="container mx-auto px-4 py-12 md:py-20">
        {/* Our Journey Section */}
        <section className="mb-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Text Content */}
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                  Our Journey to ACT and SAT Exam Success
                </h1>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    At {SITE_NAME}, we started with a simple but powerful idea: we love solving math problems, 
                    and we love helping students succeed. We saw that students around the world needed structured, 
                    reliable support for ACT and SAT math exams, and we knew we could make a real difference.
                  </p>
                  <p>
                    We believe that every math obstacle can be overcome with the right approach, the right tools, 
                    and the right support. That's why we've built a platform that offers real help, practical tools, 
                    and a clear path to math mastery through expertly designed courses, interactive quizzes, and 
                    full-length exams.
                  </p>
                  <p>
                    Our mission is simple: to ensure that every student has access to the resources and support 
                    they need to excel in their ACT and SAT math exams. We're here to guide you, encourage you, 
                    and celebrate your success every step of the way.
                  </p>
                  <p className="text-gray-900 font-semibold text-lg mt-6">
                    Join us on this journey to success!
                  </p>
                </div>
              </div>

              {/* Image */}
              <div className="relative w-full h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/Untitled-design-91.png"
                  alt="Team collaboration and unity - hands stacked together"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Separator */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="border-t border-gray-200"></div>
        </div>

        {/* Our Values Section */}
        <section className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-gray-600 font-medium mb-4">Join us on this journey to success!</p>
            <div className="border-t border-gray-200 mb-8"></div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              At {SITE_NAME}, our core values are the foundation of everything we do. As a committed and 
              forward-thinking platform, we uphold these values as essential pillars that guide our actions, 
              our journey, and our relationship with our students, particularly in preparing them for success 
              in the ACT and SAT exam.
            </p>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {/* Commitment */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                  <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Commitment</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                At {SITE_NAME}, we are dedicated to fostering educational growth and opportunity. We ensure 
                that our courses are created with the highest standards of quality and accessibility. Additionally, 
                a portion of our revenue supports educational initiatives and resources for underserved communities.
              </p>
            </div>

            {/* Excellence */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                  <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Excellence</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                We are dedicated to offering our learners top-quality courses and an exceptional learning experience. 
                Our commitment to excellence ensures that every course is designed to provide practical, real-world 
                knowledge, supported by outstanding customer service.
              </p>
            </div>

            {/* Community */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                  <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Community</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                At {SITE_NAME}, we strive to build a vibrant and supportive community centered around our commitment 
                to practical engineering excellence. We prioritize collaboration, knowledge sharing, and mutual support 
                to help each member achieve their goals and succeed in their professional journey.
              </p>
            </div>

            {/* Integrity */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                  <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Integrity</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                We operate with authenticity and fairness in everything we do. Honesty and transparency are core values 
                that guide our interactions and our commitment to delivering trustworthy educational content.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
