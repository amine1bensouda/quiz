import { Metadata } from 'next';
import { getAllQuiz, getAllCategories } from '@/lib/wordpress';
import QuizCard from '@/components/Quiz/QuizCard';
import Navigation from '@/components/Layout/Navigation';
import DisplayAd from '@/components/Ads/DisplayAd';
import { SITE_NAME } from '@/lib/constants';
import AnimatedShapes from '@/components/Layout/AnimatedShapes';
import BackgroundPattern from '@/components/Layout/BackgroundPattern';

export const metadata: Metadata = {
  title: 'All Quizzes',
  description: 'Discover all our interactive quizzes on various mathematics topics',
};

export const revalidate = 3600; // Revalider toutes les heures

export default async function QuizListPage() {
  const quizs = await getAllQuiz();

  return (
    <div className="relative bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 min-h-screen">
      <AnimatedShapes variant="hero" count={8} intensity="high" />
      <BackgroundPattern variant="luxury" opacity={0.12} />
      <Navigation />
      <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 bg-clip-text text-transparent mb-6 leading-tight">
            All Quizzes
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto backdrop-blur-sm bg-white/40 rounded-2xl p-6 inline-block">
            {quizs.length} quiz{quizs.length !== 1 ? 'zes' : ''} available to test your knowledge and improve your mathematics skills
          </p>
        </div>

        {/* Publicité */}
        <DisplayAd />

        {/* Quiz Grid */}
        {quizs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {quizs.map((quiz, index) => (
              <QuizCard key={quiz.id} quiz={quiz} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-block backdrop-blur-xl bg-white/80 rounded-3xl shadow-2xl p-12 border border-white/40">
              <div className="text-6xl mb-6">📚</div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-3">No Quizzes Available</h3>
              <p className="text-gray-700 text-lg">Check back soon for new quizzes!</p>
            </div>
          </div>
        )}

        {/* Publicité */}
        <DisplayAd />
      </div>
    </div>
  );
}

