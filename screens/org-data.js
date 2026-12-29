// 조직도 화면의 예시 데이터. 주소 끝의 ?co=a 로 법인을 고른다.
window.ORG_PAGES = {
 "hq": {
  "name": "행성성장지원실",
  "data": {
   "nodes": [
    {
     "id": "ha.kim",
     "parentId": "",
     "name": "김하늘",
     "extra": "실장",
     "email": "ha.kim@example.com",
     "phone": "02-0000-1000",
     "personId": "ha.kim",
     "originId": "ha.kim",
     "originPersonId": "ha.kim",
     "originRowNumber": 2,
     "rowNum": 2,
     "orgPath": "행성성장지원실",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "do.lee",
     "parentId": "ha.kim",
     "name": "이도윤",
     "extra": "팀장",
     "email": "do.lee@example.com",
     "phone": "02-0000-1010",
     "personId": "do.lee",
     "originId": "do.lee",
     "originPersonId": "do.lee",
     "originRowNumber": 3,
     "rowNum": 3,
     "orgPath": "행성성장지원실 행성지원팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "seo.park",
     "parentId": "do.lee",
     "name": "박서준",
     "extra": "책임",
     "email": "seo.park@example.com",
     "phone": "02-0000-1011",
     "personId": "seo.park",
     "originId": "seo.park",
     "originPersonId": "seo.park",
     "originRowNumber": 4,
     "rowNum": 4,
     "orgPath": "행성성장지원실 행성지원팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "yujin",
     "parentId": "do.lee",
     "name": "최유진",
     "extra": "선임",
     "email": "yujin@example.com",
     "phone": "02-0000-1012",
     "personId": "yujin",
     "originId": "yujin",
     "originPersonId": "yujin",
     "originRowNumber": 5,
     "rowNum": 5,
     "orgPath": "행성성장지원실 행성지원팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "jw.kang",
     "parentId": "ha.kim",
     "name": "강지우",
     "extra": "팀장",
     "email": "jw.kang@example.com",
     "phone": "02-0000-1020",
     "personId": "jw.kang",
     "originId": "jw.kang",
     "originPersonId": "jw.kang",
     "originRowNumber": 6,
     "rowNum": 6,
     "orgPath": "행성성장지원실 행성기획팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "hr.yoon",
     "parentId": "jw.kang",
     "name": "윤하람",
     "extra": "선임",
     "email": "hr.yoon@example.com",
     "phone": "02-0000-1021",
     "personId": "hr.yoon",
     "originId": "hr.yoon",
     "originPersonId": "hr.yoon",
     "originRowNumber": 7,
     "rowNum": 7,
     "orgPath": "행성성장지원실 행성기획팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "hn.oh",
     "parentId": "jw.kang",
     "name": "오하늘",
     "extra": "사원",
     "email": "hn.oh@example.com",
     "phone": "02-0000-1022",
     "personId": "hn.oh",
     "originId": "hn.oh",
     "originPersonId": "hn.oh",
     "originRowNumber": 8,
     "rowNum": 8,
     "orgPath": "행성성장지원실 행성기획팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    }
   ],
   "edges": [
    {
     "from": "ha.kim",
     "to": "do.lee"
    },
    {
     "from": "do.lee",
     "to": "seo.park"
    },
    {
     "from": "do.lee",
     "to": "yujin"
    },
    {
     "from": "ha.kim",
     "to": "jw.kang"
    },
    {
     "from": "jw.kang",
     "to": "hr.yoon"
    },
    {
     "from": "jw.kang",
     "to": "hn.oh"
    }
   ],
   "isOptimized": false,
   "revision": "dummy-rev-1",
   "updatedAt": "2026-08-19 07:40"
  }
 },
 "a": {
  "name": "A 법인",
  "data": {
   "nodes": [
    {
     "id": "yr.song",
     "parentId": "",
     "name": "송예린",
     "extra": "대표이사",
     "email": "yr.song@example.com",
     "phone": "02-0000-2000",
     "personId": "yr.song",
     "originId": "yr.song",
     "originPersonId": "yr.song",
     "originRowNumber": 2,
     "rowNum": 2,
     "orgPath": "",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "th.lim",
     "parentId": "yr.song",
     "name": "임태호",
     "extra": "부문장",
     "email": "th.lim@example.com",
     "phone": "02-0000-2010",
     "personId": "th.lim",
     "originId": "th.lim",
     "originPersonId": "th.lim",
     "originRowNumber": 3,
     "rowNum": 3,
     "orgPath": "경영기획부문",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "sa.oh",
     "parentId": "th.lim",
     "name": "오세아",
     "extra": "팀장",
     "email": "sa.oh@example.com",
     "phone": "02-0000-2011",
     "personId": "sa.oh",
     "originId": "sa.oh",
     "originPersonId": "sa.oh",
     "originRowNumber": 4,
     "rowNum": 4,
     "orgPath": "경영기획부문 경영기획팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "jy.bae",
     "parentId": "sa.oh",
     "name": "배준영",
     "extra": "책임",
     "email": "jy.bae@example.com",
     "phone": "02-0000-2012",
     "personId": "jy.bae",
     "originId": "jy.bae",
     "originPersonId": "jy.bae",
     "originRowNumber": 5,
     "rowNum": 5,
     "orgPath": "경영기획부문 경영기획팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "de.shin",
     "parentId": "sa.oh",
     "name": "신다은",
     "extra": "사원",
     "email": "de.shin@example.com",
     "phone": "02-0000-2013",
     "personId": "de.shin",
     "originId": "de.shin",
     "originPersonId": "de.shin",
     "originRowNumber": 6,
     "rowNum": 6,
     "orgPath": "경영기획부문 경영기획팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "jh.han",
     "parentId": "th.lim",
     "name": "한지호",
     "extra": "팀장",
     "email": "jh.han@example.com",
     "phone": "02-0000-2021",
     "personId": "jh.han",
     "originId": "jh.han",
     "originPersonId": "jh.han",
     "originRowNumber": 7,
     "rowNum": 7,
     "orgPath": "경영기획부문 재무팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "sh.moon",
     "parentId": "jh.han",
     "name": "문서현",
     "extra": "선임",
     "email": "sh.moon@example.com",
     "phone": "02-0000-2022",
     "personId": "sh.moon",
     "originId": "sh.moon",
     "originPersonId": "sh.moon",
     "originRowNumber": 8,
     "rowNum": 8,
     "orgPath": "경영기획부문 재무팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "yw.jang",
     "parentId": "jh.han",
     "name": "장예원",
     "extra": "사원",
     "email": "yw.jang@example.com",
     "phone": "02-0000-2023",
     "personId": "yw.jang",
     "originId": "yw.jang",
     "originPersonId": "yw.jang",
     "originRowNumber": 9,
     "rowNum": 9,
     "orgPath": "경영기획부문 재무팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "eb.jo",
     "parentId": "yr.song",
     "name": "조은비",
     "extra": "부문장",
     "email": "eb.jo@example.com",
     "phone": "02-0000-2030",
     "personId": "eb.jo",
     "originId": "eb.jo",
     "originPersonId": "eb.jo",
     "originRowNumber": 10,
     "rowNum": 10,
     "orgPath": "운영부문",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "sw.baek",
     "parentId": "eb.jo",
     "name": "백승우",
     "extra": "팀장",
     "email": "sw.baek@example.com",
     "phone": "02-0000-2031",
     "personId": "sw.baek",
     "originId": "sw.baek",
     "originPersonId": "sw.baek",
     "originRowNumber": 11,
     "rowNum": 11,
     "orgPath": "운영부문 운영1팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "go.yu",
     "parentId": "sw.baek",
     "name": "유가온",
     "extra": "책임",
     "email": "go.yu@example.com",
     "phone": "02-0000-2032",
     "personId": "go.yu",
     "originId": "go.yu",
     "originPersonId": "go.yu",
     "originRowNumber": 12,
     "rowNum": 12,
     "orgPath": "운영부문 운영1팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "yr.cha",
     "parentId": "sw.baek",
     "name": "차예린",
     "extra": "사원",
     "email": "yr.cha@example.com",
     "phone": "02-0000-2033",
     "personId": "yr.cha",
     "originId": "yr.cha",
     "originPersonId": "yr.cha",
     "originRowNumber": 13,
     "rowNum": 13,
     "orgPath": "운영부문 운영1팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "jh.seo",
     "parentId": "eb.jo",
     "name": "서지훈",
     "extra": "팀장",
     "email": "jh.seo@example.com",
     "phone": "02-0000-2041",
     "personId": "jh.seo",
     "originId": "jh.seo",
     "originPersonId": "jh.seo",
     "originRowNumber": 14,
     "rowNum": 14,
     "orgPath": "운영부문 안전관리팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "js.woo",
     "parentId": "jh.seo",
     "name": "우진서",
     "extra": "선임",
     "email": "js.woo@example.com",
     "phone": "02-0000-2042",
     "personId": "js.woo",
     "originId": "js.woo",
     "originPersonId": "js.woo",
     "originRowNumber": 15,
     "rowNum": 15,
     "orgPath": "운영부문 안전관리팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "sw.nam",
     "parentId": "yr.song",
     "name": "남시우",
     "extra": "실장",
     "email": "sw.nam@example.com",
     "phone": "02-0000-2050",
     "personId": "sw.nam",
     "originId": "sw.nam",
     "originPersonId": "sw.nam",
     "originRowNumber": 16,
     "rowNum": 16,
     "orgPath": "기술실",
     "isConcurrent": true,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "eb.ko",
     "parentId": "sw.nam",
     "name": "고은별",
     "extra": "팀장",
     "email": "eb.ko@example.com",
     "phone": "02-0000-2051",
     "personId": "eb.ko",
     "originId": "eb.ko",
     "originPersonId": "eb.ko",
     "originRowNumber": 17,
     "rowNum": 17,
     "orgPath": "기술실 플랫폼팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "hj.ryu",
     "parentId": "eb.ko",
     "name": "류하준",
     "extra": "책임",
     "email": "hj.ryu@example.com",
     "phone": "02-0000-2052",
     "personId": "hj.ryu",
     "originId": "hj.ryu",
     "originPersonId": "hj.ryu",
     "originRowNumber": 18,
     "rowNum": 18,
     "orgPath": "기술실 플랫폼팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    }
   ],
   "edges": [
    {
     "from": "yr.song",
     "to": "th.lim"
    },
    {
     "from": "th.lim",
     "to": "sa.oh"
    },
    {
     "from": "sa.oh",
     "to": "jy.bae"
    },
    {
     "from": "sa.oh",
     "to": "de.shin"
    },
    {
     "from": "th.lim",
     "to": "jh.han"
    },
    {
     "from": "jh.han",
     "to": "sh.moon"
    },
    {
     "from": "jh.han",
     "to": "yw.jang"
    },
    {
     "from": "yr.song",
     "to": "eb.jo"
    },
    {
     "from": "eb.jo",
     "to": "sw.baek"
    },
    {
     "from": "sw.baek",
     "to": "go.yu"
    },
    {
     "from": "sw.baek",
     "to": "yr.cha"
    },
    {
     "from": "eb.jo",
     "to": "jh.seo"
    },
    {
     "from": "jh.seo",
     "to": "js.woo"
    },
    {
     "from": "yr.song",
     "to": "sw.nam"
    },
    {
     "from": "sw.nam",
     "to": "eb.ko"
    },
    {
     "from": "eb.ko",
     "to": "hj.ryu"
    }
   ],
   "isOptimized": false,
   "revision": "dummy-rev-1",
   "updatedAt": "2026-08-19 07:40"
  }
 },
 "b": {
  "name": "B 법인",
  "data": {
   "nodes": [
    {
     "id": "hy.jang",
     "parentId": "",
     "name": "장하윤",
     "extra": "대표이사",
     "email": "hy.jang@example.com",
     "phone": "02-0000-5000",
     "personId": "hy.jang",
     "originId": "hy.jang",
     "originPersonId": "hy.jang",
     "originRowNumber": 2,
     "rowNum": 2,
     "orgPath": "",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "sh.pyo",
     "parentId": "hy.jang",
     "name": "표시현",
     "extra": "팀장",
     "email": "sh.pyo@example.com",
     "phone": "02-0000-5011",
     "personId": "sh.pyo",
     "originId": "sh.pyo",
     "originPersonId": "sh.pyo",
     "originRowNumber": 3,
     "rowNum": 3,
     "orgPath": "경영관리팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "dh.yeon",
     "parentId": "hy.jang",
     "name": "연도현",
     "extra": "팀장",
     "email": "dh.yeon@example.com",
     "phone": "02-0000-5021",
     "personId": "dh.yeon",
     "originId": "dh.yeon",
     "originPersonId": "dh.yeon",
     "originRowNumber": 4,
     "rowNum": 4,
     "orgPath": "운수관리팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "ms.chu",
     "parentId": "dh.yeon",
     "name": "추민서",
     "extra": "선임",
     "email": "ms.chu@example.com",
     "phone": "02-0000-5022",
     "personId": "ms.chu",
     "originId": "ms.chu",
     "originPersonId": "ms.chu",
     "originRowNumber": 5,
     "rowNum": 5,
     "orgPath": "운수관리팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    }
   ],
   "edges": [
    {
     "from": "hy.jang",
     "to": "sh.pyo"
    },
    {
     "from": "hy.jang",
     "to": "dh.yeon"
    },
    {
     "from": "dh.yeon",
     "to": "ms.chu"
    }
   ],
   "isOptimized": false,
   "revision": "dummy-rev-1",
   "updatedAt": "2026-08-19 07:40"
  }
 },
 "c": {
  "name": "C 법인",
  "data": {
   "nodes": [
    {
     "id": "es.ko",
     "parentId": "",
     "name": "고은서",
     "extra": "대표이사",
     "email": "es.ko@example.com",
     "phone": "02-0000-3000",
     "personId": "es.ko",
     "originId": "es.ko",
     "originPersonId": "es.ko",
     "originRowNumber": 2,
     "rowNum": 2,
     "orgPath": "",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "ar.no",
     "parentId": "es.ko",
     "name": "노아린",
     "extra": "팀장",
     "email": "ar.no@example.com",
     "phone": "02-0000-3011",
     "personId": "ar.no",
     "originId": "ar.no",
     "originPersonId": "ar.no",
     "originRowNumber": 3,
     "rowNum": 3,
     "orgPath": "경영지원팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "tj.ma",
     "parentId": "ar.no",
     "name": "마태준",
     "extra": "선임",
     "email": "tj.ma@example.com",
     "phone": "02-0000-3012",
     "personId": "tj.ma",
     "originId": "tj.ma",
     "originPersonId": "tj.ma",
     "originRowNumber": 4,
     "rowNum": 4,
     "orgPath": "경영지원팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "ys.seo",
     "parentId": "es.ko",
     "name": "서윤슬",
     "extra": "부문장",
     "email": "ys.seo@example.com",
     "phone": "02-0000-3020",
     "personId": "ys.seo",
     "originId": "ys.seo",
     "originPersonId": "ys.seo",
     "originRowNumber": 5,
     "rowNum": 5,
     "orgPath": "현장운영부문",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "he.jin",
     "parentId": "ys.seo",
     "name": "진하은",
     "extra": "팀장",
     "email": "he.jin@example.com",
     "phone": "02-0000-3021",
     "personId": "he.jin",
     "originId": "he.jin",
     "originPersonId": "he.jin",
     "originRowNumber": 6,
     "rowNum": 6,
     "orgPath": "현장운영부문 현장운영1팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "jm.hong",
     "parentId": "he.jin",
     "name": "홍재민",
     "extra": "선임",
     "email": "jm.hong@example.com",
     "phone": "02-0000-3022",
     "personId": "jm.hong",
     "originId": "jm.hong",
     "originPersonId": "jm.hong",
     "originRowNumber": 7,
     "rowNum": 7,
     "orgPath": "현장운영부문 현장운영1팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "so.bae",
     "parentId": "he.jin",
     "name": "배시온",
     "extra": "사원",
     "email": "so.bae@example.com",
     "phone": "02-0000-3023",
     "personId": "so.bae",
     "originId": "so.bae",
     "originPersonId": "so.bae",
     "originRowNumber": 8,
     "rowNum": 8,
     "orgPath": "현장운영부문 현장운영1팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "sa.kwak",
     "parentId": "ys.seo",
     "name": "곽서아",
     "extra": "팀장",
     "email": "sa.kwak@example.com",
     "phone": "02-0000-3031",
     "personId": "sa.kwak",
     "originId": "sa.kwak",
     "originPersonId": "sa.kwak",
     "originRowNumber": 9,
     "rowNum": 9,
     "orgPath": "현장운영부문 현장운영2팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "yh.chun",
     "parentId": "sa.kwak",
     "name": "천유하",
     "extra": "선임",
     "email": "yh.chun@example.com",
     "phone": "02-0000-3032",
     "personId": "yh.chun",
     "originId": "yh.chun",
     "originPersonId": "yh.chun",
     "originRowNumber": 10,
     "rowNum": 10,
     "orgPath": "현장운영부문 현장운영2팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    }
   ],
   "edges": [
    {
     "from": "es.ko",
     "to": "ar.no"
    },
    {
     "from": "ar.no",
     "to": "tj.ma"
    },
    {
     "from": "es.ko",
     "to": "ys.seo"
    },
    {
     "from": "ys.seo",
     "to": "he.jin"
    },
    {
     "from": "he.jin",
     "to": "jm.hong"
    },
    {
     "from": "he.jin",
     "to": "so.bae"
    },
    {
     "from": "ys.seo",
     "to": "sa.kwak"
    },
    {
     "from": "sa.kwak",
     "to": "yh.chun"
    }
   ],
   "isOptimized": false,
   "revision": "dummy-rev-1",
   "updatedAt": "2026-08-19 07:40"
  }
 },
 "d": {
  "name": "D 법인",
  "data": {
   "nodes": [
    {
     "id": "jh.min",
     "parentId": "",
     "name": "민준호",
     "extra": "대표이사",
     "email": "jh.min@example.com",
     "phone": "02-0000-4000",
     "personId": "jh.min",
     "originId": "jh.min",
     "originPersonId": "jh.min",
     "originRowNumber": 2,
     "rowNum": 2,
     "orgPath": "",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "yj.heo",
     "parentId": "jh.min",
     "name": "허윤재",
     "extra": "팀장",
     "email": "yj.heo@example.com",
     "phone": "02-0000-4011",
     "personId": "yj.heo",
     "originId": "yj.heo",
     "originPersonId": "yj.heo",
     "originRowNumber": 3,
     "rowNum": 3,
     "orgPath": "사업기획팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "sw.nam",
     "parentId": "yj.heo",
     "name": "남시우",
     "extra": "기술자문",
     "email": "sw.nam@example.com",
     "phone": "02-0000-2050",
     "personId": "sw.nam",
     "originId": "sw.nam",
     "originPersonId": "sw.nam",
     "originRowNumber": 4,
     "rowNum": 4,
     "orgPath": "사업기획팀",
     "isConcurrent": true,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "do.shim",
     "parentId": "jh.min",
     "name": "심다온",
     "extra": "팀장",
     "email": "do.shim@example.com",
     "phone": "02-0000-4021",
     "personId": "do.shim",
     "originId": "do.shim",
     "originPersonId": "do.shim",
     "originRowNumber": 5,
     "rowNum": 5,
     "orgPath": "운송관리팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "yc.koo",
     "parentId": "do.shim",
     "name": "구예찬",
     "extra": "선임",
     "email": "yc.koo@example.com",
     "phone": "02-0000-4022",
     "personId": "yc.koo",
     "originId": "yc.koo",
     "originPersonId": "yc.koo",
     "originRowNumber": 6,
     "rowNum": 6,
     "orgPath": "운송관리팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    }
   ],
   "edges": [
    {
     "from": "jh.min",
     "to": "yj.heo"
    },
    {
     "from": "yj.heo",
     "to": "sw.nam"
    },
    {
     "from": "jh.min",
     "to": "do.shim"
    },
    {
     "from": "do.shim",
     "to": "yc.koo"
    }
   ],
   "isOptimized": false,
   "revision": "dummy-rev-1",
   "updatedAt": "2026-08-19 07:40"
  }
 },
 "e": {
  "name": "E 법인",
  "data": {
   "nodes": [
    {
     "id": "sy.bang",
     "parentId": "",
     "name": "방소율",
     "extra": "대표이사",
     "email": "sy.bang@example.com",
     "phone": "02-0000-6000",
     "personId": "sy.bang",
     "originId": "sy.bang",
     "originPersonId": "sy.bang",
     "originRowNumber": 2,
     "rowNum": 2,
     "orgPath": "",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "jh.seol",
     "parentId": "sy.bang",
     "name": "설지환",
     "extra": "팀장",
     "email": "jh.seol@example.com",
     "phone": "02-0000-6011",
     "personId": "jh.seol",
     "originId": "jh.seol",
     "originPersonId": "jh.seol",
     "originRowNumber": 3,
     "rowNum": 3,
     "orgPath": "플랫폼운영팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    },
    {
     "id": "ca.lim",
     "parentId": "jh.seol",
     "name": "임채아",
     "extra": "선임",
     "email": "ca.lim@example.com",
     "phone": "02-0000-6012",
     "personId": "ca.lim",
     "originId": "ca.lim",
     "originPersonId": "ca.lim",
     "originRowNumber": 4,
     "rowNum": 4,
     "orgPath": "플랫폼운영팀",
     "isConcurrent": false,
     "isLeaveRoster": false,
     "isVacant": false
    }
   ],
   "edges": [
    {
     "from": "sy.bang",
     "to": "jh.seol"
    },
    {
     "from": "jh.seol",
     "to": "ca.lim"
    }
   ],
   "isOptimized": false,
   "revision": "dummy-rev-1",
   "updatedAt": "2026-08-19 07:40"
  }
 }
};
window.ORG_PAGE = window.ORG_PAGES[new URLSearchParams(location.search).get('co')] || window.ORG_PAGES.hq;
