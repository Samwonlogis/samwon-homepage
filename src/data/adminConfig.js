/**
 * 관리자 화면 설정
 * /admin 접근은 Cloudflare Access(admin@3won.kr 이메일 인증)로 보호되므로
 * 소스 안에 관리자 비밀번호 해시를 두지 않습니다.
 */
export const adminConfig = {
  sessionKey: 'samwon_admin_session',
}
