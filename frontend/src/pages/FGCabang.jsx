import React from 'react';
import Breadcrumb from '../components/Breadcrumb';
import { fgCabangData } from '../mock';
import { MapPin, Phone, User, FileText } from 'lucide-react';

const FGCabang = () => {
  return (
    <div className="min-h-screen pt-20 pb-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Breadcrumb items={[{ name: 'FG Cabang', path: '/fg-cabang' }]} />
        </div>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Forum GenRe Cabang</h1>
          <p className="text-lg text-gray-600">
            Jaringan Forum GenRe di seluruh Kabupaten/Kota Bengkulu
          </p>
        </div>

        {/* Ketua Cabang Section */}
        <div id="ketum" className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Ketua Cabang</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {fgCabangData.map((cabang) => (
              <div
                key={cabang.id}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-200 border border-gray-100"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-700 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{cabang.name}</h3>
                    <p className="text-blue-600 font-semibold mb-3">{cabang.ketua}</p>
                    <div className="space-y-2">
                      <div className="flex items-start text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0 text-gray-400" />
                        <span>{cabang.address}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Phone className="h-4 w-4 mr-2 flex-shrink-0 text-gray-400" />
                        <a href={`tel:${cabang.phone}`} className="hover:text-blue-600">
                          {cabang.phone}
                        </a>
                      </div>
                      <div className="text-xs text-gray-500 mt-3">
                        Berdiri: {new Date(cabang.establishedDate).toLocaleDateString('id-ID')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SK Section */}
        <div id="sk" className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">SK GenRe Kabupaten/Kota</h2>
          <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Cabang
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Nomor SK
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Tanggal Berdiri
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {fgCabangData.map((cabang) => (
                    <tr key={cabang.id} className="hover:bg-gray-50 transition-colors duration-200">
                      <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                        {cabang.name}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{cabang.skNumber}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {new Date(cabang.establishedDate).toLocaleDateString('id-ID', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => alert(`Membuka SK: ${cabang.skNumber}`)}
                          className="inline-flex items-center px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors duration-200"
                        >
                          <FileText className="h-4 w-4 mr-1" />
                          Lihat SK
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FGCabang;