import React, { useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import { dutaGenreData } from '../mock';
import { Award, Instagram } from 'lucide-react';

const DutaGenRe = () => {
  const [selectedLevel, setSelectedLevel] = useState('all');

  const filteredDuta = selectedLevel === 'all'
    ? dutaGenreData
    : dutaGenreData.filter((duta) => duta.level === selectedLevel);

  return (
    <div className="min-h-screen pt-20 pb-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Breadcrumb items={[{ name: 'Duta GenRe', path: '/duta-genre' }]} />
        </div>

        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Duta GenRe Bengkulu</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Para duta yang menyuarakan pentingnya kesehatan reproduksi dan pemberdayaan remaja
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-white rounded-lg shadow-sm p-1 border border-gray-200">
            <button
              onClick={() => setSelectedLevel('all')}
              className={`px-6 py-2 rounded-md font-medium transition-colors duration-200 ${
                selectedLevel === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Semua
            </button>
            <button
              onClick={() => setSelectedLevel('provinsi')}
              className={`px-6 py-2 rounded-md font-medium transition-colors duration-200 ${
                selectedLevel === 'provinsi'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Duta Provinsi
            </button>
            <button
              onClick={() => setSelectedLevel('kabupaten')}
              className={`px-6 py-2 rounded-md font-medium transition-colors duration-200 ${
                selectedLevel === 'kabupaten'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Duta Kabupaten/Kota
            </button>
          </div>
        </div>

        {/* Duta Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDuta.map((duta) => (
            <div
              key={duta.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-200"
            >
              <div className="relative h-80">
                <img
                  src={duta.photo}
                  alt={duta.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-1">{duta.name}</h3>
                  <p className="text-blue-200 text-sm font-medium">{duta.title}</p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{duta.bio}</p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center">
                    <Award className="h-4 w-4 mr-1 text-blue-600" />
                    Prestasi
                  </h4>
                  <ul className="space-y-1">
                    {duta.achievements.map((achievement, idx) => (
                      <li key={idx} className="text-sm text-gray-600">
                        • {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={`https://instagram.com/${duta.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors duration-200"
                >
                  <Instagram className="h-4 w-4 mr-1" />
                  {duta.instagram}
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredDuta.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">Tidak ada duta yang ditemukan</p>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-br from-blue-600 to-purple-700 rounded-2xl p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Ingin Menjadi Duta GenRe?</h2>
          <p className="mb-6 text-blue-100 max-w-2xl mx-auto">
            Bergabunglah dengan kami untuk menjadi agen perubahan dan menyuarakan pentingnya kesehatan reproduksi remaja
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

export default DutaGenRe;