import React, { useState } from 'react';
import { Search, Download, Eye, Filter, FileText, BookOpen } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import { materiData } from '../mock';

const BankMateri = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedType, setSelectedType] = useState('Semua');

  const categories = ['Semua', 'Kesehatan', 'Program', 'Pelatihan', 'Edukasi', 'Laporan'];
  const types = ['Semua', 'document', 'article'];

  const filteredMateri = materiData.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Semua' || item.category === selectedCategory;
    const matchesType = selectedType === 'Semua' || item.type === selectedType;
    return matchesSearch && matchesCategory && matchesType;
  });

  const handleDownload = (item) => {
    alert(`Mengunduh: ${item.title}`);
  };

  const handleView = (item) => {
    alert(`Membuka: ${item.title}`);
  };

  return (
    <div className="min-h-screen pt-20 pb-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Breadcrumb items={[{ name: 'Bank Materi', path: '/bank-materi' }]} />
        </div>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Bank Materi</h1>
          <p className="text-lg text-gray-600">
            Kumpulan materi edukasi, panduan, dan dokumen untuk mendukung program GenRe
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Search className="h-4 w-4 inline mr-1" />
                Cari Materi
              </label>
              <input
                type="text"
                placeholder="Cari judul atau deskripsi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Filter className="h-4 w-4 inline mr-1" />
                Kategori
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Filter className="h-4 w-4 inline mr-1" />
                Tipe
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
              >
                <option value="Semua">Semua</option>
                <option value="document">Dokumen</option>
                <option value="article">Artikel</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-gray-600">
            Menampilkan <span className="font-semibold">{filteredMateri.length}</span> materi
          </p>
        </div>

        {/* Materials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMateri.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden border border-gray-100"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        {item.type === 'document' ? (
                          <FileText className="h-5 w-5 text-blue-600" />
                        ) : (
                          <BookOpen className="h-5 w-5 text-purple-600" />
                        )}
                      </div>
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-3 mb-4">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>{new Date(item.date).toLocaleDateString('id-ID')}</span>
                  {item.type === 'document' && (
                    <span>{item.downloadCount} unduhan</span>
                  )}
                  {item.type === 'article' && (
                    <span>{item.views} dilihat</span>
                  )}
                </div>
                <div className="flex gap-2">
                  {item.type === 'document' ? (
                    <button
                      onClick={() => handleDownload(item)}
                      className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Unduh
                    </button>
                  ) : (
                    <button
                      onClick={() => handleView(item)}
                      className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200 flex items-center justify-center"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      Baca
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredMateri.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">Tidak ada materi yang ditemukan</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BankMateri;