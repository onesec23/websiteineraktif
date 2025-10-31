import React from 'react';
import Breadcrumb from '../components/Breadcrumb';
import { organizationStructure } from '../mock';
import { Users, Mail, Phone } from 'lucide-react';

const Kepengurusan = () => {
  return (
    <div className="min-h-screen pt-20 pb-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Breadcrumb items={[{ name: 'Kepengurusan', path: '/kepengurusan' }]} />
        </div>

        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Struktur Kepengurusan</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Tim solid yang berdedikasi untuk memajukan remaja Bengkulu melalui program-program GenRe
          </p>
        </div>

        {/* Leadership Structure */}
        <div className="mb-12">
          {/* Top Leadership */}
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-xl shadow-md p-6 w-80 border-2 border-blue-600">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-700 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {organizationStructure.ketua.name}
                </h3>
                <p className="text-blue-600 font-semibold mb-2">
                  {organizationStructure.ketua.position}
                </p>
              </div>
            </div>
          </div>

          {/* Second Level */}
          <div className="grid md:grid-cols-3 gap-6 mb-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow duration-200">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  {organizationStructure.wakilKetua.name}
                </h3>
                <p className="text-blue-600 font-medium text-sm">
                  {organizationStructure.wakilKetua.position}
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow duration-200">
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  {organizationStructure.sekretaris.name}
                </h3>
                <p className="text-purple-600 font-medium text-sm">
                  {organizationStructure.sekretaris.position}
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow duration-200">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  {organizationStructure.bendahara.name}
                </h3>
                <p className="text-blue-600 font-medium text-sm">
                  {organizationStructure.bendahara.position}
                </p>
              </div>
            </div>
          </div>

          {/* Divisions */}
          <div className="grid md:grid-cols-3 gap-6">
            {organizationStructure.bidang.map((bidang, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow duration-200"
              >
                <div className="mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">
                    Bidang {bidang.name}
                  </h3>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <div className="mb-3">
                    <p className="text-xs text-gray-500 mb-1">Koordinator</p>
                    <p className="font-semibold text-gray-900">{bidang.coordinator}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-2">Anggota</p>
                    <ul className="space-y-1">
                      {bidang.members.map((member, idx) => (
                        <li key={idx} className="text-sm text-gray-700">
                          • {member}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-2xl p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Hubungi Pengurus</h2>
          <p className="mb-6 text-blue-100">
            Ada pertanyaan atau ingin berkolaborasi? Jangan ragu untuk menghubungi kami
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="mailto:forumgenrebkl@gmail.com"
              className="inline-flex items-center px-6 py-3 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              <Mail className="h-5 w-5 mr-2" />
              Email Kami
            </a>
            <a
              href="tel:085764143822"
              className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-sm text-white font-medium rounded-lg hover:bg-white/20 transition-colors duration-200 border border-white/30"
            >
              <Phone className="h-5 w-5 mr-2" />
              Telepon
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Kepengurusan;