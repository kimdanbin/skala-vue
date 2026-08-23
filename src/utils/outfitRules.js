/**
 * 체감온도 기반 옷차림 판정 규칙
 * - 앱 전체(홈 / 상세 / 가이드)가 이 파일 하나를 공유한다.
 * - 순수 함수만 두고 Vue에 의존하지 않는다.
 */

// 체감온도 8단계. 낮은 온도부터 정렬해 두고 위에서부터 찾는다.
export const OUTFIT_LEVELS = [
  {
    level: 1,
    min: -Infinity,
    max: 4,
    range: '4° 이하',
    title: '한겨울',
    summary: '패딩에 목도리까지',
    items: ['패딩', '두꺼운 코트', '목도리', '기모 바지', '장갑'],
    tone: 'lv1',
  },
  {
    level: 2,
    min: 5,
    max: 8,
    range: '5 – 8°',
    title: '많이 추움',
    summary: '코트에 니트 한 겹',
    items: ['코트', '가죽 자켓', '히트텍', '니트', '레깅스'],
    tone: 'lv2',
  },
  {
    level: 3,
    min: 9,
    max: 11,
    range: '9 – 11°',
    title: '쌀쌀함',
    summary: '점퍼나 야상이 필요해요',
    items: ['트렌치코트', '야상', '점퍼', '기모 후드', '청바지'],
    tone: 'lv3',
  },
  {
    level: 4,
    min: 12,
    max: 16,
    range: '12 – 16°',
    title: '선선함',
    summary: '자켓 한 장 걸치기 좋은',
    items: ['자켓', '가디건', '맨투맨', '스타킹', '청바지'],
    tone: 'lv4',
  },
  {
    level: 5,
    min: 17,
    max: 19,
    range: '17 – 19°',
    title: '산뜻함',
    summary: '얇은 겉옷이면 충분',
    items: ['얇은 가디건', '니트', '맨투맨', '후드', '면바지'],
    tone: 'lv5',
  },
  {
    level: 6,
    min: 20,
    max: 22,
    range: '20 – 22°',
    title: '딱 좋음',
    summary: '긴팔 한 장이면 딱',
    items: ['긴팔 티셔츠', '블라우스', '얇은 셔츠', '슬랙스', '청바지'],
    tone: 'lv6',
  },
  {
    level: 7,
    min: 23,
    max: 27,
    range: '23 – 27°',
    title: '더움',
    summary: '반팔이 편한 날씨',
    items: ['반팔', '얇은 셔츠', '반바지', '면바지', '원피스'],
    tone: 'lv7',
  },
  {
    level: 8,
    min: 28,
    max: Infinity,
    range: '28° 이상',
    title: '한여름',
    summary: '최대한 얇고 시원하게',
    items: ['민소매', '반팔', '반바지', '린넨 셔츠', '샌들'],
    tone: 'lv8',
  },
]

/** 체감온도(섭씨)로 해당 단계 객체를 찾는다. */
export const getOutfitLevel = (feelsLike) => {
  const temp = Math.round(feelsLike)
  return (
    OUTFIT_LEVELS.find((lv) => temp >= lv.min && temp <= lv.max) ??
    OUTFIT_LEVELS[OUTFIT_LEVELS.length - 1]
  )
}

/**
 * 날씨 상태에 따라 '챙길 것'을 계산한다.
 * cityItem : toCityItem()이 만든 객체
 * extra    : { airLevel: 1~5, uv: 자외선 지수 } — 없으면 생략 가능
 */
export const getGearList = (cityItem, extra = {}) => {
  const { airLevel = null, uv = null } = extra
  const gear = []

  if (cityItem.condition === 'rain') gear.push({ icon: '☂️', label: '우산' })
  if (cityItem.condition === 'snow') gear.push({ icon: '🧤', label: '미끄럼 주의' })

  // 자외선 지수를 받았으면 실측값으로 판단하고, 없으면 날씨·기온으로 추정한다
  if (uv !== null) {
    if (uv >= 3) gear.push({ icon: '🧴', label: '선크림' })
    if (uv >= 6) gear.push({ icon: '🕶️', label: '선글라스' })
    if (uv >= 8) gear.push({ icon: '🧢', label: '모자' })
  } else if (cityItem.condition === 'clear' && cityItem.temp >= 25) {
    gear.push({ icon: '🧴', label: '선크림' })
  }

  if (cityItem.wind >= 8) gear.push({ icon: '🌬️', label: '바람막이' })
  if (cityItem.feelsLike <= 4) gear.push({ icon: '🧣', label: '목도리' })
  if (airLevel !== null && airLevel >= 4) gear.push({ icon: '😷', label: '마스크' })

  return gear
}

/**
 * 기온과 체감온도의 차이를 설명하는 문구.
 * 상세 페이지에서 '왜 더 덥게/춥게 느껴지는가'를 보여주는 데 쓴다.
 */
export const explainFeelsLike = (cityItem) => {
  const gap = cityItem.feelsLike - cityItem.temp
  const reasons = []

  if (gap >= 1) {
    if (cityItem.humidity >= 60) reasons.push(`습도 ${cityItem.humidity}%라 땀이 잘 마르지 않아요`)
    if (cityItem.temp >= 25) reasons.push('햇볕이 강해 체감이 올라갑니다')
  } else if (gap <= -1) {
    if (cityItem.wind >= 3) reasons.push(`바람 ${cityItem.wind}m/s가 체온을 빼앗아요`)
    if (cityItem.humidity <= 40) reasons.push('건조해서 더 춥게 느껴집니다')
  }

  return {
    gap,
    // 기온 대비 체감이 얼마나 다른지
    headline:
      gap >= 1
        ? `기온보다 ${gap}° 덥게 느껴져요`
        : gap <= -1
          ? `기온보다 ${Math.abs(gap)}° 춥게 느껴져요`
          : '기온과 체감이 거의 같아요',
    reasons: reasons.length > 0 ? reasons : ['습도와 바람이 무난한 편입니다'],
  }
}

/** 스펙트럼 바에서 온도를 0~100% 위치로 환산 (기준 구간 0°~35°) */
export const tempToPercent = (temp, min = 0, max = 35) => {
  const clamped = Math.min(Math.max(temp, min), max)
  return ((clamped - min) / (max - min)) * 100
}
