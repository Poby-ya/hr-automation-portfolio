# 행성 통합 대시보드

**흩어진 자회사 자료를 한 화면에 모은 대시보드입니다.**

카카오모빌리티 행성지원팀에서 자회사 13곳의 조직도, 인력, 계약, 규정을 관리하려고 만들었습니다. (2025.12 ~ 2026.08)

### [대시보드 열어 보기](https://poby-ya.github.io/hr-automation-portfolio/)

설치나 로그인 없이 버튼을 눌러 볼 수 있습니다. 이름, 법인, 숫자는 모두 예시입니다.

[![통합 대시보드 첫 화면](docs/hr-dashboard.png)](https://poby-ya.github.io/hr-automation-portfolio/)

## 화면 8개

| 화면 | 무엇을 보나 | 자동으로 되는 일 |
| --- | --- | --- |
| [통합 조직도](https://poby-ya.github.io/hr-automation-portfolio/#org-a) | 직원의 소속과 연락처 | 직원 명부에서 조직도를 그립니다 |
| [HR · 인력 현황](https://poby-ya.github.io/hr-automation-portfolio/#hr) | 법인별 인원과 인건비, 계획과의 차이 | 숫자가 다르면 어느 법인, 어느 달인지 알려 줍니다 |
| [계약 / 공문](https://poby-ya.github.io/hr-automation-portfolio/#contract) | 만료가 가까운 계약 | 자금 대여 계약은 만기 60일 전과 30일 전에 메일을 보냅니다 |
| [자금대여](https://poby-ya.github.io/hr-automation-portfolio/#loan) | 법인별 잔액, 상환, 만기 | 만기 3개월 전과 1개월 전에 알립니다 |
| [지분구조](https://poby-ya.github.io/hr-automation-portfolio/#governance) | 지분율과 이사회 구성 | 임원 정보를 등기임원 자료에서 가져옵니다 |
| [등기임원 현황](https://poby-ya.github.io/hr-automation-portfolio/#executives) | 임기 만료가 가까운 임원 | 만료 90일 전과 30일 전에 알립니다 |
| [의사록 관리](https://poby-ya.github.io/hr-automation-portfolio/#minutes) | 이사회와 주주총회 의사록 | 잘못 적힌 곳을 점검합니다. 80건을 찾았습니다 |
| [규정 / 지침](https://poby-ya.github.io/hr-automation-portfolio/#policy) | 법인별 최신 규정 | 매달 제출을 받아 문제 있는 문서만 보류합니다 |

| | |
| --- | --- |
| ![HR 인력 현황 화면](docs/hr.png) | ![통합 조직도 화면](docs/org.png) |
| ![의사록 관리 화면](docs/minutes.png) | ![규정과 지침 화면](docs/policy.png) |

## 누가 만들었나

| 화면 | 만든 사람 | 내용 |
| --- | --- | --- |
| 통합 대시보드와 화면 8개 | 본인 | 무엇이 필요한지 정하고, AI로 만들고, 직접 쓰면서 고쳤습니다. |
| KPI (성과관리) | 팀원 | **제가 대시보드 만드는 방법을 알려 주었고, 팀원이 직접 만들었습니다.** 통합 대시보드에 버튼으로 연결했습니다. |
| 시재 관리 | 다른 담당자 | 통합 대시보드에 버튼으로 연결했습니다. |

KPI와 시재 관리는 제 작업이 아니라서 화면을 싣지 않았습니다.

## 저장소 안내

- `index.html`: 통합 대시보드 첫 화면
- `screens/`: 화면 8개
- `assets/`: 첫 화면의 모양과 동작
- `docs/`: 화면 사진

실제 업무 화면을 예시 데이터로 재현한 개인 포트폴리오입니다. 회사 시스템과 연결되어 있지 않으며 실제 운영 자료와 개인정보는 없습니다.

[최광빈의 다른 프로젝트 보기](https://github.com/Poby-ya)
