import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import { pikrArticles } from '../mock';
import { Calendar, Eye, Clock, User, ArrowLeft, Share2 } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const PIKRDetail = () => {
  const { slug } = useParams();
  const { toast } = useToast();
  const article = pikrArticles.find((a) => a.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!article) {
    return (
      <div className="min-h-screen pt-20 pb-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Artikel Tidak Ditemukan</h1>
            <Link
              to="/pik-r"
              className="inline-flex items-center text-blue-600 hover:text-blue-700"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Kembali ke PIK-R
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.excerpt,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: 'Link Disalin',
        description: 'Link artikel telah disalin ke clipboard',
      });
    }
  };

  const renderContent = () => {
    return article.content.split('\n').map((paragraph, index) => {
      if (paragraph.startsWith('# ')) {
        return (
          <h1 key={index} className="text-3xl font-bold text-gray-900 mt-8 mb-4">
            {paragraph.replace('# ', '')}
          </h1>
        );
      }
      if (paragraph.startsWith('## ')) {
        return (
          <h2 key={index} className="text-2xl font-bold text-gray-900 mt-6 mb-3">
            {paragraph.replace('## ', '')}
          </h2>
        );
      }
      if (paragraph.startsWith('### ')) {
        return (
          <h3 key={index} className="text-xl font-semibold text-gray-900 mt-4 mb-2">
            {paragraph.replace('### ', '')}
          </h3>
        );
      }
      if (paragraph.startsWith('#### ')) {
        return (
          <h4 key={index} className="text-lg font-semibold text-gray-900 mt-3 mb-2">
            {paragraph.replace('#### ', '')}
          </h4>
        );
      }
      if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
        return (
          <p key={index} className="font-bold text-gray-900 my-3 text-lg">
            {paragraph.replace(/\*\*/g, '')}
          </p>
        );
      }
      if (paragraph.match(/^\d+\./)) {
        return (
          <li key={index} className="ml-6 my-2 text-gray-700">
            {paragraph.replace(/^\d+\.\s*/, '')}
          </li>
        );
      }
      if (paragraph.startsWith('- ')) {
        return (
          <li key={index} className="ml-6 my-2 text-gray-700">
            {paragraph.replace('- ', '')}
          </li>
        );
      }
      if (paragraph.trim() === '') {
        return <div key={index} className="h-3"></div>;
      }
      return (
        <p key={index} className="my-4 text-gray-700 leading-relaxed">
          {paragraph}
        </p>
      );
    });
  };

  return (
    <div className="min-h-screen pt-20 pb-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Breadcrumb
            items={[
              { name: 'PIK-R', path: '/pik-r' },
              { name: article.title, path: `/pik-r/${article.slug}` },
            ]}
          />
        </div>

        {/* Back Button */}
        <Link
          to="/pik-r"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6 transition-colors duration-200"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Kembali ke Artikel PIK-R
        </Link>

        {/* Article */}
        <article className="bg-white rounded-xl shadow-md overflow-hidden">
          {/* Featured Image */}
          <div className="relative h-96 overflow-hidden">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <span className="px-3 py-1 bg-blue-600 text-white text-sm font-medium rounded-full mb-4 inline-block">
                {article.category}
              </span>
              <h1 className="text-4xl font-bold mb-4">{article.title}</h1>
            </div>
          </div>

          {/* Meta */}
          <div className="p-8 border-b border-gray-200">
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
              <div className="flex items-center">
                <User className="h-4 w-4 mr-2 text-gray-400" />
                {article.author}
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                {new Date(article.date).toLocaleDateString('id-ID', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2 text-gray-400" />
                {article.readTime}
              </div>
              <div className="flex items-center">
                <Eye className="h-4 w-4 mr-2 text-gray-400" />
                {article.views} kali dilihat
              </div>
              <button
                onClick={handleShare}
                className="ml-auto flex items-center text-blue-600 hover:text-blue-700 transition-colors duration-200"
              >
                <Share2 className="h-4 w-4 mr-2" />
                Bagikan
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="prose prose-lg max-w-none">
              {renderContent()}
            </div>
          </div>
        </article>

        {/* Related */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Artikel Terkait</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {pikrArticles
              .filter((a) => a.id !== article.id)
              .slice(0, 3)
              .map((relatedArticle) => (
                <Link
                  key={relatedArticle.id}
                  to={`/pik-r/${relatedArticle.slug}`}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-100"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={relatedArticle.image}
                      alt={relatedArticle.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <span className="px-2 py-1 bg-blue-100 text-blue-600 text-xs font-medium rounded">
                      {relatedArticle.category}
                    </span>
                    <h3 className="text-lg font-semibold text-gray-900 mt-2 line-clamp-2">
                      {relatedArticle.title}
                    </h3>
                  </div>
                </Link>
              ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 bg-gradient-to-br from-blue-600 to-purple-700 rounded-2xl p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Butuh Konseling Lebih Lanjut?</h2>
          <p className="mb-6 text-blue-100">
            Tim PIK-R kami siap membantu kamu dengan konseling dan informasi yang kamu butuhkan
          </p>
          <a
            href="mailto:forumgenrebkl@gmail.com"
            className="inline-flex items-center px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            Hubungi Kami
          </a>
        </div>
      </div>
    </div>
  );
};

export default PIKRDetail;