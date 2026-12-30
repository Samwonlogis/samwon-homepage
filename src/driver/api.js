/**
 * 차주 전용 포털 API 어댑터
 * - company.driverApi(관리자 모드에서 입력)에 API 기본 주소가 있으면 실제 서버를 호출합니다. 명세: docs/DRIVER_API.md
 * - 비어 있으면 조회 기능을 제공하지 않고 기존 차주정보 화면으로 안내합니다.
 * - 토큰은 '기억하기' 선택 시 localStorage, 아니면 sessionStorage 에 보관합니다.
 */

const KEY = 'samwon_driver_session'
let base = ''
export const configure = (apiBase) => { base = (apiBase || '').replace(/\/$/, '') }
export const isDemo = () => !base

const store = () => (localStorage.getItem(KEY) ? localStorage : sessionStorage)
export const getSession = () => { try { const s = store().getItem(KEY); return s ? JSON.parse(s) : null } catch { return null } }
const setSession = (s, remember) => { clearSession(); (remember ? localStorage : sessionStorage).setItem(KEY, JSON.stringify(s)) }
export const clearSession = () => { localStorage.removeItem(KEY); sessionStorage.removeItem(KEY) }

async function call(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' }
  const s = getSession(); if (auth && s?.token) headers.Authorization = `Bearer ${s.token}`
  const res = await fetch(base + path, { method, headers, body: body ? JSON.stringify(body) : undefined })
  if (res.status === 401) { clearSession(); throw Object.assign(new Error('로그인이 만료되었습니다. 다시 로그인해 주십시오.'), { code: 401 }) }
  const j = await res.json().catch(() => ({}))
  if (!res.ok || j.ok === false) throw new Error(j.message || '요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주십시오.')
  return j.data ?? j
}
const wait = (ms) => new Promise(r => setTimeout(r, ms))

export async function login(vehicleNo, password, remember) {
  const vno = vehicleNo.replace(/\s+/g, '')
  if (isDemo()) throw new Error('운송료 조회는 기존 차주정보 화면(www.3won.kr)을 이용해 주세요. 조회 문의 1600-3173')
  const d = await call('/auth/login', { method: 'POST', body: { vehicleNo: vno, password }, auth: false })
  setSession({ token: d.token, driver: d.driver, at: Date.now() }, remember); return d.driver
}
export async function logout() { if (!isDemo()) { try { await call('/auth/logout', { method: 'POST' }) } catch {} } clearSession() }

/** 운송료내역서 월별 목록 — { items:[{month,payDate,client,fare,vat,deductions,net}], page, pages, total } */
export async function getStatementList(page = 1, per = 10) {
  return call(`/statements?page=${page}&per=${per}`)
}
/** 월 운송비 내역서 상세 */
export async function getStatement(month) { return call(`/statements/${month}`) }

/** 보험·할부·공과금 */

export async function getInsurance() { return call('/insurance') }
export async function getPosts({ category = '', page = 1, q = '', per = 10 } = {}) {
  const qs = new URLSearchParams({ ...(category && { category }), page, per, ...(q && { q }) })
  return call(`/board?${qs}`)
}
export async function getPost(id) { return call(`/board/${id}`) }
/** 운행 전 일상점검 결과 전송 — 연동 전(데모)에는 기기 내 보관만 */
export async function submitChecklist(payload) { if (isDemo()) { await wait(100); return { ok: true, local: true } } const d = getSession()?.driver; return call('/checklist', { method: 'POST', body: { vehicleNo: d?.vehicleNo, ...payload } }) }
export async function changePassword(current, next) { if (isDemo()) { await wait(300); return { ok: true } } return call('/auth/password', { method: 'POST', body: { current, next } }) }

export const won = (n) => (n == null ? '-' : `${Number(n).toLocaleString('ko-KR')}원`)
export const fmtMonth = (ym) => { const [y, m] = ym.split('-'); return `${y}년 ${Number(m)}월` }
export const fmtDate = (s) => (s ? s.replace(/-/g, '.') : '-')
