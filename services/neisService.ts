import { BASE_URL, NEIS_API_KEY } from '../constants';
import { MealRow, NeisResponse, SchoolRow } from '../types';

/**
 * Searches for schools by name using the NEIS schoolInfo API.
 * This is necessary because meal info requires codes, not just names.
 */
export const searchSchools = async (schoolName: string): Promise<SchoolRow[]> => {
  if (!schoolName || schoolName.length < 2) return [];

  const url = `${BASE_URL}/schoolInfo?KEY=${NEIS_API_KEY}&Type=json&pIndex=1&pSize=100&SCHUL_NM=${encodeURIComponent(schoolName)}`;

  try {
    const response = await fetch(url);
    const data = (await response.json()) as NeisResponse<SchoolRow>;

    if (data.schoolInfo) {
      return data.schoolInfo[1].row;
    }
    return [];
  } catch (error) {
    console.error("Failed to search schools:", error);
    throw new Error("학교 정보를 불러오는 데 실패했습니다.");
  }
};

/**
 * Fetches meal information for a specific school and date.
 */
export const getDietInfo = async (
  officeCode: string,
  schoolCode: string,
  date: string // Format: YYYYMMDD
): Promise<MealRow[]> => {
  const url = `${BASE_URL}/mealServiceDietInfo?KEY=${NEIS_API_KEY}&Type=json&pIndex=1&pSize=100&ATPT_OFCDC_SC_CODE=${officeCode}&SD_SCHUL_CODE=${schoolCode}&MLSV_YMD=${date}`;

  try {
    const response = await fetch(url);
    const data = (await response.json()) as NeisResponse<MealRow>;

    if (data.mealServiceDietInfo) {
      return data.mealServiceDietInfo[1].row;
    }
    return [];
  } catch (error) {
    console.error("Failed to fetch diet info:", error);
    // NEIS API returns error structure if no data found, usually we just return empty array
    return [];
  }
};

/**
 * Helper to clean the dish name string.
 * Removes HTML tags (<br/>) and optionally allergy info numbers like (1.2.3).
 */
export const cleanDishName = (dishString: string): string[] => {
  // Split by <br/> to get individual items
  const items = dishString.split(/<br\s*\/?>/gi);
  
  return items.map(item => {
    // Remove allergy information (numbers inside parentheses) if desired.
    // Keeping it for safety, but making it less prominent in UI is handled by CSS.
    // For now, let's just trim whitespace.
    return item.trim();
  }).filter(item => item.length > 0);
};
