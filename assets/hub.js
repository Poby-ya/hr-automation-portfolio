"use strict";
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ════════ 화면 목록: 주소 끝 #이름 → 파일 ════════ */
const SCREENS={
 'org-hq':['screens/org.html?co=hq','통합 조직도, 행성성장지원실','이름으로 소속과 연락처를 찾습니다'],
 'org-a':['screens/org.html?co=a','통합 조직도, A 법인','이름으로 소속과 연락처를 찾습니다'],
 'org-b':['screens/org.html?co=b','통합 조직도, B 법인','이름으로 소속과 연락처를 찾습니다'],
 'org-c':['screens/org.html?co=c','통합 조직도, C 법인','이름으로 소속과 연락처를 찾습니다'],
 'org-d':['screens/org.html?co=d','통합 조직도, D 법인','이름으로 소속과 연락처를 찾습니다'],
 'org-e':['screens/org.html?co=e','통합 조직도, E 법인','이름으로 소속과 연락처를 찾습니다'],
 hr:['screens/hr.html','HR · 인력 현황','법인별 인원과 인건비를 계획과 비교합니다'],
 contract:['screens/contract.html','계약 / 공문','만료가 가까운 계약을 먼저 봅니다'],
 loan:['screens/loan.html','자금대여','법인별 잔액, 상환, 만기를 봅니다'],
 governance:['screens/governance.html','지분구조','지분율과 이사회 구성을 함께 봅니다'],
 executives:['screens/executives.html','등기임원 현황','임기 만료가 가까운 임원을 먼저 봅니다'],
 minutes:['screens/minutes.html','의사록 관리','의사록을 찾고 잘못 적힌 곳을 확인합니다'],
 policy:['screens/policy.html','규정 / 지침','법인별 규정이 최신본인지 확인합니다']
};

/* ════════ 조직도 검색 · 겸직자 팝업에 쓰는 예시 명단 ════════ */
const P=(n,t,ph,em,d)=>({n,t,ph,em,d});
const ORG={
 '행성성장지원실':{u:'행성성장지원실',people:[P('김하늘','실장','02-0000-1000','ha.kim@example.com')],ch:[
   {u:'행성지원팀',people:[P('이도윤','팀장','02-0000-1010','do.lee@example.com'),P('박서준','책임','02-0000-1011','seo.park@example.com'),P('최유진','선임','02-0000-1012','yujin@example.com')],ch:[]},
   {u:'행성기획팀',people:[P('강지우','팀장','02-0000-1020','jw.kang@example.com'),P('윤하람','선임','02-0000-1021','hr.yoon@example.com')],ch:[]}]},
 'A 법인':{u:'A 법인',people:[P('송예린','대표이사','02-0000-2000','yr.song@example.com')],ch:[
   {u:'경영기획본부',people:[P('임태호','본부장','02-0000-2010','th.lim@example.com')],ch:[
     {u:'경영기획팀',people:[P('오세아','팀장','02-0000-2011','sa.oh@example.com'),P('배준영','책임','02-0000-2012','jy.bae@example.com'),P('신다은','사원','02-0000-2013','de.shin@example.com')],ch:[]},
     {u:'재무팀',people:[P('한지호','팀장','02-0000-2021','jh.han@example.com'),P('문서현','선임','02-0000-2022','sh.moon@example.com')],ch:[]}]},
   {u:'운영본부',people:[P('조은비','본부장','02-0000-2030','eb.jo@example.com')],ch:[
     {u:'운영1팀',people:[P('백승우','팀장','02-0000-2031','sw.baek@example.com'),P('유가온','책임','02-0000-2032','go.yu@example.com')],ch:[]},
     {u:'안전관리팀',people:[P('서지훈','팀장','02-0000-2041','jh.seo@example.com')],ch:[]}]},
   {u:'기술실',people:[P('남시우','실장','02-0000-2050','sw.nam@example.com','D 법인 기술자문 겸직')],ch:[]}]},
 'B 법인':{u:'B 법인',people:[P('장하윤','대표이사','02-0000-5000','hy.jang@example.com')],ch:[
   {u:'경영관리팀',people:[P('표시현','팀장','02-0000-5011','sh.pyo@example.com')],ch:[]},
   {u:'운수관리팀',people:[P('연도현','팀장','02-0000-5021','dh.yeon@example.com'),P('추민서','선임','02-0000-5022','ms.chu@example.com')],ch:[]}]},
 'C 법인':{u:'C 법인',people:[P('고은서','대표이사','02-0000-3000','es.ko@example.com')],ch:[
   {u:'경영지원팀',people:[P('노아린','팀장','02-0000-3011','ar.no@example.com'),P('마태준','선임','02-0000-3012','tj.ma@example.com')],ch:[]},
   {u:'현장운영본부',people:[P('서윤슬','본부장','02-0000-3020','ys.seo@example.com')],ch:[
     {u:'현장운영1팀',people:[P('진하은','팀장','02-0000-3021','he.jin@example.com'),P('홍재민','선임','02-0000-3022','jm.hong@example.com')],ch:[]},
     {u:'현장운영2팀',people:[P('곽서아','팀장','02-0000-3031','sa.kwak@example.com')],ch:[]}]}]},
 'D 법인':{u:'D 법인',people:[P('민준호','대표이사','02-0000-4000','jh.min@example.com')],ch:[
   {u:'사업기획팀',people:[P('허윤재','팀장','02-0000-4011','yj.heo@example.com'),P('남시우','기술자문','02-0000-2050','sw.nam@example.com','A 법인 기술실장 겸직')],ch:[]},
   {u:'운송관리팀',people:[P('심다온','팀장','02-0000-4021','do.shim@example.com'),P('구예찬','선임','02-0000-4022','yc.koo@example.com')],ch:[]}]},
 'E 법인':{u:'E 법인',people:[P('방소율','대표이사','02-0000-6000','sy.bang@example.com')],ch:[
   {u:'플랫폼운영팀',people:[P('설지환','팀장','02-0000-6011','jh.seol@example.com'),P('임채아','선임','02-0000-6012','ca.lim@example.com')],ch:[]}]},
 'F 법인':{u:'F 법인',people:[P('Alex Mercer','Managing Director','+44-20-0000-0000','alex.m@example.com')],ch:[
   {u:'Operations',people:[P('Dana Reid','Head of Ops','+44-20-0000-0001','dana.r@example.com')],ch:[]}]}
};
/* ════════ 모달 정의 ════════ */
const DUMMY='<div class="hintbox" style="margin-top:14px"><b>더미데이터</b> — 실제 계정·시트 ID·문서 링크는 포함되어 있지 않습니다. 화면 구조와 기능만 재현했습니다.</div>';
const MODALS={
 manual:{title:'대시보드 설명서',body:()=>`
  <div class="mnav"><button class="on">0. 개요</button><button class="">1. 통합 조직도</button><button class="">2. KPI</button><button class="">3. HR · 인력 현황</button><button class="">4. 계약 / 공문</button><button class="">5. 자금대여</button><button class="">6. 시재 관리</button><button class="">7. 지분구조</button><button class="">8. 등기임원 현황</button><button class="">9. 의사록 관리</button><button class="">10. 규정 / 지침</button><button class="">11. 관리자 메뉴</button></div>
  <h4>대시보드 사용 설명서 개요</h4>
  <p>대시보드 조회, 원본 수정, 갱신 및 수정 요청 방법을 안내합니다.</p>

  <h4>기본 이용 원칙</h4>
  <ul><li><b>대시보드 확인</b> — 원본 자료의 주요 내용을 화면에서 확인합니다.</li>
  <li><b>원본 자료 수정</b> — 내용 변경은 각 설명서에 연결된 원본 문서에서 진행합니다.</li>
  <li><b>변경 내용 반영</b> — 원본 수정 후 <code>데이터 수정</code>에서 해당 대시보드를 갱신합니다.</li></ul>

  <h4>상단 버튼</h4>
  <ul><li><b>추가 권한 요청</b> — 현재 보이지 않는 대시보드의 접근 권한을 요청합니다.</li>
  <li><b>수정 요청</b> — 화면의 값이나 기능에 문제가 있을 때 수정 내용을 전달합니다.</li></ul>
  <p><b>KPI · 시재 관리</b>는 통합 갱신 대상이 아닙니다. 각 화면 담당자가 해당 화면에서 직접 갱신합니다.</p>

  <h4>수정 및 확인 절차</h4>
  <ol><li>해당 설명서의 <b>수정 위치</b>를 확인합니다.</li>
  <li>원본 자료를 수정합니다.</li>
  <li><code>데이터 수정</code>에서 해당 대시보드를 갱신합니다.</li>
  <li>값이 계속 다르면 <code>수정 요청하기</code>로 전달합니다.</li></ol>

  <h4>수정 요청 작성 항목</h4>
  <p>대시보드명 · 항목명 · 현재 값 · 수정할 값 · 발견 시각을 입력합니다. 사진은 첨부할 수 없습니다.</p>

  <h4>담당자 변경 시 확인</h4>
  <ul><li>새 담당자가 통합 대시보드와 원본 문서를 모두 열 수 있는지 확인합니다.</li>
  <li>필요한 알림 대상에 새 담당자를 등록합니다.</li>
  <li>접속과 갱신 확인 후 기존 담당자 권한을 정리합니다.</li></ul>

  <h4>1 · 조직 관리 — 통합 조직도</h4>
  <p>전 법인의 조직, 직속 관계, 연락처, 겸직자를 찾습니다.</p>
  <p><b>확인 방법</b></p>
  <ul><li>메인 검색 또는 <code>/</code> 키로 이름·L.dap ID를 찾습니다.</li>
  <li>법인 버튼을 누르면 해당 조직도가 열립니다.</li>
  <li>카드를 누르면 하위 조직이 펼쳐집니다.</li>
  <li>전화·이메일 아이콘을 누르면 연락처가 복사됩니다.</li></ul>
  <p><b>수정 위치</b> — 통합 대시보드 원본 문서의 법인별 탭과 각 법인의 최신 임직원 명부에서 관리합니다.
  겸직자는 <code>겸직자</code> 탭, 주요 연락처는 <code>주요연락처</code> 탭에서 관리합니다.</p>
  <p><b>갱신 방법</b></p>
  <ol><li>각 법인의 최신 임직원 명부를 받습니다.</li>
  <li>관리자 화면에서 <code>동기화</code>를 누릅니다.</li>
  <li><code>명부 차이 확인</code>에서 추가·삭제·이동 대상을 확인합니다.</li>
  <li><code>변경 행만</code>과 <code>오류 행만</code>을 확인하고 저장합니다.</li>
  <li><code>데이터 수정 → 원본 수정 후 대시보드 갱신</code>에서 <b>통합 조직도 · 지분구조 · 등기임원</b>을 선택합니다.</li></ol>
  <p><b>오류 확인</b> — 최신 명부 포함 여부 → 명부 차이 → 직속 상사 연결 → 갱신 여부를 확인합니다.</p>
  ` + DUMMY},

 search:{title:'자회사 전체 근로자 검색',body:()=>`
  <div class="form-row"><label>이름 또는 L.dap ID</label><input id="swQ" type="search" placeholder="예: 남시우" autofocus></div>
  <div id="swOut" style="font-size:12.5px;color:#94a3b8">이름을 입력하면 전 법인을 한 번에 검색합니다.</div>`,
  wire(){
    const all=[]; Object.entries(ORG).forEach(([co,root])=>{(function w(n){n.people.forEach(p=>all.push({...p,co,unit:n.u}));n.ch.forEach(w);})(root);});
    $('#swQ').addEventListener('input',e=>{
      const q=e.target.value.trim().toLowerCase();
      if(!q){$('#swOut').innerHTML='이름을 입력하면 전 법인을 한 번에 검색합니다.';return;}
      const hits=all.filter(p=>p.n.toLowerCase().includes(q)||p.t.toLowerCase().includes(q)||p.unit.toLowerCase().includes(q));
      $('#swOut').innerHTML=hits.length?`<div class="tscroll"><table class="grid" style="min-width:460px">
        <thead><tr><th>법인</th><th style="text-align:left">소속</th><th style="text-align:left">성명</th><th style="text-align:left">직위</th><th style="text-align:left">연락처</th></tr></thead>
        <tbody>${hits.map(p=>`<tr><td>${esc(p.co)}</td><td style="text-align:left">${esc(p.unit)}</td>
          <td style="text-align:left;font-weight:800">${esc(p.n)}${p.d?' <span class="dualtag">겸직</span>':''}</td>
          <td style="text-align:left">${esc(p.t)}</td><td style="text-align:left">${esc(p.ph)}</td></tr>`).join('')}</tbody></table></div>`
        :'<span class="pill p-mute">검색 결과가 없습니다.</span>';
    });
  }},

 concurrent:{title:'겸직자 명단',body:()=>{
   const d=[]; Object.entries(ORG).forEach(([co,root])=>{(function w(n){n.people.forEach(p=>{if(p.d)d.push({...p,co,unit:n.u});});n.ch.forEach(w);})(root);});
   return `<p>두 개 이상 법인에 소속된 임직원입니다. 원본은 통합 대시보드 원본 문서의 <code>겸직자</code> 탭입니다.</p>
   <div class="tscroll"><table class="grid" style="min-width:520px"><thead><tr><th>성명</th><th style="text-align:left">주 소속</th><th style="text-align:left">직위</th><th style="text-align:left">겸직 내용</th></tr></thead>
   <tbody>${d.map(p=>`<tr><td style="font-weight:800">${esc(p.n)}</td><td style="text-align:left">${esc(p.co)} · ${esc(p.unit)}</td>
     <td style="text-align:left">${esc(p.t)}</td><td style="text-align:left"><span class="pill p-info">${esc(p.d)}</span></td></tr>`).join('')}</tbody></table></div>`+DUMMY;}},

 contacts:{title:'퀵 발송 대상',body:()=>`
  <p>공문·우편 발송에 자주 쓰는 주소와 연락처입니다. 원본은 <code>주요연락처</code> 탭이며, 화면에서 직접 편집할 수도 있습니다.</p>
  <div class="tscroll"><table class="grid" style="min-width:560px"><thead><tr><th>회사</th><th style="text-align:left">회사주소</th><th style="text-align:left">담당</th><th style="text-align:left">전화번호</th></tr></thead>
  <tbody>${[['A 법인','서울시 ○○구 ○○로 00, 0층','한지호','02-0000-2021'],['B 법인','서울시 ○○구 ○○로 000','표시현','02-0000-5011'],
    ['C 법인','서울시 ○○구 ○○대로 00','노아린','02-0000-3011'],['D 법인','경기도 ○○시 ○○로 00','허윤재','02-0000-4011'],
    ['E 법인','경기도 ○○시 ○○구 ○○로 00','설지환','02-0000-6011']].map(r=>
    `<tr><td style="font-weight:800">${r[0]}</td><td style="text-align:left">${r[1]}</td><td style="text-align:left">${r[2]}</td>
     <td style="text-align:left">${r[3]} <button class="km-btn" style="padding:2px 7px;font-size:10.5px" data-cpx="${r[3]}">복사</button></td></tr>`).join('')}
  </tbody></table></div>`+DUMMY,
  wire(){$$('[data-cpx]').forEach(b=>b.addEventListener('click',async()=>{const t=b.textContent;b.textContent='복사됨';
    try{await navigator.clipboard.writeText(b.dataset.cpx);}catch(e){} setTimeout(()=>b.textContent=t,900);}));}},

 acl:{title:'권한설정',body:()=>`
  <p>사람별로 볼 수 있는 대시보드를 추가하거나 회수합니다. 등급은 <b>최고관리자 · 매니저 · 전체열람</b> 세 단계이고, 그 밖에는 대시보드별 <b>개별 권한</b>으로 관리합니다. 권한 로그와 접속 로그는 <b>최고관리자만</b> 볼 수 있습니다. 전체 조회와 관리 권한은 실제 운영 책임자에게만 둡니다.</p>
  <div class="tscroll"><table class="grid" style="min-width:620px"><thead><tr><th style="text-align:left">계정</th><th style="text-align:left">권한 등급</th>
  <th>조직도</th><th>KPI</th><th>HR</th><th>계약</th><th>자금</th><th>거버넌스</th><th>관리자</th></tr></thead><tbody>
  ${[['master@example.com','최고관리자',1,1,1,1,1,1,1],['hr.lead@example.com','매니저',1,1,1,1,1,1,1],
     ['fin.staff@example.com','전체열람',1,1,1,1,1,1,0],['legal.staff@example.com','개별 권한',1,0,0,1,0,1,0],
     ['sub.a@example.com','개별 권한',1,0,1,0,0,0,0]].map(r=>
    `<tr><td style="text-align:left;font-family:ui-monospace;font-size:11.5px">${r[0]}</td>
     <td style="text-align:left"><span class="pill ${r[1]==='마스터'?'p-bad':(r[1]==='최고관리자'?'p-warn':'p-mute')}">${r[1]}</span></td>
     ${r.slice(2).map(v=>`<td>${v?'<span style="color:#0f9f6e;font-weight:900">●</span>':'<span style="color:#dfe5ee">○</span>'}</td>`).join('')}</tr>`).join('')}
  </tbody></table></div>
  <div class="hintbox" style="margin-top:14px"><b>권한 주의</b> — 업무상 필요한 사람에게 필요한 화면만 허용합니다.
  편의를 위해 전체 권한을 주지 않으며, 새 담당자의 정상 접속을 확인한 뒤 기존 담당자의 권한을 회수합니다.</div>`},

 notify:{title:'알림 대상',body:()=>`
  <p>대시보드별 안내를 받을 사람을 관리합니다. <b>사람 이름을 코드에서 분리</b>한 부분입니다 — 담당자가 바뀌어도 코드를 고치지 않습니다. 여기 없는 <b>계약 / 공문</b> 만기 메일은 해당 원본 문서가 직접 발송해 통합 관리 대상이 아닙니다.</p>
  <div class="tscroll"><table class="grid" style="min-width:560px"><thead><tr><th style="text-align:left">대시보드</th><th style="text-align:left">알림 수신자</th><th style="text-align:left">발송 시점</th><th>테스트</th></tr></thead><tbody>
  ${[['규정 / 지침','hr.lead@example.com','수합 완료 시 · 매주 월 09시 미반영 리마인드'],
     ['정년 도래자','hr.lead@example.com','정년 현황 매월 1일 · 계정 반영 매주 월'],
     ['자금대여','fin.staff@example.com, hr.lead@example.com','만기 3개월 임박 건 매일 점검'],
     ['이사회 / 주총','legal.staff@example.com','의사록 상태 변경 · 금전소비대차 안건'],
     ['자회사 인력현황','hr.lead@example.com','수합 완료 시'],
     ['등기임원','hr.lead@example.com','매일 오전 10시 · 임기 만료 임박']].map(r=>
    `<tr><td style="text-align:left;font-weight:800">${r[0]}</td><td style="text-align:left;font-family:ui-monospace;font-size:11px">${r[1]}</td>
     <td style="text-align:left;font-size:11.5px;color:#64748b">${r[2]}</td><td><button class="km-btn" style="padding:3px 9px;font-size:11px">테스트 발송</button></td></tr>`).join('')}
  </tbody></table></div>
  <div class="hintbox" style="margin-top:14px">새 담당자를 추가하고 <code>테스트 발송</code>으로 확인한 <b>뒤에</b> 기존 담당자를 뺍니다. 최소 1명은 항상 남겨 둡니다.</div>`},

 updstatus:{title:'업데이트 현황',body:()=>`
  <p>대시보드별 담당자·작성 담당자·갱신 주기와 월별 확인일을 관리합니다.</p>
  <div class="tscroll"><table class="grid" style="min-width:600px"><thead><tr><th style="text-align:left">대시보드</th><th style="text-align:left">갱신 주기</th><th style="text-align:left">작성 담당</th><th>이번 달 확인</th></tr></thead><tbody>
  ${[['통합 조직도','월간 (매월 초)','자회사 인사담당','완료'],['KPI','월간 (월 마감 후)','각 법인 경영기획','완료'],
     ['HR · 인력 현황','월간 (D+3)','자회사 담당자','완료'],['계약 / 공문','수시','행성지원팀','완료'],
     ['자금대여','월간 (매월 초)','자금팀','완료'],['시재 관리','실시간 (일별)','각 법인 자금담당','진행'],
     ['지분구조','수시','행성지원팀','완료'],['등기임원 현황','수시 (매월 1일 점검)','행성지원팀','완료'],
     ['의사록 관리','수시','각 법인 담당','진행'],['규정 / 지침','월간','자회사 담당자','대기']].map(r=>
    `<tr><td style="text-align:left;font-weight:800">${r[0]}</td><td style="text-align:left">${r[1]}</td><td style="text-align:left">${r[2]}</td>
     <td><span class="pill ${r[3]==='완료'?'p-ok':(r[3]==='진행'?'p-warn':'p-mute')}">${r[3]}</span></td></tr>`).join('')}
  </tbody></table></div>`},

 changelog:{title:'업데이트 로그',body:()=>`
  <p>대시보드에 어떤 기능이 언제 바뀌었는지 확인하는 읽기 전용 기록입니다.
  운영 기간 동안 <b>54건</b>이 쌓였고, 아래는 최근 8건입니다.</p>
  <div class="chlog"><div class="chlog-item"><div class="chlog-date">2026-08-12</div><div><b>조직도 업데이트 일자 관리 구조 조정</b><ul><li>통합 조직도 제목 옆 Last Updated 표시·수정 버튼 복원</li><li>업데이트 현황의 조직도 항목은 '조직도' 한 행으로 통합하고 직접 입력 가능하게 변경</li><li>제목 옆 날짜와 업데이트 현황 날짜는 서로 연동하지 않는 별도 수기 값으로 유지</li></ul></div></div><div class="chlog-item"><div class="chlog-date">2026-08-11</div><div><b>조직도 업데이트 일자 수기 관리로 전환</b><ul><li>통합 조직도 제목 옆 별도 Last Updated 표시·수정 버튼 제거</li><li>업데이트 현황에서 조직도 6개 항목의 자동 병합·계산 제거</li><li>행성성장지원실·A 법인·B 법인·C 법인·D 법인·E 법인도 다른 대시보드와 동일하게 담당자·주기·월별 기준일 직접 입력</li></ul></div></div><div class="chlog-item"><div class="chlog-date">2026-08-07</div><div><b>데이터 수정 팝업을 Index 디자인으로 개편</b><ul><li>메인과 같은 카테고리 패널·대시보드 카드·버튼 구조로 통일</li><li>각 버튼에서 설명서에 등록된 실제 원본 문서·탭으로 바로 이동</li><li>원본 링크를 설명서와 공유해 중복 관리 제거</li></ul></div></div><div class="chlog-item"><div class="chlog-date">2026-08-07</div><div><b>데이터 수정 목록을 오류 안내형으로 개편</b><ul><li>원본 문서명만 나열하던 작은 버튼 형태 제거</li><li>각 대시보드의 오류 증상과 실제 수정 위치를 한 줄로 연결</li><li>조직·인력·계약·대여·지분·임원·의사록·규정별로 어떤 값이 잘못됐을 때 어느 원본을 열어야 하는지 안내</li></ul></div></div><div class="chlog-item"><div class="chlog-date">2026-08-06</div><div><b>갱신 기능을 데이터 수정 메뉴로 통합</b><ul><li>메인 상단의 독립 갱신 버튼 제거</li><li>데이터 수정 팝업에 '원본 수정 후 대시보드 갱신' 버튼 배치</li><li>원본 문서를 수정한 뒤 화면 선택 갱신 팝업으로 바로 이어지도록 연결</li></ul></div></div><div class="chlog-item"><div class="chlog-date">2026-08-06</div><div><b>관리자 메뉴 데이터 수정 팝업 추가</b><ul><li>'백엔드 시트' 버튼을 '데이터 수정'으로 변경</li><li>클릭 시 조직 관리·경영관리·컴플라이언스·거버넌스별 원본 문서를 한 화면에 표시</li><li>KPI와 시재 관리는 연결 문서 대신 담당자를 표시</li></ul></div></div><div class="chlog-item"><div class="chlog-date">2026-08-06</div><div><b>설명서 문체·구성 간소화</b><ul><li>개요 제목과 설명을 문서형 표현으로 변경</li><li>'화면은 보는 곳' 등 추상적인 문구를 조회·원본 수정·갱신 기준으로 정리</li><li>모든 화면의 항목명을 확인 방법·수정 위치·갱신 방법·오류 확인으로 통일</li></ul></div></div><div class="chlog-item"><div class="chlog-date">2026-06-10</div><div><b>알림 대상 통합 관리 개편</b><ul><li>관리자 메뉴 '알림 대상' — 메신저·메일 수신자를 한 시트에서 일괄 관리</li><li>규정지침·정년도래자·자금대여·이사회/주총·자회사 인력현황 연동</li><li>각 프로젝트의 개별 수정 진입점 제거 → 관리자 메뉴로 단일화</li></ul></div></div></div>` + DUMMY},

 authlog:{title:'권한 로그',body:()=>`
  <p>누가 누구의 접근 권한을 추가하거나 변경했는지 확인합니다.</p>
  <div class="tscroll"><table class="grid" style="min-width:560px"><thead><tr><th>시각</th><th style="text-align:left">수행자</th><th style="text-align:left">대상</th><th style="text-align:left">변경</th></tr></thead><tbody>
  ${[['2026-08-18 14:22','master@example.com','sub.a@example.com','HR 인력 현황 조회 권한 부여'],
     ['2026-08-12 09:41','master@example.com','fin.staff@example.com','자금대여 조회 권한 부여'],
     ['2026-08-04 17:03','hr.lead@example.com','legal.staff@example.com','거버넌스 조회 권한 부여'],
     ['2026-07-29 11:15','master@example.com','former.staff@example.com','전체 권한 회수 (퇴사)']].map(r=>
    `<tr><td style="font-family:ui-monospace;font-size:11px">${r[0]}</td><td style="text-align:left;font-family:ui-monospace;font-size:11px">${r[1]}</td>
     <td style="text-align:left;font-family:ui-monospace;font-size:11px">${r[2]}</td><td style="text-align:left">${r[3]}</td></tr>`).join('')}
  </tbody></table></div>`+DUMMY},

 accesslog:{title:'접속 로그',body:()=>`
  <p>최근에 누가 대시보드에 들어왔고 어떤 메뉴를 눌렀는지 확인합니다. <b>업무 자료의 내용 자체는 기록하지 않습니다.</b></p>
  <div class="tscroll"><table class="grid" style="min-width:520px"><thead><tr><th>시각</th><th style="text-align:left">계정</th><th style="text-align:left">열어 본 메뉴</th></tr></thead><tbody>
  ${[['2026-08-19 09:12','hr.lead@example.com','HR · 인력 현황'],['2026-08-19 09:08','legal.staff@example.com','의사록 관리'],
     ['2026-08-19 08:55','fin.staff@example.com','자금대여'],['2026-08-18 18:31','sub.a@example.com','통합 조직도 · A 법인'],
     ['2026-08-18 16:04','master@example.com','관리자 메뉴 · 알림 대상']].map(r=>
    `<tr><td style="font-family:ui-monospace;font-size:11px">${r[0]}</td><td style="text-align:left;font-family:ui-monospace;font-size:11px">${r[1]}</td>
     <td style="text-align:left">${r[2]}</td></tr>`).join('')}
  </tbody></table></div>`+DUMMY},

 dataedit:{title:'데이터 수정 · 백엔드 시트',body:()=>`
  <p>대시보드 원본 자료와 운영 설정이 모여 있는 관리 문서로 이동합니다. <b>열 이름·순서·탭 이름을 임의로 바꾸거나 삭제하지 않습니다.</b></p>
  ${['조직 관리 (통합 조직도)','경영관리 (KPI · HR)','컴플라이언스 (계약/공문 · 자금대여 · 시재)','거버넌스 (지분구조 · 등기임원 · 의사록 · 규정/지침)'].map(g=>
    `<h4>${g}</h4><p><button class="km-btn">원본 시트 열기 ↗</button> <span style="font-size:11.5px;color:#94a3b8;font-weight:700">더미 — 실제 링크 없음</span></p>`).join('')}
  <p><button class="km-btn">원본 수정 후 대시보드 갱신</button> <span style="font-size:11.5px;color:#94a3b8;font-weight:700">갱신할 화면을 골라 반영합니다</span></p>
  <div class="hintbox"><b>KPI · 시재 관리</b>는 연결 문서 대신 담당자를 표시합니다 — 통합 갱신 대상이 아니고 각 화면 담당자가 직접 갱신합니다.</div>
  <div class="hintbox"><b>원본을 고칠 때</b> — ① 여러 행을 한꺼번에 고치기 전 사본을 남깁니다 ② 한 행만 먼저 수정해 대시보드에서 결과를 확인합니다
  ③ 어느 칸인지 확실하지 않으면 직접 고치지 않고 <code>수정 요청하기</code>로 남깁니다.</div>`},

 reqaccess:{title:'추가 권한 요청하기',body:()=>`
  <div class="form-row"><label>필요한 대시보드</label><select><option>선택하세요</option>
    ${['통합 조직도','KPI','HR · 인력 현황','계약 / 공문','자금대여','시재 관리','지분구조','등기임원 현황','의사록 관리','규정 / 지침'].map(d=>`<option>${d}</option>`).join('')}</select></div>
  <div class="form-row"><label>요청 사유</label><textarea placeholder="업무상 필요한 이유를 적어 주세요."></textarea></div>
  <div class="hintbox">입력 내용을 확인한 뒤 <code>확인</code>을 누르면 권한 담당자에게 전달됩니다.</div>`,
  foot:'<button class="km-btn" data-close>취소</button><button class="km-btn km-btn--primary" data-close>확인</button>'},

 reqfix:{title:'수정 요청하기',body:()=>`
  <div class="form-row"><label>수정할 대시보드</label><select><option>선택하세요</option>
    ${['통합 조직도','KPI','HR · 인력 현황','계약 / 공문','자금대여','시재 관리','지분구조','등기임원 현황','의사록 관리','규정 / 지침'].map(d=>`<option>${d}</option>`).join('')}</select></div>
  <div class="form-row"><label>요청사항</label><textarea placeholder="어느 화면 · 어떤 버튼 · 현재 보이는 값 · 올바른 값 · 언제부터 문제였는지를 적어 주세요."></textarea></div>
  <div class="hintbox"><b>좋은 요청 예시</b><br>
  인력 현황 대시보드의 급여 기준 화면에서 C 법인 7월 인원이 원본 문서와 다릅니다.
  원본에는 297명, 화면에는 295명으로 보입니다. 오늘 오전 10시 새로고침 후에도 동일합니다.<br>
  <span style="font-size:11.5px">사진 첨부 기능은 없습니다. 화면의 현재 값과 올바른 값을 글로 적습니다.</span></div>`,
  foot:'<button class="km-btn" data-close>취소</button><button class="km-btn km-btn--primary" data-close>수정 요청하기</button>'},

 editmeta:{title:'조직도 기준일 수정',body:()=>`
  <div class="form-row"><label>기준일</label><input type="date" value="2026-08-01"></div>
  <div class="hintbox">조직도 화면 상단에 표시되는 기준일입니다. 실제 조직 데이터는 각 법인 임직원 명부에서 동기화됩니다.</div>`,
  foot:'<button class="km-btn" data-close>취소</button><button class="km-btn km-btn--primary" data-close>저장</button>'}
};

/* 다른 사람이 만든 두 화면은 싣지 않고, 누가 만들었는지만 알린다 */
MODALS.kpi={title:'KPI (성과관리)',body:()=>`
  <p class="note-lead"><mark>팀원이 직접 만든 대시보드입니다.</mark><br>제가 대시보드 만드는 방법을 알려 주었고, 팀원이 KPI 화면을 만들었습니다.</p>
  <p class="note-lead">통합 대시보드에서는 이 버튼으로 연결했습니다. 팀원의 작업이라 화면은 여기에 싣지 않았습니다.</p>`};
MODALS.cash={title:'시재 관리',body:()=>`
  <p class="note-lead"><mark>다른 담당자가 만든 대시보드입니다.</mark><br>통합 대시보드에서는 이 버튼으로 연결했습니다. 제 작업이 아니라서 화면은 여기에 싣지 않았습니다.</p>`};

/* ════════ 화면 열기: 주소에 #hr 처럼 남아서 뒤로 가기와 바로 가기 링크가 된다 ════════ */
const viewer=$('#viewer'), vBody=$('#vBody'), vWait=$('#vWait');
let opener=null;
function render(){
  const s=SCREENS[location.hash.slice(1)];
  const old=$('iframe',vBody); if(old) old.remove();
  if(!s){
    if(viewer.classList.contains('on')){ viewer.classList.remove('on'); document.body.style.overflow=''; if(opener) opener.focus({preventScroll:true}); opener=null; }
    return;
  }
  closeModal();
  $('#vName').textContent=s[1]; $('#vDesc').textContent=s[2];
  const f=document.createElement('iframe');
  f.title=s[1]; f.src=s[0]; f.setAttribute('sandbox','allow-scripts allow-same-origin allow-modals allow-popups');
  vWait.hidden=false; f.addEventListener('load',()=>{ vWait.hidden=true; });
  vBody.appendChild(f);
  viewer.classList.add('on'); document.body.style.overflow='hidden';
  $('#vBack').focus({preventScroll:true});
}
function closeScreen(){ history.pushState('',document.title,location.pathname+location.search); render(); }
$('#vBack').addEventListener('click',closeScreen);
window.addEventListener('hashchange',render);
window.addEventListener('popstate',render);
$$('[data-screen]').forEach(b=>b.addEventListener('click',()=>{ opener=b; location.hash=b.dataset.screen; }));
$$('a.shot').forEach(a=>a.addEventListener('click',()=>{ opener=a; }));

/* ════════ 팝업 ════════ */
let modalOpener=null;
function openModal(key,from){
  const m=MODALS[key]; if(!m) return;
  modalOpener=from||null;
  $('#mTitle').textContent=m.title;
  $('#mBody').innerHTML=m.body(); $('#mBody').scrollTop=0;
  $('#mFoot').innerHTML=m.foot||'<button class="km-btn" data-close>닫기</button>';
  $('#mask').classList.add('on');
  $$('[data-close]',$('#mask')).forEach(b=>b.addEventListener('click',closeModal));
  if(m.wire) m.wire();
  const first=$('#mBody input,#mBody select')||$('#mClose'); first.focus({preventScroll:true});
}
function closeModal(){
  if(!$('#mask').classList.contains('on')) return;
  $('#mask').classList.remove('on'); $('#mBody').innerHTML='';
  if(modalOpener) modalOpener.focus({preventScroll:true}); modalOpener=null;
}
$('#mClose').addEventListener('click',closeModal);
$('#mask').addEventListener('click',e=>{ if(e.target===$('#mask')) closeModal(); });
$$('[data-modal]').forEach(b=>b.addEventListener('click',()=>openModal(b.dataset.modal,b)));

document.addEventListener('keydown',e=>{
  const typing=/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement&&document.activeElement.tagName||'');
  if(e.key==='Escape'){ if($('#mask').classList.contains('on')) closeModal(); else if(viewer.classList.contains('on')) closeScreen(); }
  else if(!viewer.classList.contains('on')&&!typing&&(e.key==='/'||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'))){ e.preventDefault(); openModal('search',$('#btn-main-search')); }
});
render();
