// Shared lab data for the prototype (People, student pages, News). In the Jekyll build this becomes
// _data/people.yml, presentations.yml, awards.yml, events.yml, news.yml.
// Sources: existing site 02_students / 03_photos / 04_awards / 06_conference (2026-04) + handoff 'added 2026 awards'.
// Enrolment, award labels and the two 2026 fall dates still need confirmation.
window.LAB = (() => {
  const MEMBERS = [
    { id: 'seunghoon-kim',   ko: '김승훈', en: 'Seunghoon Kim',   deg: 'phd', int: ['최적화 모델', '도시계획', '빅데이터'] },
    { id: 'sarang-park',     ko: '박사랑', en: 'Sarang Park',     deg: 'phd', int: ['도시기본계획', '인구감소', '공간구조'] },
    { id: 'seongkyung-hong', ko: '홍성경', en: 'Seongkyung Hong', deg: 'phd', int: ['인구', '최적화 모델', '공간분석'] },
    { id: 'hyewon-ji',       ko: '지혜원', en: 'Hyewon Ji',       deg: 'phd', int: [] },
    { id: 'minji-kang',      ko: '강민지', en: 'Minji Kang',      deg: 'ms',  int: ['대중교통', '인구 이동성', '시설 최적화'] },
    { id: 'chaewon-lee',     ko: '이채원', en: 'Chaewon Lee',     deg: 'ms',  int: ['부동산 금융', '공간분석', '머신러닝'] },
    { id: 'younghwan-lee',   ko: '이영환', en: 'Younghwan Lee',   deg: 'ms',  int: ['부동산 개발', '부동산 금융', '토지이용계획'] },
    { id: 'junsu-yook',      ko: '육준수', en: 'Junsu Yook',      deg: 'ms',  int: ['부동산 개발', '부동산 금융', '타당성 분석'] },
    { id: 'eunchong-oh',     ko: '오은총', en: 'Eunchong Oh',     deg: 'ms',  int: ['건축·공간설계', '도시계획', '도시설계'] },
    { id: 'jonghyeok-yun',   ko: '윤종혁', en: 'Jonghyeok Yun',   deg: 'ms',  int: ['부동산 개발', '부동산 금융', '공간분석'] },
    { id: 'haneul-jang',     ko: '장하늘', en: 'Haneul Jang',     deg: 'ms',  int: ['부동산 개발', '공간구조', '인구 이동성'] },
    { id: 'junkyu-shin',     ko: '신준규', en: 'Junkyu Shin',     deg: 'ms',  int: [] },
    { id: 'minjae-kim',      ko: '김민재', en: 'Minjae Kim',      deg: 'ms',  int: [] },
  ];
  const DEG = { phd: ['박사과정', 'Ph.D. Students', 'Ph.D. Student'], ms: ['석사과정', 'M.S. Students', 'M.S. Student'] };
  // 재학 형태 (time) and 기수 (cohort) come from the member Google Sheet; nothing is shown until a value exists.
  const TIME = { ft: ['풀타임', 'Full-time'], pt: ['파트타임', 'Part-time'] };
  // Published-to-web CSV URL of the member sheet (File → Share → Publish to web → CSV). Empty = use MEMBERS above only.
  const SHEET_CSV = '';

  // each paper / talk recorded once and linked to every member among its authors
  const KPA_S26 = ['2026 대한국토도시계획학회 춘계학술대회', '2026.04.24'];
  const KPA_F26 = ['2026 대한국토·도시계획학회 추계학술대회', '2026.10.31'];
  const KPA_F25 = ['2025 대한국토도시계획학회 추계학술대회', '2025.11.01'];
  const KST_S26 = ['2026 대한교통학회 춘계학술대회', '2026.03.13'];
  const KST_F25 = ['2025 대한교통학회 추계학술대회', '2025.09.26'];
  const UDI_S26 = ['2026 한국도시설계학회 춘계학술대회', '2026.04.18'];
  const UDI_F25 = ['2025 한국도시설계학회 추계학술대회', '2025.11.08'];
  const URE_S25 = ['2025 한국도시부동산학회 춘계학술대회', '2025.05.24'];
  const KST_F26 = ['2026 대한교통학회 추계학술대회', '2026.09.18'];
  const UDI_F26 = ['2026 한국도시설계학회 추계학술대회', '2026.10.17'];
  const URS_S26 = ['2026 한국도시재생학회 춘계학술대회', '2026.05.08'];
  const APSA26 = ['International Conference Asian-Pacific Planning Societies 2026', '2026.08.19'];
  const HKSTS26 = ['2026 제30회 홍콩교통학회 국제학술대회 (HKSTS 2026)', '2026.12.15'];
  // ---------- publications ----------
  // Source: CV_EOM_EN_261012 (latest; everything in it is listed, its categories and bibliographic data win)
  // + older items that are only on the existing site (01_professor.md; kept, CV does not replace past records).
  // Original-language titles are kept for Korean / Japanese papers (from the existing site); en = English title from the CV.
  // type: sci = CV 'SCIE, SSCI' list, intl = CV 'in English' list, dom = Korean / Japanese journals.
  // Order inside a year follows the CV, then the older-site items. m = month, only where the DOI record gives it.
  // corr: marked '(Corresponding author)' in the CV. a: lab faculty / members among the authors (Korean names, for links).
  const PUBS = [
    // ----- SCIE / SSCI (CV) -----
    { id: 'kang-eom-2026-jtg', y: 2026, m: 12, type: 'sci', idx: 'SSCI', a: ['강민지', '엄선용'], au: 'Kang, M., & Eom, S.',
      t: 'Diagnosing public transport disadvantage in multi-activity accessibility: Opportunity-side and service-side signals',
      j: 'Journal of Transport Geography', vol: '137', art: '104848', doi: '10.1016/j.jtrangeo.2026.104848' },
    { id: 'park-eom-lee-2026-jtg', y: 2026, m: 7, type: 'sci', idx: 'SSCI', corr: true, a: ['엄선용', '이명훈'], au: 'Park, J., Eom, S., & Lee, M. H.',
      t: 'Benchmarking living-zone plans with mobility community detection: Evidence from Seoul’s mobile-phone-based mobility data',
      j: 'Journal of Transport Geography', vol: '135', art: '104753', doi: '10.1016/j.jtrangeo.2026.104753' },
    { id: 'kang-eom-2026-ag', y: 2026, m: 6, type: 'sci', idx: 'SSCI', corr: true, a: ['강민지', '엄선용'], au: 'Kang, M., & Eom, S.',
      t: 'Multi-activity accessibility by public transit: Regional disparities in daily access to essential services',
      j: 'Applied Geography', vol: '191', art: '104004', doi: '10.1016/j.apgeog.2026.104004' },
    { id: 'xiao-2026-hi', y: 2026, type: 'sci', idx: 'SSCI', au: 'Xiao, Y., Lin, J. J., Eom, S., & Sho, K.',
      t: 'Gender–age inequalities in public service facility demand: Spatiotemporal evidence from Tokyo', j: 'Habitat International', vol: '174', art: '103873' },
    { id: 'yeo-2025-ijst', y: 2025, type: 'sci', idx: 'SSCI', au: 'Yeo, J., Jang, K., Eom, S., Kang, H., & Shim, J.',
      t: 'Deciphering long-term evolutionary patterns in inter-city travel networks in South Korea: Growth and decline of cities in association with inter-city connections',
      j: 'International Journal of Sustainable Transportation', vol: '19', no: '8', pp: '706–719' },
    { id: 'yuan-2024-hi', y: 2024, type: 'sci', idx: 'SSCI', au: 'Yuan, L., Sho, K., Eom, S., Nishi, H., Hasegawa, D., Zhao, H., … & Masumura, A.',
      t: 'Changes in visitor behaviour across COVID-19 pandemic: Unveiling urban visitation dynamics and non-linear relationships with the built environment using mobile big data',
      j: 'Habitat International', vol: '154', art: '103216' },
    { id: 'eom-2024-scs', y: 2024, m: 1, type: 'sci', idx: 'SCIE', au: 'Eom, S., Kim, H., Hasegawa, D., & Yamada, I.',
      t: 'Pedestrian movement with large-scale GPS records and transit-oriented development attributes', j: 'Sustainable Cities and Society', vol: '102', art: '105223' },
    { id: 'sung-eom-2024-hi', y: 2024, m: 1, type: 'sci', idx: 'SSCI', corr: true, au: 'Sung, H., & Eom, S.',
      t: 'Evaluating transit-oriented new town development: Insights from Seoul and Tokyo', j: 'Habitat International', vol: '144', art: '102996' },
    { id: 'eom-2022-ijdrr', y: 2022, m: 7, type: 'sci', idx: 'SCIE', au: 'Eom, S., Umemoto, M., & Suzuki, T.',
      t: 'Cross-border evacuation and intermunicipal cooperation during large-scale flood disasters', j: 'International Journal of Disaster Risk Reduction', vol: '79', art: '103159' },
    { id: 'eom-2022-pg', y: 2022, type: 'sci', idx: 'SSCI', au: 'Eom, S., Jang, M., & Ji, N. S.',
      t: 'Human mobility change pattern and influencing factors during COVID-19, from the outbreak to the deceleration stage: A study of Seoul Metropolitan City', j: 'The Professional Geographer', vol: '74', no: '1', pp: '1–15' },
    { id: 'eom-2022-ijst', y: 2022, type: 'sci', idx: 'SSCI', au: 'Eom, S., & Nishihori, Y.',
      t: 'How weather and special events affect pedestrian activities: Volume, space, and time', j: 'International Journal of Sustainable Transportation', vol: '16', no: '5', pp: '462–475' },
    { id: 'yang-2021-jtg', y: 2021, m: 10, type: 'sci', idx: 'SSCI', corr: true, au: 'Yang, L., Eom, S., & Suzuki, T.',
      t: 'Measuring railway network performance considering accessibility levels in cities worldwide', j: 'Journal of Transport Geography', vol: '96', art: '103211' },
    { id: 'matsumoto-2021-energies', y: 2021, m: 4, type: 'sci', idx: 'SCIE', au: 'Matsumoto, K., Nakamine, Y., Eom, S., & Kato, H.',
      t: 'Demographic, social, economic, and regional factors affecting the diffusion of hybrid electric vehicles in Japan', j: 'Energies', vol: '14', art: '2130' },
    { id: 'chang-2020-aag', y: 2020, type: 'sci', idx: 'SSCI', au: 'Chang, H., Yu, D. J., Markolf, S. A., Hong, C. Y., Eom, S., Song, W., & Bae, D.',
      t: 'Understanding urban flood resilience in the Anthropocene: A social–ecological–technological systems (SETS) learning framework', j: 'Annals of the American Association of Geographers', vol: '111', no: '3', pp: '837–857' },
    { id: 'eom-2020-ijgis', y: 2020, type: 'sci', idx: 'SCIE', a: ['엄선용', '이명훈'], au: 'Eom, S., Suzuki, T., & Lee, M. H.',
      t: 'A land-use mix allocation model considering adjacency, intensity, and proximity', j: 'International Journal of Geographical Information Science', vol: '34', no: '5', pp: '899–923' },

    // ----- other international, in English (CV) -----
    { id: 'tsujimoto-2026-mlwa', y: 2026, type: 'intl', au: 'Tsujimoto, E., Eom, S., & Suzuki, T.',
      t: 'Road-oriented attention and class-balanced learning for post-disaster road damage segmentation', j: 'Machine Learning with Applications', art: '100956' },
    { id: 'tsujimoto-2026-ojits', y: 2026, type: 'intl', au: 'Tsujimoto, E., Eom, S., & Suzuki, T.',
      t: 'A semi-supervised framework for road condition assessment: From minor surface distress to post-disaster failures', j: 'IEEE Open Journal of Intelligent Transportation Systems' },
    { id: 'liu-eom-suzuki-2026-trip', y: 2026, m: 3, type: 'intl', idx: 'ESCI', au: 'Liu, L., Eom, S., & Suzuki, T.',
      t: 'Exploring network scale separation strategies for car-bicycle integration', j: 'Transportation Research Interdisciplinary Perspectives', vol: '36', art: '101920', doi: '10.1016/j.trip.2026.101920' },
    { id: 'huang-2024-ch', y: 2024, m: 2, type: 'intl', idx: 'SCOPUS', corr: true, au: 'Huang, Y., Eom, S., & Suzuki, T.',
      t: 'Preference-based jogging route selection in downtown Tokyo', j: 'Cities & Health', vol: '8', no: '3', pp: '390–404' },
    { id: 'eom-2022-isprs', y: 2022, m: 5, type: 'intl', idx: 'SCOPUS', au: 'Eom, S., & Nishihori, Y.',
      t: 'Investigation on visiting pattern change in commercial areas during COVID-19: A case study of 21 cities in Japan', j: 'ISPRS Annals of the Photogrammetry, Remote Sensing and Spatial Information Sciences', vol: 'V-4-2022', pp: '41–48' },
    { id: 'chang-2020-jee', y: 2020, type: 'intl', au: 'Chang, H., Eom, S., Makido, Y., & Bae, D. H.',
      t: 'Land use change, extreme precipitation events, and flood damage in South Korea: A spatial approach', j: 'Journal of Extreme Events', vol: '7', no: '3', art: '2150001' },
    { id: 'eom-2019-irspsd', y: 2019, m: 4, type: 'intl', idx: 'SCOPUS', au: 'Eom, S., & Suzuki, T.',
      t: 'Spatial distribution of pedestrian space in central Tokyo regarding building, public transportation and urban renewal projects', j: 'International Review for Spatial Planning and Sustainable Development', vol: '7', no: '2', pp: '108–124' },

    // ----- Korean journals (CV within 5 years, then older items from the existing site) -----
    { id: 'jeong-eom-2026-its', y: 2026, type: 'dom', corr: true, au: '정혜원, 엄선용',
      t: '경기도 주거지 개발사업지구의 다차원 건조환경과 통행목적별 지속가능 교통수단 분담률의 관계',
      en: 'Associations between the multidimensional built environment and sustainable mode shares by trip purpose in residential development districts of Gyeonggi Province',
      j: '한국ITS학회 논문지', vol: '25', no: '4', pp: '16–44' },
    // from the BK21 성과관리 목록 (2611): published, not in the CV
    { id: 'cho-2026-rea', y: 2026, m: 4, type: 'dom', corr: true, a: ['엄선용', '이명훈'], au: '조에스더, 이명훈, 엄선용', chk: '저자 순서 확인',
      t: '백화점 폐점이 아파트 가격과 주변 상권에 미치는 영향: 수원·창원 폐점 백화점 사례를 대상으로', j: '부동산분석', vol: '12', no: '1', pp: '243–265' },
    { id: 'kim-eom-2025-kurs', y: 2025, m: 6, type: 'dom', corr: true, a: ['김승훈', '엄선용'], au: '김승훈, 엄선용', chk: '저자 순서 확인',
      t: '도시공간의 양적·혼합적 특성이 건물 에너지소비량에 미치는 영향', j: '국토도시공간연구', vol: '20', no: '1', pp: '18–31' },
    { id: 'hasegawa-eom-2024-cpij', y: 2024, m: 10, type: 'dom', au: '長谷川大輔, 嚴先鏞',
      t: '大規模人流データを活用した駅徒歩圏の広がりと分布の計測',
      en: 'Quantifying the extent and distribution of station catchment areas with large-scale people flow data', j: '都市計画論文集', vol: '59', no: '3', pp: '1217–1223', doi: '10.11361/journalcpij.59.1217' },
    { id: 'ahn-2026-kpa', y: 2026, type: 'dom', a: ['엄선용', '이명훈'], au: '안성원, 이유리, 엄선용, 이명훈',
      t: '연령별 인구구조 유형화와 전이 패턴 분석: 2003~2023년 시·군·구 중심으로',
      en: 'Age-specific population structure typology and transition patterns: A cluster-based analysis of Korean municipalities (2003–2023)',
      j: '국토계획', vol: '61', no: '3', pp: '101–115' },
    { id: 'eom-2023-jkpa', y: 2023, m: 10, type: 'dom', au: 'Eom, S., Yeo, H. J., & Byun, E.',
      t: 'Facility resources allocation model response to spread of infectious diseases: Focusing on COVID-19 isolation facilities', j: 'Journal of Korea Planning Association (국토계획)', vol: '58', no: '5', pp: '77–88' },
    { id: 'song-eom-2021-kpa', y: 2021, m: 8, type: 'dom', corr: true, au: '송혜승, 엄선용',
      t: '생활인프라 도보거점배치모델 구축과 평가: 서울시 도봉구를 대상으로',
      en: 'Development and evaluation of walking core allocation model of living infrastructure: Case study of Dobong-gu, Seoul',
      j: '국토계획', vol: '56', no: '4', pp: '74–87' },
    { id: 'kwak-2013-kpa', y: 2013, m: 10, type: 'dom', a: ['엄선용', '이명훈'], au: '곽은미, 엄선용, 이명훈',
      t: '토지이용패턴 특성이 통행발생량에 미치는 영향에 관한 연구 – 서울시를 중심으로 –', j: '국토계획', vol: '48', no: '5', pp: '7–21' },
    { id: 'kim-2013-kpa', y: 2013, m: 2, type: 'dom', a: ['엄선용', '이명훈'], au: '김수연, 엄선용, 이명훈',
      t: '토지이용특성별 서울시 역세권의 범위 설정에 관한 연구', j: '국토계획', vol: '48', no: '1', pp: '23–37' },
    { id: 'eom-2012-kpa-a', y: 2012, m: 2, type: 'dom', a: ['엄선용', '이명훈'], au: '엄선용, 김수연, 안근철, 이명훈',
      t: '대학 주변지역의 토지이용 특성에 따른 관리방안에 관한 연구 – 토지이용 용도와 개발밀도 특성을 중심으로 –', j: '국토계획', vol: '47', no: '1', pp: '45–55' },
    { id: 'eom-2012-kpa-b', y: 2012, m: 2, type: 'dom', a: ['엄선용', '이명훈'], au: '엄선용, 송옥희, 이명훈',
      t: '지속가능한 도시 개발을 위한 친환경 건축물 인증제도의 개선 방안에 관한 연구 – 도시계획적 요소를 중심으로 –', j: '국토계획', vol: '47', no: '1', pp: '19–31' },

    // ----- Japanese journals (CV within 5 years; Japanese titles from the existing site where it has them) -----
    { id: 'takeuchi-2026-gis', y: 2026, type: 'dom', chk: '권호·쪽 확인', au: 'Takeuchi, M., Eom, S., & Suzuki, T.',
      t: 'Spatiotemporal patterns of stay clusters and intergenerational correlations based on location information by age group', j: 'Theory and Applications of GIS', vol: '61', no: '1', pp: '149–158' },
    { id: 'takeuchi-2026-cpij', y: 2026, type: 'dom', chk: '권호·쪽 확인', au: 'Takeuchi, M., Eom, S., & Suzuki, T.',
      t: 'Measuring intra-urban mobility efficiency and extracting traffic corridors based on GPS data', j: 'Journal of the City Planning Institute of Japan', vol: '61', no: '1', pp: '149–158' },
    { id: 'kitaguchi-2025-cpij', y: 2025, type: 'dom', au: 'Kitaguchi, R., Eom, S., & Suzuki, T.',
      t: 'Quantitative evaluation of mobility constraints caused by spatial fragmentation around railway stations across Japan', j: 'Journal of the City Planning Institute of Japan', vol: '60', no: '2', pp: '248–255' },
    { id: 'takeuchi-2024-cpij-a', y: 2024, type: 'dom', au: 'Takeuchi, M., Hayasaka, R., Eom, S., & Suzuki, T.',
      t: 'Block-level trip generation/attraction and travel characteristics using GPS data and building usage composition in Tokyo wards', j: 'Journal of the City Planning Institute of Japan', vol: '59', no: '2', pp: '177–188' },
    { id: 'tobimatsu-2024-cpij', y: 2024, type: 'dom', au: 'Tobimatsu, R., Eom, S., & Suzuki, T.',
      t: 'Stability analysis of population based on the age composition types and their transitions in small areas', j: 'Journal of the City Planning Institute of Japan', vol: '59', no: '3', pp: '1232–1239' },
    { id: 'takeuchi-2024-cpij-b', y: 2024, type: 'dom', au: 'Takeuchi, M., Eom, S., & Suzuki, T.',
      t: 'Classification of facility composition and human flow pattern in commercial districts and their stay and travel characteristics in Tokyo wards', j: 'Journal of the City Planning Institute of Japan', vol: '59', no: '3', pp: '555–562' },
    { id: 'eom-2023-cpij', y: 2023, m: 10, type: 'dom', au: '嚴先鏞, 長谷川大輔',
      t: '人口変動を考慮した拠点計画手法に基づいた将来の拠点配置戦略の検討',
      en: 'An urban core allocation model considering dynamic population changes for developing a strategic urban core planning approach', j: '都市計画論文集', vol: '58', no: '3', pp: '585–591' },
    { id: 'nishihori-2023-jsce', y: 2023, m: 4, type: 'dom', au: '西堀泰英, 嚴先鏞',
      t: '新型コロナウィルス感染拡大前後の商業集積地滞在人口の変化とその要因分析', j: '土木学会論文集', vol: '79', no: '6' },
    { id: 'hasegawa-2022-cpij', y: 2022, m: 10, type: 'dom', au: '長谷川大輔, 嚴先鏞, 西堀泰英',
      t: 'コロナ禍における商業集積地の公共交通のアクセシビリティの変化との滞在人口との関係', tr: '코로나 기간에 있어서 상업집적지의 대중교통 접근성 변화 및 체재인구와의 관계',
      en: 'Change in public transportation accessibility and relationship with floating population change pattern', j: '都市計画論文集', vol: '57', no: '3', pp: '1281–1287', doi: '10.11361/journalcpij.57.1281' },
    { id: 'enomoto-2022-cpij', y: 2022, m: 10, type: 'dom', au: '榎本俊祐, 嚴先鏞, 鈴木勉',
      t: '人口密度分布に対応した都市拠点と公共交通路線の同時最適配置モデル分析', tr: '인구밀도분포에 대응한 도시거점과 대중교통노선의 동시 최적 배치 모델 분석',
      en: 'Modeling optimal configuration of urban centers and public transport routes that correspond to population distribution', j: '都市計画論文集', vol: '57', no: '2', pp: '337–344', doi: '10.11361/journalcpij.57.337' },
    { id: 'sano-2022-cpij', y: 2022, m: 10, type: 'dom', au: '佐野雅人, 嚴先鏞, 鈴木勉',
      t: '越境施設利用からみた隣接自治体依存構造の空間分析', tr: '도시지역 간 연계시설 이용에서 본 인접 지자체 의존 구조의 공간분석',
      en: 'Analyzing spatial dependency structure on adjacent municipalities evaluated by cross-border facility use estimation', j: '都市計画論文集', vol: '57', no: '3', pp: '1453–1460', doi: '10.11361/journalcpij.57.1453' },
    { id: 'nishihori-2022-jste', y: 2022, m: 8, type: 'dom', au: '西堀泰英, 加藤秀樹, 嚴先鏞, 豊木博泰, 佐々木邦明',
      t: 'Wi-Fiパケットセンサーデータを用いたコロナ禍における中心市街地の人々の活動分析', tr: 'Wi-Fi 패킷센서 데이터를 이용한 코로나 기간 중 중심시가지 사람들의 활동 분석',
      en: 'Analysis for people’s activities of city center in COVID-19 pandemic using Wi-Fi data', j: '交通工学論文集', vol: '8', no: '2', pp: 'B_53–B_62', doi: '10.14954/jste.8.2_B_53' },
    { id: 'nishihori-2021-cpij', y: 2021, m: 10, type: 'dom', au: '西堀泰英, 嚴先鏞, 佐々木邦明, 加藤秀樹',
      t: '交通ビッグデータを用いた地方都市中心市街地の人出等に対するCOVID-19感染拡大防止対策の影響分析', tr: '교통빅데이터를 이용한 지방도시 중심시가지의 유동인구 등에 대한 COVID-19 감염확대방지대책의 영향 분석',
      en: 'Analysis on the effect of COVID-19 measures on human mobility in downtown of local city using transportation big data', j: '都市計画論文集', vol: '56', no: '3', pp: '834–841', doi: '10.11361/journalcpij.56.834' },
    { id: 'hasegawa-2021-cpij', y: 2021, m: 10, type: 'dom', au: '長谷川大輔, 嚴先鏞',
      t: 'ダイヤの接続性を考慮した地域公共交通網の性能評価手法に関する研究', tr: '운행시간표의 연결성을 고려한 지역 대중교통망의 성능평가방법에 관한 연구',
      en: 'Evaluation method of public transportation network performance considering connectivity of timetables', j: '都市計画論文集', vol: '56', no: '3', pp: '532–538', doi: '10.11361/journalcpij.56.532' },
    { id: 'jokaji-2021-cpij', y: 2021, m: 10, type: 'dom', au: '定梶圭, 嚴先鏞, 鈴木勉',
      t: '施設集積に基づいた鉄道駅の類型化と拠点性に関する研究', tr: '시설집적에 기초한 철도역의 유형화와 거점성에 관한 연구',
      en: 'Analysis on facility accumulation around railway stations and classification for suitability as urban cores', j: '都市計画論文集', vol: '56', no: '2', pp: '397–402', doi: '10.11361/journalcpij.56.397' },
    { id: 'nishihori-2021-jsce', y: 2021, m: 4, type: 'dom', au: '西堀泰英, 嚴先鏞',
      t: '中山間地における自動運転に対応した道路空間整備延長の分析 ～整備優先順位設定手法の検討～', tr: '중산간지역에서의 자동 운전에 대응한 도로 공간 정비 연장의 분석 – 정비 우선 순위 설정 수법의 검토',
      en: 'An analysis on estimation of the necessary length of network improvement for autonomous vehicles in mountainous area: Proposal of route planning method',
      j: '土木学会論文集D3（土木計画学）', vol: '76', no: '5', pp: 'I_937–I_944', doi: '10.2208/jscejipm.76.5_I_937' },
    { id: 'eom-2020-cpij', y: 2020, m: 10, type: 'dom', au: '嚴先鏞, 長谷川大輔',
      t: '日常生活における施設利用時の複数施設利用を考慮した拠点配置と自治体の利便性評価', tr: '일상 생활에서 시설 이용 시 복수 시설 이용을 고려한 거점 배치와 지자체의 편의성 평가', j: '都市計画論文集', vol: '55', no: '3', pp: '1078–1085' },
    { id: 'sano-2020-cpij', y: 2020, m: 10, type: 'dom', au: '佐野雅人, 嚴先鏞, 鈴木勉',
      t: '都市拠点設計への応用のための全国自治体の地域施設配置比較評価', tr: '도시 거점 설계에 응용을 위한 전국 지자체의 지역 시설 배치 비교 평가', j: '都市計画論文集', vol: '55', no: '3', pp: '1086–1091' },
    { id: 'enomoto-2020-cpij', y: 2020, m: 10, type: 'dom', au: '榎本俊祐, 嚴先鏞, 鈴木勉',
      t: '公共交通運賃の空間構造と公共交通優位地域の空間的評価', tr: '대중교통 운임의 공간구조와 대중교통 우위지역의 공간적 평가', j: '都市計画論文集', vol: '55', no: '3', pp: '1227–1232' },
    { id: 'nishihori-2020-jste', y: 2020, m: 2, type: 'dom', au: '西堀泰英, 嚴先鏞',
      t: '中心市街地における駐車場利用実態データを活用した利用者の活動分析', tr: '중심 시가지의 주차장 이용 실태 데이터를 활용한 이용자의 활동 분석', j: '交通工学論文集', vol: '6', no: '2', pp: 'B_46–B_53' },
    { id: 'eom-2019-cpij', y: 2019, m: 10, type: 'dom', au: '嚴先鏞, 西堀泰英, 坪井志朗',
      t: '複数の施設の集約を考慮した利便性の評価と公共交通利用者の不便の要因に関する研究', tr: '복수 시설의 집약을 고려한 편의성 평가와 대중교통 이용자의 불편 요인에 관한 연구', j: '都市計画論文集', vol: '54', no: '3', pp: '1549–1555' },
    { id: 'eom-2018-cpij-a', y: 2018, m: 10, type: 'dom', au: '嚴先鏞, 山村拓巳, 鈴木勉',
      t: '立地合致度指標を用いた公共施設立地の商業集積との空間的関係に関する研究', tr: '입지 일치도 지표를 이용한 공공 시설 입지의 상업 집적과의 공간적 관계에 관한 연구', j: '都市計画論文集', vol: '53', no: '3', pp: '1442–1447' },
    { id: 'eom-2018-cpij-b', y: 2018, m: 10, type: 'dom', au: '嚴先鏞, 鈴木勉',
      t: '東京区部における用途地域区分別の土地利用構成比と混合度の変化に関する研究', tr: '도쿄 구부의 용도지역 구분별 토지이용 구성비와 혼합도 변화에 관한 연구', j: '都市計画論文集', vol: '53', no: '2', pp: '116–123' },
    { id: 'wakabayashi-2017-cpij', y: 2017, m: 10, type: 'dom', au: '若林建吾, 嚴先鏞, 鈴木勉',
      t: '東京区部における建物指標と道路指標を考慮した市街地分類に関する研究', tr: '도쿄 구부의 건물 지표와 도로 지표를 고려한 시가지 분류에 관한 연구', j: '都市計画論文集', vol: '52', no: '3', pp: '711–716' },
    { id: 'eom-2017-cpij', y: 2017, m: 10, type: 'dom', au: '嚴先鏞, 鈴木勉',
      t: '空間的土地利用混合度指標を用いた住宅地地価分析による土地利用パターンの評価', tr: '공간적 토지 이용 혼합도 지표를 이용한 주택지 지가 분석을 통한 토지이용 패턴 평가', j: '都市計画論文集', vol: '52', no: '3', pp: '1356–1363' },
    { id: 'eom-2016-cpij', y: 2016, m: 10, type: 'dom', au: '嚴先鏞, 鈴木勉',
      t: '用途間の隣接性，集積性，近接性の観点から見た混合土地利用パターンの定量化', tr: '용도 간 인접성·집적성·근접성 관점에서 본 혼합 토지이용 패턴의 정량화', j: '都市計画論文集', vol: '51', no: '3', pp: '867–874' },
  ];
  // newest year first; inside a year: SCI, international, domestic, each in source order (sort is stable)
  const TORDER = { sci: 0, intl: 1, dom: 2 };
  PUBS.sort((p, q) => (q.y - p.y) || (TORDER[p.type] - TORDER[q.type]) || ((q.m || 0) - (p.m || 0)));
  const TYPES = { sci: '국제 학술지 (SCIE·SSCI)', intl: '국제 학술지 (기타)', dom: '국내·일본 학술지' };
  for (const p of PUBS) {
    p.date = p.m ? `${p.y}-${String(p.m).padStart(2, '0')}` : String(p.y);
    p.a = p.a || ['엄선용'];
    p.src = p.journal = p.j;
    const where = [p.vol && `${p.vol}${p.no ? `(${p.no})` : ''}`, p.art, p.pp].filter(Boolean).join(', ');
    p.cite = `${p.au} (${p.y}). ${p.t}. <i>${p.j}</i>${where ? `, ${where}` : ''}.`;
  }
  const PAPERS = PUBS;
  const TALKS = [
    { t: 'Intercity accessibility anisotropy: A directional framework for diagnosing uneven accessibility', a: ['강민지'], v: HKSTS26 },
    { t: '학령인구 감소에 따른 초등학교 재배치 시나리오와 통학 접근성 변화 분석', a: ['홍성경', '엄선용'], v: KPA_F26, w: '우수논문상' },
    { t: '서울시 역세권의 도로 링크 단위 보도 공급 및 보도망 도달성 분석', a: ['오은총', '엄선용'], v: KPA_F26 },
    { t: '서울시 용도지역 세분체계와 실현 토지이용특성의 대응관계 분석', a: ['육준수', '엄선용'], v: KPA_F26 },
    { t: '통신 이동데이터를 활용한 도시철도 역세권 도보권의 범위와 방향 분석-부산 도시철도역을 대상으로', a: ['지혜원', '이유리', '최준영', '엄선용'], v: KPA_F26 },
    { t: '세계 주요 도시의 15분 보행 접근성 비교: 시설 도달 가능성과 다중활동 잠재력', a: ['김승훈', '강민지', '엄선용'], v: KPA_F26 },
    { t: '서울시 상권의 공간적 범위와 성격 분석: 지오태깅 소셜미디어 데이터와 BERTopic을 활용하여', a: ['윤종혁', '엄선용'], v: KPA_F26 },
    { t: '전국 OD 기반 실제 이동생활권과 대중교통 생활권의 공간적 불일치 분석', a: ['박사랑', '엄선용'], v: KPA_F26, w: '우수논문상' },
    { t: '서울·도쿄 대도시권의 통근시간 구성: 직주구조와 철도연결성의 비교', a: ['윤윤채', '오명준', '권수현', '엄선용', '성현곤'], v: KPA_F26 },
    { t: '부산시 역세권 보행 공간의 다차원적 구조 특성과 유형별 진단', a: ['오은총', '지혜원', '이유리', '최준영', '엄선용'], v: UDI_F26, w: '우수논문상' },
    { t: '통신 이동데이터를 활용한 도시철도 역세권 보행 도달거리 분석: 부산 도시철도역을 대상으로', a: ['지혜원', '이유리', '최준영', '엄선용'], v: KST_F26, w: '우수논문상' },
    { t: '서울시 역세권 보행공급 구조 진단: 도로 연장과 면적을 중심으로', a: ['오은총', '엄선용'], v: KST_F26, w: '우수논문상' },
    { t: '도달 가능성을 넘어: 다중활동 잠재력 지수 기반 보행 접근성 결핍 진단 — 국내 광역자치단체를 중심으로', a: ['김승훈', '강민지', '엄선용'], v: KPA_S26, w: '우수논문상' },
    { t: '시간 의존 대중교통 네트워크와 시설 가용 시간을 결합한 시공간 접근성 평가', a: ['강민지', '신준규', '엄선용'], v: KPA_S26, w: '우수논문상' },
    { t: '기초생활인프라의 공급 및 배치 메커니즘 분석: 스케일링 법칙과 네트워크 접근성을 중심으로', a: ['이채원', '엄선용', '이명훈', '조미정'], v: KPA_S26, w: '우수논문상' },
    { t: 'Scenario analysis of elementary school reorganization based on declining school-age population', a: ['홍성경', '엄선용'], v: APSA26 },
    { t: 'Measuring multi-activity potential accessibility with GPS data: An analysis of Tokyo’s pedestrian behavior', a: ['김승훈', '엄선용'], v: APSA26 },
    { t: 'Supply and spatial distribution mechanisms of basic living infrastructure', a: ['이채원', '김민재', '엄선용'], v: APSA26 },
    { t: 'Explaining urban destination flows with context-conditioned distance decay and walkable-bundle attractiveness', a: ['강민지', '최준영', '정진오', '엄선용'], v: APSA26, w: '수상' },
    { t: '성장과 축소를 넘어서: 거주면적·인구·밀도 기반 도시공간구조의 전이패턴 분석', a: ['신준규', '김민재', '장하늘', '엄선용', '이명훈'], v: URS_S26, w: '장려상' },
    { t: '물리적 환경은 어떻게 상권의 경제활력으로 이어지는가?: 상업구조의 매개효과와 주중·주말 차이를 중심으로', a: ['김민재', '신준규', '엄선용', '이명훈'], v: KPA_S26 },
    { t: '상권 유형에 따른 경제적 활력 형성 경로의 구조적 차이 분석: 서울특별시 상권을 중심으로', a: ['김민재', '신준규', '엄선용', '이명훈'], v: UDI_S26 },
    { t: '비수도권 국제공항의 대중교통 접근성 구조 분석', a: ['오은총', '홍성경', '엄선용'], v: KPA_S26 },
    { t: '지역의 산업구조와 도시특성이 창업기업의 공간분포에 미치는 영향', a: ['육준수', '안성원', '엄선용', '이명훈'], v: KPA_S26 },
    { t: '네트워크 기반 평균 이동시간을 활용한 전국 시군구 컴팩트성 평가', a: ['신준규', '김민재', '강민지', '엄선용', '이명훈'], v: UDI_S26, w: '최우수논문상' },
    { t: '병원 접근 경로의 대중교통·보행 노출을 반영한 폭염 리스크 평가와 냉방 거점 배치의 형평성 분석', a: ['강민지', '정진오', '이성재', '박사랑', '첸치', '엄선용'], v: UDI_S26 },
    { t: '시설 커버율과 다중활동 기반 도시 보행 접근성 진단 프레임워크', a: ['김승훈', '강민지', '홍성경', '엄선용'], v: KST_S26, w: '우수논문상' },
    { t: '격자 단위 시간대별 대중교통 다양한 시설 접근성 결핍 진단: 시설 입지·분산·서비스 성능 기제 분석', a: ['강민지', '이채원', '엄선용'], v: KST_S26, w: '우수논문상' },
    { t: '서울시 공공자전거 따릉이의 통행목적별 대여량에 미치는 요인 실증 분석', a: ['양희제', '김승훈', '박진아', '엄선용'], v: UDI_F25, w: '우수논문상' },
    { t: '도시의 성장·축소 패턴 유형화: 인구·거주면적·밀도 기반 시계열 진단', a: ['신준규', '엄선용', '이명훈'], v: KPA_F25 },
    { t: '도시의 물리적 특성이 도시 다양성에 미치는 영향', a: ['김민재', '엄선용', '이명훈'], v: KPA_F25 },
    { t: '대중교통 기반 생활권 형성을 위한 기초생활인프라 접근성 연구', a: ['강민지', '엄선용'], v: KPA_F25, w: '우수논문상' },
    { t: '스케일링 분석을 활용한 기초생활인프라 공급 적정성 분석', a: ['이채원', '엄선용', '이명훈'], v: KPA_F25, w: '우수논문상' },
    { t: '대중교통을 이용한 다양한 시설 이용 접근성 평가', a: ['강민지', '엄선용'], v: KST_F25, w: '우수논문상' },
    { t: '지역 간 이동 대중교통 접근성 평가', a: ['강민지', '엄선용'], v: URE_S25, w: '우수논문상' },
    { t: '도시공간의 양적·분포적 특성과 건물에너지소비량 간의 관계에 대한 연구', a: ['김승훈', '이채원', '이명훈', '엄선용'], v: URE_S25 },
  ].sort((x, y) => y.v[1].localeCompare(x.v[1]));

  // events: each one becomes a News report page. Conference talks are matched by event name.
  const EVENTS = [
    { id: 'hksts-2026', tags: ['학회'], name: '2026 제30회 홍콩교통학회 국제학술대회 (HKSTS 2026)',
      title: 'The 30th HKSTS International Conference, December 14–15, 2026', from: '2026-12-14', to: '2026-12-15', place: '홍콩',
      theme: '다중수단 교통의 새로운 시대', presenters: ['강민지'], people: ['강민지'] },
    { id: 'kpa-2026-fall', tags: ['학회'], name: '2026 대한국토·도시계획학회 추계학술대회',
      title: '2026 Fall Joint Conference of KPA, October 30–31, 2026', from: '2026-10-30', to: '2026-10-31', place: '부산대학교 부산캠퍼스',
      people: ['엄선용', '김승훈', '홍성경', '지혜원', '박사랑', '육준수', '윤종혁'] },
    { id: 'udi-2026-fall', tags: ['학회'], name: '2026 한국도시설계학회 추계학술대회', from: '2026-10-16', to: '2026-10-17', place: '수원컨벤션센터 컨벤션홀 3', theme: '혁신생태계와 도시', presenters: ['오은총', '지혜원'] },
    { id: 'kst-2026-fall', tags: ['학회'], name: '2026 대한교통학회 추계학술대회', from: '2026-09-17', to: '2026-09-19', place: '강릉컨벤션센터', theme: 'AX와 Physical AI 시대의 교통모빌리티', presenters: ['지혜원', '오은총'] },
    { id: 'apsa-2026', tags: ['학회'], name: 'International Conference Asian-Pacific Planning Societies 2026',
      from: '2026-08-19', to: '2026-08-22', place: 'Universitas Tarumanagara (인도네시아 자카르타)',
      theme: '차세대 도시: 전 세계적으로 연결된 지속 가능한 도시의 미래 (Next-Gen Cities: Planning Globally Connected and Sustainable Urban Futures)',
      presenters: ['김승훈', '홍성경', '강민지', '이채원', '엄선용'],
    },
    { id: 'urs-2026-spring', tags: ['학회'], name: '2026 한국도시재생학회 춘계학술대회', from: '2026-05-08', place: '고려대학교 SK미래관' },
    { id: 'kpa-2026-spring', tags: ['학회'], name: '2026 대한국토도시계획학회 춘계학술대회', from: '2026-04-24', place: '과학기술컨벤션센터' },
    { id: 'udi-2026-spring', tags: ['학회'], name: '2026 한국도시설계학회 춘계학술대회', from: '2026-04-18', place: '광운대학교' },
    { id: 'kst-2026-spring', tags: ['학회'], name: '2026 대한교통학회 춘계학술대회', from: '2026-03-12', to: '2026-03-14', place: '광주 김대중컨벤션센터', photos: 4 },
    { id: 'mda-2026', tags: ['기타'], kind: '워크숍', from: '2026-02-04', to: '2026-02-08', place: '일본 도쿄 및 쓰쿠바대학', photos: 9,
      name: '2026 The 1st MDA Workshop: Exchange Workshop with Hanyang Univ. & Tsukuba Univ.',
      title: '한양대–쓰쿠바대 교류 워크숍(제1회 MDA Workshop) 참가',
      people: ['엄선용', '안성원', '김승훈', '강민지', '김민재', '신준규', '김진용'] },
    { id: 'auri-2025', tags: ['기타'], kind: '외부 활동', from: '2025-11-26', place: 'KT&G 상상플래닛 1층 커넥트', photos: 2,
      name: '2025 AURI 주거정책 포럼 — 살기 위한 공간에서 살고 싶은 공간으로: 청년 주거의 현재와 미래',
      title: '2025 AURI 주거정책 포럼 참석' },
    { id: 'udi-2025-fall',   tags: ['학회'], name: '2025 한국도시설계학회 추계학술대회', from: '2025-11-08', place: '전주대학교' },
    { id: 'kpa-2025-fall',   tags: ['학회'], name: '2025 대한국토도시계획학회 추계학술대회', from: '2025-10-31', to: '2025-11-01', place: '국립한국교통대학교 충주캠퍼스', photos: 3 },
    { id: 'kst-2025-fall',   tags: ['학회'], name: '2025 대한교통학회 추계학술대회', from: '2025-09-25', to: '2025-09-27', place: '제주신화월드 랜딩컨벤션센터', photos: 3 },
    { id: 'ure-2025-spring', tags: ['학회'], name: '2025 한국도시부동산학회 춘계학술대회', from: '2025-05-24', place: '서울대학교' },
  ];
  const PHOTO_ALBUMS = {
    "kpa-2026-fall": { photos: [
      ["kpa-2026-fall-group.jpg","2026 국토학회 추계학술대회 단체사진"],
    ] },
    "apsa-2026": { name: "ICAPPS 2026", photos: [
      ["icapps-2026-photobooth.jpg","ICAPPS 단체 인생네컷"],
      ["icapps-2026-group.jpg","ICAPPS 학술대회 단체사진"],
      ["icapps-2026-dinner-group.jpg","ICAPPS 참가자 식사 단체사진"],
      ["icapps-2026-dinner-group-2.jpg","ICAPPS 참가자 식사 단체사진 2"],
      ["icapps-2026-dinner-group-3.jpg","ICAPPS 참가자 식사 단체사진 3"],
      ["icapps-2026-young-planners.jpg","ICAPPS 영플래너 행사 사진"],
      ["icapps-2026-talk-hong.jpg","ICAPPS 홍성경 학생 발표 사진"],
      ["icapps-2026-talk-kang.jpg","ICAPPS 강민지 학생 발표 사진"],
    ] },
    "kpa-2026-spring": { photos: [
      ["kpa-2026-spring-group.jpg","2026 국토학회 춘계학술대회 단체사진"],
    ] },
    "udi-2026-spring": { photos: [
      ["udi-2026-spring.jpg","2026 도시설계학회 춘계학술대회 단체사진"],
      ["udi-2026-commemorative.jpg","2026 도시설계학회 춘계학술대회 기념사진"],
    ] },
    "kst-2026-spring": { photos: [
      ["kst-2026-spring-group.jpg","2026 교통학회 춘계학술대회 현장 사진"],
      ["kst-2026-spring-talk-kim.jpg","2026 교통학회 춘계학술대회 발표 사진"],
      ["kst-2026-spring-talk-lee.jpg","2026 교통학회 춘계학술대회 발표 사진"],
    ] },
    "mda-2026": { name: "2026 The 1st MDA Workshop: Exchange Workshop With Hanyang Univ & Tsukuba Univ", photos: [
      ["mda-2026.jpg","한양대–쓰쿠바대 워크숍 단체사진"],
      ["mda-2026-group-2.jpg","한양대–쓰쿠바대 워크숍 단체사진 2"],
    ] },
    "auri-2025": { name: "2025 AURI 주거정책 포럼", photos: [
      ["auri-2025.jpg","2025 AURI 주거정책 포럼 현장 사진"],
    ] },
    "kpa-2025-fall": { photos: [
      ["kpa-2025-fall-group.jpg","2025 국토학회 추계학술대회 단체사진"],
    ] },
    "kst-2025-fall": { photos: [
      ["kst-2025-fall-group.jpg","2025 교통학회 추계학술대회 단체사진"],
      ["kst-2025-fall-talk.jpg","2025 교통학회 추계학술대회 발표 사진"],
    ] },
    "kst-2026-fall": { photos: [
      ["kst-2026-fall-group.jpg","2026 대한교통학회 추계학술대회 단체사진"],
    ] },
  };
  for (const e of EVENTS) {
    const album = PHOTO_ALBUMS[e.id];
    if (album) { e.gallery = album.photos; e.albumName = album.name; }
    e.talks = TALKS.filter(t => t.v[0] === e.name);
    e.awards = e.talks.filter(t => t.w);
    if (e.awards.length) e.tags = [...e.tags, '수상'];
    if (!e.title) {
      const by = {}; e.awards.forEach(t => { by[t.w] = (by[t.w] || 0) + 1; });
      const sum = Object.entries(by).map(([w, n]) => n > 1 ? `${w} ${n}편` : w).join(', ');
      e.title = sum ? `${e.name} ${sum} 수상` : `${e.name} 연구 ${e.talks.length}편 발표`;
    }
  }
  const eventOf = talk => EVENTS.find(e => e.name === talk.v[0]);

  // awards: one record per awarded talk, shared by Awards, News, student pages and event reports
  const AWARDS = [];
  for (const e of EVENTS) e.awards.forEach((t, k) => {
    const a = { id: `${e.id}-${k + 1}`, w: t.w, talk: t, event: e, date: t.v[1].replace(/\./g, '-') };
    t.award = a; AWARDS.push(a);
  });
  AWARDS.sort((x, y) => y.date.localeCompare(x.date));
  const awardOf = prefix => AWARDS.find(a => a.talk.t.startsWith(prefix));

  // dates: '2026. 3. 12.–14.' style
  const d = s => s.split('-').map(Number);
  const fmtDate = (from, to) => {
    if (!from.includes('-')) return from;
    const [y, m, dd] = d(from); if (!dd) return `${y}. ${m}.`;
    let out = `${y}. ${m}. ${dd}.`;
    if (to) { const [y2, m2, d2] = d(to); out += y2 !== y ? `–${y2}. ${m2}. ${d2}.` : m2 !== m ? `–${m2}. ${d2}.` : `–${d2}.`; }
    return out;
  };

  // people links: students -> their page, faculty -> faculty pages, others plain
  const FAC = { '엄선용': 'faculty-eom.html', '이명훈': 'faculty-lee.html', '조미정': 'about.html#faculty' };
  const personLink = (n, me) => {
    const s = MEMBERS.find(x => x.ko === n), href = s ? `student.html?id=${s.id}` : FAC[n];
    const txt = n === me ? `<b>${n}</b>` : n;
    return href ? `<a href="${href}">${txt}</a>` : txt;
  };

  // ---------- news posts: written articles; each links to the shared record pages ----------
  const L = (href, txt) => `<a href="${href}">${txt}</a>`;
  const A = (prefix, txt) => L(`award.html?id=${awardOf(prefix).id}`, txt);       // award page
  const E = (id, txt = '행사 기록') => L(`news-item.html?id=${id}`, txt);          // event report
  const P = (id, txt) => L(`publication.html?id=${id}`, txt);                      // paper page
  const S = n => personLink(n);                                                     // student / faculty page
  const NEWS = [
    { id: 'n-2026-hksts', event: 'hksts-2026', date: '2026-12-15', tags: ['학회'], href: 'news-item.html?id=hksts-2026',
      title: 'The 30th HKSTS International Conference, December 14–15, 2026',
      summary: '강민지 학생이 HKSTS 2026에서 도시 간 접근성의 방향별 차이를 진단하는 방법을 발표했습니다.',
      html: `한양대학교 도시대학원 석사과정 ${S('강민지')} 학생(토지이용연구실, ${S('엄선용')} 교수 지도)이 2026년 12월 14일부터 15일까지 홍콩에서 열린 제30회 홍콩교통학회 국제학술대회(HKSTS 2026)에서 「Intercity accessibility anisotropy: A directional framework for diagnosing uneven accessibility」를 발표했습니다.`,
      paragraphs: ['이번 대회는 홍콩교통학회 설립 30주년을 맞아 홍콩이공대학교와 공동으로 개최됐습니다.', '발표에서는 도시 간 접근성을 방향별로 비교해 접근성의 불균등을 진단하는 방법을 소개했습니다.'],
      sources: [{ label: 'HKSTS 2026 공식 행사 안내', href: 'https://www.hksts.org/en/conference/1/' }] },
    { id: 'n-2026-kpa-fall', event: 'kpa-2026-fall', date: '2026-10-31', tags: ['학회', '수상'], href: 'news-item.html?id=kpa-2026-fall',
      title: '2026 Fall Joint Conference of KPA, October 30–31, 2026',
      summary: '엄선용 교수가 공동저자로 참여한 연구 8편이 대한국토·도시계획학회 추계학술대회에서 발표됐으며, 홍성경·박사랑 학생이 우수논문상을 수상했습니다.',
      html: '2026년 10월 30일(금)부터 31일(토)까지 부산대학교 부산캠퍼스에서 열린 대한국토·도시계획학회 추계학술대회에 참석했습니다. 이번 대회는 ‘글로벌 연결시대의 국토도시계획: 전환기 국토공간전략과 해양·관문도시의 재도약’을 주제로 열렸으며, 54개 세션에서 230여 편의 논문이 발표됐습니다.',
      participation: '토지이용연구실에서는 엄선용 교수와 김승훈, 홍성경, 지혜원, 박사랑, 육준수, 윤종혁 학생이 참석했습니다. 엄선용 교수가 공동저자로 참여한 연구 8편이 발표됐으며, 홍성경 학생과 박사랑 학생이 우수논문상을 수상했습니다.',
      source: 'https://www.kpa1959.or.kr/index.html?act=view&bbsno=25008&boardno=521&menuno=37&siteno=17&ztag=rO0ABXQALzxjYWxsIHR5cGU9ImJvYXJkIiBubz0iNTIxIiBza2luPSJmcmVlIj48L2NhbGw%2B' },
    { id: 'n-2026-jtg', date: '2026-12', tags: ['논문'], href: 'publication.html?id=kang-eom-2026-jtg',
      html: `${S('강민지')} 학생이 제1저자로 참여한 ${P('kang-eom-2026-jtg', '대중교통 다활동 접근성 취약 진단 연구')}가 <i>Journal of Transport Geography</i>에 게재되었습니다. 대중교통 접근성이 부족한 원인을 목적지(기회) 쪽과 대중교통 서비스 쪽으로 나누어 진단하는 방법을 제시했습니다.` },
    { id: 'n-2026-10-17', date: '2026-10-17', tags: ['학회', '수상'], href: `award.html?id=${awardOf('부산시 역세권').id}`,
      html: `${S('오은총')}·${S('지혜원')} 학생이 참여한 ${A('부산시 역세권', '부산시 역세권 보행 공간 연구')}가 2026 한국도시설계학회 추계학술대회에서 우수논문상을 받았습니다. 역세권 보행 공간의 구조적 특성을 여러 차원에서 살피고 유형별로 진단한 연구입니다 (${E('udi-2026-fall')}).` },
    { id: 'n-2026-09-18', date: '2026-09-18', tags: ['학회', '수상'], href: `award.html?id=${awardOf('통신 이동데이터').id}`,
      html: `${S('지혜원')} 학생이 제1저자로 참여한 ${A('통신 이동데이터', '도시철도 역세권 보행 도달거리 연구')}가 대한교통학회 제95회 추계학술대회에서 우수논문상을 받았습니다. 통신 이동데이터로 부산 도시철도역 주변에서 사람들이 실제로 걷는 거리를 분석했습니다 (${E('kst-2026-fall')}).` },
    { id: 'n-2026-08-19', date: '2026-08-19', tags: ['학회'], href: 'news-item.html?id=apsa-2026',
      html: `인도네시아 자카르타에서 열린 International Conference Asian-Pacific Planning Societies 2026에서 연구 4편을 발표했습니다. ${S('홍성경')}·${S('김승훈')}·${S('이채원')}·${S('강민지')} 학생이 각 연구의 제1저자로 발표했습니다 (${E('apsa-2026')}).` },
    { id: 'n-2026-05-08', date: '2026-05-08', tags: ['학회', '수상'], href: `award.html?id=${awardOf('성장과 축소를 넘어서').id}`,
      html: `${S('신준규')} 학생이 제1저자로 참여한 ${A('성장과 축소를 넘어서', '거주면적·인구·밀도 기반 도시공간구조 전이패턴 분석')}이 2026 한국도시재생학회 춘계학술대회에서 장려상을 받았습니다. ${S('김민재')}·${S('장하늘')} 학생이 공동저자로 참여했습니다 (${E('urs-2026-spring')}).` },
    { id: 'n-2026-04-24', date: '2026-04-24', tags: ['학회', '수상'], href: 'news-item.html?id=kpa-2026-spring',
      html: `2026 대한국토도시계획학회 춘계학술대회에서 연구 6편을 발표했고, 그중 3편이 우수논문상을 받았습니다. 수상작은 ${S('김승훈')} 학생의 ${A('도달 가능성을 넘어', '다중활동 잠재력 지수 기반 보행 접근성 결핍 진단')}, ${S('강민지')} 학생의 ${A('시간 의존', '시간 의존 대중교통 네트워크 기반 시공간 접근성 평가')}, ${S('이채원')} 학생의 ${A('기초생활인프라의 공급 및 배치', '기초생활인프라 공급·배치 메커니즘 분석')}입니다 (${E('kpa-2026-spring')}).` },
    { id: 'n-2026-04-18', date: '2026-04-18', tags: ['학회', '수상'], href: 'news-item.html?id=udi-2026-spring',
      html: `2026 한국도시설계학회 춘계학술대회에서 연구 3편을 발표했습니다. ${S('신준규')} 학생이 제1저자, ${S('김민재')}·${S('강민지')} 학생이 공동저자로 참여한 ${A('네트워크 기반 평균 이동시간', '전국 시군구 컴팩트성 평가')} 연구가 최우수논문상을 받았고, 상권 유형별 경제적 활력 형성 경로를 분석한 ${S('김민재')} 학생의 연구와 폭염 시 병원 접근 경로의 위험과 냉방 거점 배치의 형평성을 다룬 연구도 발표했습니다 (${E('udi-2026-spring')}).` },
    { id: 'n-2026-03-13', date: '2026-03-13', tags: ['학회', '수상'], href: 'news-item.html?id=kst-2026-spring',
      html: `2026 대한교통학회 춘계학술대회에서 발표한 연구 2편이 모두 우수논문상을 받았습니다. ${S('김승훈')} 학생의 ${A('시설 커버율', '시설 커버율과 다중활동 기반 보행 접근성 진단 프레임워크')}와 ${S('강민지')} 학생의 ${A('격자 단위', '격자 단위 시간대별 대중교통 시설 접근성 결핍 진단')}입니다 (${E('kst-2026-spring')}).` },
    { id: 'n-2026-02-04', date: '2026-02-04', tags: ['기타'], href: 'news-item.html?id=mda-2026',
      html: `엄선용 교수와 학생들이 일본 도쿄와 쓰쿠바대학에서 열린 제1회 MDA Workshop에 참가했습니다. 한양대학교와 쓰쿠바대학의 교류 워크숍으로, 참가자들이 각자의 연구를 발표하고 의견을 나눴습니다 (${E('mda-2026')}).` },
    { id: 'n-2026-ag', date: '2026-06', tags: ['논문'], href: 'publication.html?id=kang-eom-2026-ag',
      html: `${S('강민지')} 학생이 제1저자로 참여한 ${P('kang-eom-2026-ag', '대중교통 다활동 접근성 연구')}가 <i>Applied Geography</i>에 게재되었습니다. 대중교통으로 하루 동안 생활 필수 서비스에 얼마나 다양하게 닿을 수 있는지를 측정하고, 그 지역 간 격차를 분석했습니다.` },
    { id: 'n-2025-11-26', date: '2025-11-26', tags: ['기타'], href: 'news-item.html?id=auri-2025',
      html: `연구실 구성원이 2025 AURI 주거정책 포럼 「살기 위한 공간에서 살고 싶은 공간으로: 청년 주거의 현재와 미래」에 참석했습니다 (${E('auri-2025')}).` },
    { id: 'n-2025-11-08', date: '2025-11-08', tags: ['학회', '수상'], href: `award.html?id=${awardOf('서울시 공공자전거').id}`,
      html: `${S('김승훈')} 학생이 공동저자로 참여한 ${A('서울시 공공자전거', '서울시 공공자전거 따릉이 통행목적별 대여량 연구')}가 2025 한국도시설계학회 추계학술대회에서 우수논문상을 받았습니다 (${E('udi-2025-fall')}).` },
    { id: 'n-2025-11-01', date: '2025-11-01', tags: ['학회', '수상'], href: 'news-item.html?id=kpa-2025-fall',
      html: `2025 대한국토도시계획학회 추계학술대회에서 연구 4편을 발표했고, 그중 2편이 우수논문상을 받았습니다. ${S('강민지')} 학생의 ${A('대중교통 기반 생활권', '대중교통 기반 생활권의 기초생활인프라 접근성 연구')}와 ${S('이채원')} 학생의 ${A('스케일링 분석을', '스케일링 분석을 활용한 기초생활인프라 공급 적정성 분석')}입니다 (${E('kpa-2025-fall')}).` },
    { id: 'n-2025-09-26', date: '2025-09-26', tags: ['학회', '수상'], href: `award.html?id=${awardOf('대중교통을 이용한').id}`,
      html: `${S('강민지')} 학생이 2025 대한교통학회 추계학술대회에서 ${A('대중교통을 이용한', '대중교통을 이용한 시설 이용 접근성 평가')} 연구로 우수논문상을 받았습니다 (${E('kst-2025-fall')}).` },
    { id: 'n-2025-05-24', date: '2025-05-24', tags: ['학회', '수상'], href: 'news-item.html?id=ure-2025-spring',
      html: `2025 한국도시부동산학회 춘계학술대회에서 연구 2편을 발표했고, ${S('강민지')} 학생의 ${A('지역 간 이동', '지역 간 이동 대중교통 접근성 평가')} 연구가 우수논문상을 받았습니다 (${E('ure-2025-spring')}).` },
  ];
  NEWS.sort((x, y) => y.date.localeCompare(x.date));
  const text = html => html.replace(/<[^>]+>/g, '');
  const firstSentence = html => { const t = text(html); const i = t.indexOf('다. '); return i < 0 ? t : t.slice(0, i + 2); };
  const newsTitle = n => n.title
    || (n.href.startsWith('news-item.html?id=') && EVENTS.find(e => n.href === 'news-item.html?id=' + e.id)?.title)
    || (n.href.startsWith('award.html?id=') && AWARDS.find(a => n.href === 'award.html?id=' + a.id)?.talk.t)
    || (n.href.startsWith('publication.html?id=') && PUBS.find(p => n.href === 'publication.html?id=' + p.id)?.t)
    || firstSentence(n.html);
  const newsFor = ({ event, pub, award }) => NEWS.filter(n =>
    (event && (n.event === event || n.html.includes(`news-item.html?id=${event}"`))) || (pub && n.html.includes(`publication.html?id=${pub}"`)) || (award && n.html.includes(`award.html?id=${award}"`)));

  const recordsOf = m => ({
    papers: PAPERS.filter(p => p.a.includes(m.ko)),
    talks: TALKS.filter(p => p.a.includes(m.ko)),
  });
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // photo slot (square): m.photo = real photo, trimmed to fill (m.pos optional, e.g. '50% 30%' to keep the face in frame);
  // m.illu = caricature, shown whole on a soft tint; neither = placeholder
  const photo = m => m.photo ? `<div class="ph"><img src="${esc(m.photo)}" alt="${esc(m.ko)}"${m.pos ? ` style="object-position:${esc(m.pos)}"` : ''}></div>`
    : m.illu ? `<div class="ph illu"><img src="${esc(m.illu)}" alt="${esc(m.ko)} 캐리커처"></div>`
    : `<div class="ph" role="img" aria-label="${esc(m.ko)} 사진 자리"><span>사진 · 캐리커처</span></div>`;
  // ---------- research areas (Research page; same four layers and order as the home scene) ----------
  // body: written from the listed recent papers only. pubs: ids in PUBS (representative recent work). fig: chosen later by the PI.
  const RESEARCH = [
    { id: 'land-use', n: '01', ko: '토지이용·도시공간구조', en: 'Land Use & Urban Spatial Structure',
      body: '토지이용의 밀도와 용도 배치, 생활권의 경계, 인구구조의 변화를 통해 도시공간구조가 어떻게 만들어지고 바뀌는지 분석합니다. 휴대전화 이동 데이터로 실제 생활권을 찾아 계획상의 생활권과 비교하고, 시·군·구의 연령별 인구구조가 어떤 유형으로 옮겨 가는지 추적합니다. 대중교통 중심 신도시처럼 이미 실행된 계획의 결과를 평가하는 연구도 함께 합니다.',
      pubs: ['park-eom-lee-2026-jtg', 'ahn-2026-kpa', 'sung-eom-2024-hi'] },
    { id: 'mobility', n: '02', ko: '접근성·인간 이동성', en: 'Accessibility & Human Mobility',
      body: '사람들이 일상에 필요한 시설에 언제, 어디에서, 어떤 수단으로 닿을 수 있는지 측정합니다. 대중교통으로 여러 생활시설을 함께 이용할 수 있는 정도를 다중활동 접근성 지표로 만들어 지역 간 격차와 대중교통 취약 지역을 진단하고, 건조환경이 지속가능한 교통수단 선택에 미치는 영향을 분석합니다.',
      pubs: ['kang-eom-2026-jtg', 'kang-eom-2026-ag', 'jeong-eom-2026-its'] },
    { id: 'optimization-ai', n: '03', ko: '도시계획 최적화·AI', en: 'Urban Planning Optimization & AI',
      body: '시설 입지와 거점 배치 같은 계획 문제를 수리 최적화 모델로 풀고, 영상 데이터에 딥러닝을 적용해 도시 기반시설의 상태를 판독합니다. 감염병 확산에 대응한 격리시설 배분, 인구 변화를 고려한 도시 거점 배치, 준지도학습 기반 도로 상태 평가가 대표적입니다.',
      pubs: ['tsujimoto-2026-ojits', 'eom-2023-jkpa', 'eom-2023-cpij'] },
    { id: 'risk', n: '04', ko: '도시 리스크', en: 'Urban Risk',
      body: '홍수 같은 자연재해, 폭염 같은 기후 위험, 감염병 확산처럼 도시를 흔드는 위험이 사람들의 활동과 도시 기능에 어떤 영향을 주는지 진단하고 대응 방안을 찾습니다. 재해 뒤 도로 피해의 자동 판독, 지자체 경계를 넘는 광역 피난과 지자체 간 협력, 감염병 확산 전후 도시 방문 행태의 변화를 분석하고, 폭염 노출을 반영해 냉방 거점 배치의 형평성을 평가합니다.',
      pubs: ['tsujimoto-2026-mlwa', 'yuan-2024-hi', 'eom-2022-ijdrr'] },
  ];
  for (const r of RESEARCH) for (const id of r.pubs) if (!PUBS.some(p => p.id === id)) console.error('RESEARCH: unknown pub', id);

  return { SHEET_CSV, TIME, RESEARCH, MEMBERS, DEG, PAPERS, PUBS, TYPES, TALKS, EVENTS, AWARDS, NEWS, eventOf, awardOf, newsFor, newsTitle, firstSentence, fmtDate, personLink, recordsOf, esc, photo };
})();
