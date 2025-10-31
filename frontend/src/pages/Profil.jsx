import React, { useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const Profil = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission
    toast({
      title: 'Pesan Terkirim',
      description: 'Terima kasih! Pesan Anda telah terkirim. Kami akan segera menghubungi Anda.',
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen pt-20 pb-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Breadcrumb items={[{ name: 'Profil GenRe', path: '/profil' }]} />
        </div>

        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Profil Forum GenRe Bengkulu</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Mengenal lebih dekat Forum Generasi Berencana Provinsi Bengkulu
          </p>
        </div>

        {/* About Section */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-12 border border-gray-100">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Tentang Kami</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Forum GenRe Bengkulu adalah organisasi kepemudaan yang bergerak dalam bidang kesehatan reproduksi dan pemberdayaan remaja. Kami hadir sebagai wadah bagi remaja Bengkulu untuk berkembang, belajar, dan berkontribusi dalam membangun generasi yang sehat, cerdas, dan berencana.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Melalui berbagai program edukasi, konseling, dan kegiatan pemberdayaan, kami berkomitmen untuk meningkatkan pemahaman remaja tentang kesehatan reproduksi, mencegah pernikahan dini, dan membantu remaja merencanakan masa depan yang lebih baik.
              </p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1536064479547-7ee40b74b807"
                alt="Forum GenRe"
                className="w-full h-full object-cover rounded-lg"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Visi</h2>
            <p className="text-gray-600 leading-relaxed">
              Terwujudnya remaja Bengkulu yang sehat, cerdas, berencana, dan berkarakter untuk mencapai Keluarga Kecil Bahagia Sejahtera.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Misi</h2>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2 font-bold">1.</span>
                <span>Meningkatkan pemahaman remaja tentang kesehatan reproduksi</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2 font-bold">2.</span>
                <span>Mencegah terjadinya pernikahan dini dan kehamilan tidak direncanakan</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2 font-bold">3.</span>
                <span>Memberdayakan remaja melalui program-program positif</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Section */}
        <div id="contact" className="grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Hubungi Kami</h2>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-5 w-5 text-blue-600" />
                </div>
                <div className="ml-4">
                  <h3 className="font-semibold text-gray-900 mb-1">Alamat Sekretariat</h3>
                  <p className="text-gray-600 text-sm">
                    Jl. S. Parman No. 112, Bengkulu
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="h-5 w-5 text-purple-600" />
                </div>
                <div className="ml-4">
                  <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                  <a
                    href="mailto:forumgenrebkl@gmail.com"
                    className="text-blue-600 hover:text-blue-700 text-sm"
                  >
                    forumgenrebkl@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="h-5 w-5 text-blue-600" />
                </div>
                <div className="ml-4">
                  <h3 className="font-semibold text-gray-900 mb-1">Telepon</h3>
                  <a
                    href="tel:085764143822"
                    className="text-blue-600 hover:text-blue-700 text-sm"
                  >
                    085764143822
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Kirim Pesan</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Nama
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                  Subjek
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Pesan
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center"
              >
                <Send className="h-5 w-5 mr-2" />
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profil;