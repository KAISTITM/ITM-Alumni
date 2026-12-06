/* ================= KAIST ITM 동문회 앱 설정 =================
   이 파일만 고치면 됩니다. (GitHub에서 연필 아이콘으로 바로 수정 가능)
   ① SHEET_ID  : 구글 시트 주소의 /d/ 와 /edit 사이 값
   ② SCRIPT_URL: 경조사 등록용 Apps Script 웹앱 주소 (…/exec 로 끝남)
   따옴표 안에만 붙여넣으세요. 비워두면 아래 예시 글이 표시됩니다. */

var SHEET_ID = "1UGU8XvaMfFYjwCoSJdVrzyAqhhq9iU1pT5HPevaIVzg";
var SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyf32FyyQ3VjSKN-lmiMOu7AS9kaZeSsuw3ouIqAcALdIy3AkC9WPda1S0Mke9069zX/exec";

/* 구글 시트 탭 이름 (시트와 똑같아야 함) */
var TAB = {notice:"공지", event:"경조사", photo:"사진"};

/* 시트 연결 전 임시로 보이는 예시 글 */
var NOTICES = [
  {date:"2026-12-06", tag:"안내", title:"[예시] 동문회 앱 오픈 안내", body:"구글 시트가 연결되면 이 예시 글 대신 시트의 공지가 표시됩니다."}
];
var EVENTS = [
  {date:"", tag:"축하", title:"[예시] 경조사 등록 방법", body:"오른쪽 위 + 버튼으로 동문 누구나 축하·부고 소식을 바로 등록할 수 있습니다."}
];
