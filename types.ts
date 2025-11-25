export interface NeisResponse<T> {
  [key: string]: [
    {
      head: [
        { list_total_count: number },
        { RESULT: { CODE: string; MESSAGE: string } }
      ];
    },
    {
      row: T[];
    }
  ];
}

export interface SchoolRow {
  ATPT_OFCDC_SC_CODE: string; // 시도교육청코드
  ATPT_OFCDC_SC_NM: string;   // 시도교육청명
  SD_SCHUL_CODE: string;      // 행정표준코드
  SCHUL_NM: string;           // 학교명
  LCTN_SC_NM: string;         // 소재지명
  ORG_RDNMA: string;          // 도로명주소
}

export interface MealRow {
  ATPT_OFCDC_SC_CODE: string;
  ATPT_OFCDC_SC_NM: string;
  SD_SCHUL_CODE: string;
  SCHUL_NM: string;
  MMEAL_SC_CODE: string;      // 식사코드 (1:조식, 2:중식, 3:석식)
  MMEAL_SC_NM: string;        // 식사명
  MLSV_YMD: string;           // 급식일자 (YYYYMMDD)
  MLSV_FGR: number;           // 급식인원수
  DDISH_NM: string;           // 요리명 (HTML 태그 포함됨)
  ORPLC_INFO: string;         // 원산지정보
  CAL_INFO: string;           // 칼로리정보
  NTR_INFO: string;           // 영양정보
}

export interface SelectedSchool {
  officeCode: string;
  schoolCode: string;
  schoolName: string;
  address: string;
}
