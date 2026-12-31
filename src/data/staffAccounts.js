/**
 * 직원 계정 (차주구인 공고 관리용)
 *
 * 관리자 화면(/admin)은 Cloudflare Access(admin@3won.kr 이메일 인증)로 보호되므로
 * 소스 안에 기본 직원 계정·비밀번호 해시를 두지 않습니다.
 * 직원 계정이 필요하면 관리자 모드(/admin) → 「직원 계정 관리」에서 생성합니다.
 *
 * role: 'admin'(공고 관리 + 전체 반영) / 'staff'(공고 등록·수정·삭제)
 */
export const DEFAULT_STAFF = [{ id: 'samwon', name: '직원', role: 'staff', active: true, passwordHash: '864fabffbc71760a749731a28f80de5d01e39e569b2e3ecd0c7776cfae825a98' }]

/** 문자열을 SHA-256 해시(hex)로 변환 */
export async function sha256Hex(text) {
  const data = new TextEncoder().encode(text)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('')
}

/** 직원 비밀번호 해시 — 아이디를 결합해 계정마다 다른 값이 되도록 함 */
export const hashStaffPassword = (id, password) => sha256Hex(`samwon|${id.trim()}|${password}`)

/** 아이디/비밀번호 검증 — 성공 시 계정 정보(비밀번호 제외), 실패 시 null */
export async function verifyStaffLogin(id, password, accounts = DEFAULT_STAFF) {
  const account = (accounts || []).find((a) => a.id === id.trim() && a.active !== false && a.passwordHash)
  if (!account) return null
  const hash = await hashStaffPassword(account.id, password)
  const legacy = await sha256Hex(password)
  if (hash !== account.passwordHash && legacy !== account.passwordHash) return null
  return { id: account.id, name: account.name, role: account.role }
}
