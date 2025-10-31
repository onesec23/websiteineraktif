import React from 'react';
import Breadcrumb from '../components/Breadcrumb';
import { pikrData } from '../mock';
import { MapPin, Phone, User, Clock, CheckCircle } from 'lucide-react';

const PIKR = () => {
  return (
    <div className="min-h-screen pt-20 pb-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Breadcrumb items={[{ name: 'PIK-R', path: '/pik-r' }]} />
        </div>

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Pusat Informasi dan Konseling Remaja (PIK-R)
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl">
            PIK-R adalah wadah kegiatan program GenRe yang dikelola dari, oleh, dan untuk remaja guna memberikan pelayanan informasi dan konseling tentang kesehatan reproduksi.
          </p>
        </div>

        {/* About PIK-R */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-12 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Apa itu PIK-R?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-600 mb-4 leading-relaxed">
                PIK-R merupakan pusat kegiatan yang memberikan pelayanan informasi dan konseling kesehatan reproduksi serta kegiatan-kegiatan penunjang lainnya. PIK-R dikelola dari, oleh dan untuk remaja untuk membantu remaja dalam memahami dan menyadari kesehatan reproduksi.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Layanan PIK-R:</h3>
              <ul className="space-y-2">
                <li className="flex items-start text-gray-600">
                  <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                  <span>Konseling kesehatan reproduksi</span>
                </li>
                <li className="flex items-start text-gray-600">
                  <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                  <span>Edukasi dan penyuluhan</span>
                </li>
                <li className="flex items-start text-gray-600">
                  <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                  <span>Rujukan ke layanan kesehatan</span>
                </li>
                <li className="flex items-start text-gray-600">
                  <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                  <span>Pendampingan remaja</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* PIK-R List */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Daftar PIK-R di Bengkulu</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pikrData.map((pikr) => (
              <div
                key={pikr.id}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-200 border border-gray-100"
              >
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-semibold rounded-full">
                      PIK-R {pikr.type}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{pikr.name}</h3>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-start text-sm text-gray-600">
                    <MapPin className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0 text-gray-400" />
                    <span>{pikr.address}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <User className="h-4 w-4 mr-2 flex-shrink-0 text-gray-400" />
                    <span>Koordinator: {pikr.coordinator}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Phone className="h-4 w-4 mr-2 flex-shrink-0 text-gray-400" />
                    <a href={`tel:${pikr.phone}`} className="hover:text-blue-600">
                      {pikr.phone}
                    </a>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="h-4 w-4 mr-2 flex-shrink-0 text-gray-400" />
                    <span>{pikr.openHours}</span>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <p className="text-xs text-gray-500 mb-2">Layanan:</p>
                  <div className="flex flex-wrap gap-1">
                    {pikr.services.map((service, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-2xl p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Butuh Konseling?</h2>
          <p className="mb-6 text-blue-100 max-w-2xl mx-auto">
            Jangan ragu untuk mengunjungi PIK-R terdekat atau hubungi kami untuk informasi lebih lanjut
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

export default PIKR;