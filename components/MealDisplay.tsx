import React, { useEffect, useState, useMemo } from 'react';
import { format, addDays, subDays, parseISO } from 'date-fns';
import { ko } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Calendar, Info, Flame, Scale } from 'lucide-react';
import { getDietInfo, cleanDishName } from '../services/neisService';
import { SelectedSchool, MealRow } from '../types';
import { MEAL_COLORS } from '../constants';

interface MealDisplayProps {
  school: SelectedSchool;
}

export const MealDisplay: React.FC<MealDisplayProps> = ({ school }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [meals, setMeals] = useState<MealRow[]>([]);
  const [loading, setLoading] = useState(false);

  // Format date for API (YYYYMMDD)
  const apiDate = useMemo(() => format(currentDate, 'yyyyMMdd'), [currentDate]);
  
  // Format date for Display (YYYY년 M월 D일 (요일))
  const displayDate = useMemo(() => format(currentDate, 'yyyy년 M월 d일 (EEEE)', { locale: ko }), [currentDate]);

  useEffect(() => {
    const fetchMeals = async () => {
      setLoading(true);
      try {
        const data = await getDietInfo(school.officeCode, school.schoolCode, apiDate);
        setMeals(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchMeals();
  }, [school, apiDate]);

  const handlePrevDay = () => setCurrentDate(prev => subDays(prev, 1));
  const handleNextDay = () => setCurrentDate(prev => addDays(prev, 1));
  const handleToday = () => setCurrentDate(new Date());

  // Meal types mapping (1: 조식, 2: 중식, 3: 석식)
  const mealTypeMap = {
    '1': '아침 (조식)',
    '2': '점심 (중식)',
    '3': '저녁 (석식)'
  };

  const getMealStyle = (code: string) => {
    if (code === '1') return MEAL_COLORS.BREAKFAST;
    if (code === '2') return MEAL_COLORS.LUNCH;
    if (code === '3') return MEAL_COLORS.DINNER;
    return MEAL_COLORS.LUNCH;
  };

  return (
    <div className="w-full animate-fade-in">
      {/* School Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-orange-100 mb-6 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-1">{school.schoolName}</h2>
        <p className="text-gray-500 text-sm">{school.address}</p>
      </div>

      {/* Date Navigation */}
      <div className="sticky top-20 z-40 bg-white/90 backdrop-blur-md rounded-2xl shadow-md p-2 mb-6 border border-orange-100 flex items-center justify-between">
        <button 
          onClick={handlePrevDay}
          className="p-3 hover:bg-orange-50 rounded-xl text-orange-600 transition-colors"
          aria-label="이전 날짜"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <div className="flex flex-col items-center cursor-pointer" onClick={handleToday}>
          <div className="flex items-center gap-2 text-gray-800 font-bold text-lg">
            <Calendar className="w-5 h-5 text-orange-500" />
            {displayDate}
          </div>
          {format(new Date(), 'yyyyMMdd') === apiDate && (
            <span className="text-xs font-semibold text-orange-500 bg-orange-100 px-2 py-0.5 rounded-full mt-1">오늘</span>
          )}
        </div>

        <button 
          onClick={handleNextDay}
          className="p-3 hover:bg-orange-50 rounded-xl text-orange-600 transition-colors"
          aria-label="다음 날짜"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Content */}
      <div className="space-y-6">
        {loading ? (
          <div className="space-y-4">
            {[1, 2].map(i => (
              <div key={i} className="bg-white rounded-2xl p-6 h-64 shadow-sm animate-pulse border border-gray-100">
                <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
                <div className="space-y-3">
                  <div className="h-4 bg-gray-100 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-100 rounded w-2/3"></div>
                  <div className="h-4 bg-gray-100 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : meals.length > 0 ? (
          meals.map((meal) => {
            const styles = getMealStyle(meal.MMEAL_SC_CODE);
            const dishes = cleanDishName(meal.DDISH_NM);
            
            return (
              <div key={meal.MMEAL_SC_CODE} className="bg-white rounded-2xl shadow-sm border border-orange-50 overflow-hidden hover:shadow-md transition-shadow">
                <div className={`px-6 py-3 border-b ${styles.bg} ${styles.border} flex justify-between items-center`}>
                  <h3 className={`font-bold text-lg ${styles.text}`}>
                    {mealTypeMap[meal.MMEAL_SC_CODE as keyof typeof mealTypeMap] || meal.MMEAL_SC_NM}
                  </h3>
                  <div className={`bg-white/50 px-3 py-1 rounded-full text-xs font-medium ${styles.text}`}>
                    {meal.CAL_INFO}
                  </div>
                </div>
                
                <div className="p-6">
                  <ul className="space-y-2 mb-6">
                    {dishes.map((dish, idx) => (
                      <li key={idx} className="flex items-start text-gray-700 font-medium text-lg">
                        <span className="w-2 h-2 mt-2.5 mr-3 bg-orange-300 rounded-full flex-shrink-0" />
                        {dish}
                      </li>
                    ))}
                  </ul>

                  <div className="grid grid-cols-2 gap-3 text-xs text-gray-400 bg-gray-50 p-4 rounded-xl">
                     <div className="flex items-start gap-2">
                        <Flame className="w-4 h-4 text-orange-400 shrink-0" />
                        <div>
                           <p className="font-semibold text-gray-500 mb-1">영양정보</p>
                           <p className="line-clamp-2 leading-relaxed">{meal.NTR_INFO.replace(/<br\/>/g, ', ')}</p>
                        </div>
                     </div>
                     <div className="flex items-start gap-2">
                        <Scale className="w-4 h-4 text-blue-400 shrink-0" />
                        <div>
                           <p className="font-semibold text-gray-500 mb-1">원산지</p>
                           <p className="line-clamp-2 leading-relaxed">{meal.ORPLC_INFO.replace(/<br\/>/g, ', ')}</p>
                        </div>
                     </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-orange-200">
            <Info className="w-12 h-12 text-orange-200 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">급식 정보가 없습니다.</p>
            <p className="text-gray-400 text-sm mt-1">주말이거나 공휴일일 수 있어요.</p>
          </div>
        )}
      </div>
    </div>
  );
};
