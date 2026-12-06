/**
 * KAIST ITM 동문회 앱 — 경조사 등록 + 사진 올리기
 * 동문회 앱 게시판 구글 시트에서 [확장 프로그램 → Apps Script]에 이 코드를 통째로 붙여넣고
 * [배포 → 새 배포 → 웹 앱]으로 배포하세요. (실행: 나, 액세스: 모든 사용자)
 *
 * '경조사' 탭 1행: 날짜 | 구분 | 제목 | 내용 | 작성자 | 게시 | 등록시각
 * '사진'   탭 1행: 날짜 | 사진ID | 게시 | 등록시각   (올린 사람은 기록하지 않음)
 * 사진 파일은 내 드라이브의 'ITM 동문회 앱 사진' 폴더에 저장됩니다.
 */
const EVENT_SHEET = '경조사';
const PHOTO_SHEET = '사진';
const PHOTO_FOLDER = 'ITM 동문회 앱 사진';
const MAX_PHOTO_BYTES = 8 * 1024 * 1024;   // 사진 1장 최대 8MB

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.action === 'photo') return savePhoto_(d);
  return saveEvent_(d);
}

function clean_(v, n) {
  v = String(v || '').slice(0, n).trim();
  return /^[=+\-@]/.test(v) ? "'" + v : v;   // 수식 삽입 방지
}

function dateOr_(s) {
  return /^\d{4}-\d{2}-\d{2}$/.test(s || '')
    ? s
    : Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd');
}

function saveEvent_(d) {
  const tag = ['축하', '부고', '기타'].indexOf(d.tag) >= 0 ? d.tag : '기타';
  const title = clean_(d.title, 60);
  const author = clean_(d.author, 30);
  if (!title || !author) return out_({ ok: false });
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    SpreadsheetApp.getActiveSpreadsheet().getSheetByName(EVENT_SHEET)
      .appendRow(["'" + dateOr_(d.date), tag, title, clean_(d.body, 1000), author, 'Y', new Date()]);
  } finally {
    lock.releaseLock();
  }
  return out_({ ok: true });
}

function savePhoto_(d) {
  if (!d.data) return out_({ ok: false });
  const bytes = Utilities.base64Decode(d.data);
  if (bytes.length > MAX_PHOTO_BYTES) return out_({ ok: false, error: 'too_big' });

  const date = dateOr_(d.date);
  const name = date + '_' + Utilities.formatDate(new Date(), 'Asia/Seoul', 'HHmmss') + '_' +
    Math.random().toString(36).slice(2, 6) + '.jpg';
  const file = folder_().createFile(Utilities.newBlob(bytes, 'image/jpeg', name));
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    SpreadsheetApp.getActiveSpreadsheet().getSheetByName(PHOTO_SHEET)
      .appendRow(["'" + date, file.getId(), 'Y', new Date()]);
  } finally {
    lock.releaseLock();
  }
  return out_({ ok: true, id: file.getId() });
}

function folder_() {
  const it = DriveApp.getFoldersByName(PHOTO_FOLDER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(PHOTO_FOLDER);
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
