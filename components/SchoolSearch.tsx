import React, { useState, useCallback } from 'react';
import { Search, MapPin, School } from 'lucide-react';
import { searchSchools } from '../services/neisService';
import { SchoolRow, SelectedSchool } from '../types';

interface SchoolSearchProps {
  onSelectSchool: (school: SelectedSchool) => void;
}

export const SchoolSearch: React.FC<SchoolSearchProps> = ({ onSelectSchool }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SchoolRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);
    try {
      const data = await searchSchools(query);
      setResults(data);
    } catch (err) {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [query]);

  return (
    <div className="w-full flex flex-col items-center justify-center min-h-[60vh] animate-fade-in-up">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">오늘 학교 급식 뭐 나와?</h2>
        <p className="text-gray-500">학교 이름을 검색해서 급식 메뉴를 확인해보세요.</p>
      </div>

      <form onSubmit={handleSearch} className="w-full max-w-md relative mb-8">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="학교 이름을 입력하세요 (예: 서울초)"
          className="w-full pl-12 pr-4 py-4 text-lg text-gray-900 bg-white border-2 border-orange-200 rounded-full shadow-sm focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all placeholder-gray-400"
        />
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-400 w-6 h-6" />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-orange-500 text-white px-4 py-2 rounded-full font-medium hover:bg-orange-600 transition-colors"
        >
          검색
        </button>
      </form>

      <div className="w-full max-w-md space-y-3">
        {loading && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mx-auto mb-2"></div>
            <p className="text-gray-500">학교 정보를 찾고 있어요...</p>
          </div>
        )}

        {!loading && searched && results.length === 0 && (
          <div className="text-center py-8 text-gray-500 bg-white rounded-2xl border border-orange-100 p-6">
            검색 결과가 없습니다. 정확한 학교 이름을 입력해주세요.
          </div>
        )}

        {!loading && results.map((school) => (
          <button
            key={school.SD_SCHUL_CODE}
            onClick={() => onSelectSchool({
              officeCode: school.ATPT_OFCDC_SC_CODE,
              schoolCode: school.SD_SCHUL_CODE,
              schoolName: school.SCHUL_NM,
              address: school.ORG_RDNMA
            })}
            className="w-full bg-white p-4 rounded-xl border border-orange-100 shadow-sm hover:shadow-md hover:border-orange-300 transition-all text-left flex items-start gap-3 group"
          >
            <div className="bg-orange-50 p-2 rounded-lg group-hover:bg-orange-100 transition-colors">
              <School className="w-6 h-6 text-orange-500" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-lg group-hover:text-orange-600 transition-colors">
                {school.SCHUL_NM}
              </h3>
              <div className="flex items-center text-sm text-gray-500 mt-1">
                <MapPin className="w-3 h-3 mr-1" />
                {school.ORG_RDNMA}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};