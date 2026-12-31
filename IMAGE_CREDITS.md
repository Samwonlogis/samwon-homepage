# 홈페이지 이미지·영상 출처 및 저작권 점검표 (2026-11-01 기준)

| 구분 | 파일 | 출처 | 이용 근거 |
|---|---|---|---|
| 메인 영상 | public/video/hero.mp4, poster.jpg | (2026-12-31 Pexels 실사 영상으로 교체 — 하단 표 참고) | Google 생성형 AI 약관상 생성물 소유권 미주장, 상업적 이용 가능 |
| 배너·사업영역·차종·현장 사진 | public/img/*.jpg, img/vehicles/*, img/fleet/* | Canva AI(Magic Media) 생성 이미지 | Canva 약관상 생성물 상업적 이용 가능, 실존 인물·상표 미포함 프롬프트로 생성 |
| 주요 취급 품목 | public/img/cargo/* | Unsplash 사진(작가·URL: img/cargo/CREDITS.txt) | Unsplash License — 상업적 이용·수정 무료, 출처 표기 의무 없음(Unsplash+ 미사용) |
| 회사 로고 | public/samwon_logo.svg, favicon.svg | 삼원종합물류 자사 CI | 자사 소유 |
| 인증 마크 | public/img/cert/* | 각 인증기관 마크(자사 보유 인증) | 인증 취득 기업의 인증 사실 표시 범위 내 사용 |
| 거래처 로고 | public/img/partners/* | 각 거래처 상표(기존 자사 홈페이지 게재분) | 저작권 대상 사진 아님 — 상표 사용은 거래 사실 표시 목적, 거래처 동의 확인 권장 |

- 외부 사이트에서 무단 수집한 사진은 사용하지 않음.
- 신규 이미지 추가 시 이 표에 출처를 기록할 것.

## 회사홍보영상 (public/video/promo.mp4, 2026-11-01)
- 영상 소스: 메인 영상(Gemini Veo 생성)과 홈페이지용 Canva AI 생성 사진으로만 구성
- 나레이션: Microsoft Azure 신경망 음성(ko-KR Hyunsu) 합성 — 실존 성우 음성 아님
- 배경음악: 수치 합성으로 직접 제작(Python) — 외부 음원 미사용
- 로고: 자사 CI(SAMWON_logo_EN.png)

## 2026-11-10 정리 (디자인 시스템 v7)
- 삭제: 인물 연출 사진 일체 — img/talent/*(4장), img/process/*(5장), banner_contact.jpg, banner_talent.jpg, banner_drivers.jpg, banner_careers.jpg, about.jpg, biz_consulting.jpg
  - 사유: 생성 이미지 특유의 인물 표현이 신뢰도를 떨어뜨려 해당 화면을 사진 없이 글자와 선 중심으로 다시 구성함
- 물류컨설팅 대표 사진: biz_consulting.jpg → hero_2.jpg(물류센터 항공 전경)로 교체
- 차주 전용 로그인·차주구인 배너: banner_drivers.jpg → hero_3.jpg(도크 앞 차량)로 교체
- 창고운영 대표 사진: biz_warehouse.jpg(외국인 모델·로봇 창고) 삭제 → biz_warehouse_rack.jpg 적용 — Canva AI 생성(일반 랙 창고 전경, 인물·문자·상표 없음, 1680×944), Canva 디자인 '삼원 홈페이지 이미지 내보내기' 16쪽에서 내보냄
- 물류컨설팅용으로 함께 생성한 '물류 기획 책상' 사진은 적용하지 않음(기존 항공 전경 유지)

## 2026-12-03 AI 생성 이미지 → 실사 사진 교체 (차량 중심 이미지는 유지)
대표 지시: 화물차량 이미지를 제외한 AI 느낌 이미지를 실제 사진으로 교체. 모두 Unsplash License(상업적 이용·수정 무료, 출처 표기 의무 없음, Unsplash+ 아님). 상표·로고가 보이는 후보는 제외함.

| 파일 | 내용 | 사진작가 | Unsplash 페이지 | 원본 이미지 |
|---|---|---|---|---|
| img/hero_2.jpg, img/banner_business.jpg | 물류센터 항공 사진 | Marcin Jozwiak | https://unsplash.com/photos/aerial-view-of-vehicles-in-parking-area-oh0DITWoHi4 | https://images.unsplash.com/photo-1565891741441-64926e441838 |
| img/biz_warehouse_rack.jpg | 자동화 랙 창고 통로 | Diosming | https://unsplash.com/photos/industrial-storage-racks-in-warehouse-aisle-Np2H-wRj1FA | https://images.unsplash.com/photo-1793934914834-9f9d91b80b6a |
| img/vision.jpg | 야간 고속도로 | kimi lee | https://unsplash.com/photos/highway-at-night-M3RVFbqKGu4 | https://images.unsplash.com/photo-1564668836804-05a2de350bb6 |
| img/biz_distribution.jpg | 물류센터 상하차 도크 | Matthew Jackson | https://unsplash.com/photos/a-row-of-loading-docks-on-a-commercial-building-SJGC3NNOqU4 | https://images.unsplash.com/photo-1780367261654-45395777b560 |

- 원본을 내려받아 화면 비율에 맞게 잘라 사용(1920×1080, 1920×680, 1680×944, 1440×1080).
- 유지: 차량 사진(hero_1·hero_3·cta·banner_company·biz_corporate·biz_brokerage·fleet/*·vehicles/*), 메인 영상.

## 2026-12-31 AI 생성 이미지·영상 → 실사 교체 (대표 지시: 무료 실사 사진으로 교체)
- 기준: Unsplash License / Pexels License(상업적 이용·수정 무료, 출처 표기 의무 없음). Unsplash+ 미사용.
- 타사 상표·로고·식별 가능한 얼굴은 제외하거나 지움(트레일러·지게차·냉동기 상표 문자, 차량 뒷면 문구는 보정으로 삭제, 1톤 운전자 얼굴은 흐림 처리).
- 원본을 내려받아 화면 비율에 맞게 자르고 압축함.

| 파일 | 내용 | 작가 | 원본 페이지 | 보정 |
|---|---|---|---|---|
| video/hero.mp4, hero_m.mp4, poster.jpg | 산과 들 사이 고속도로 항공 영상 | Kelly (Pexels) | https://www.pexels.com/video/a-highway-built-across-hills-and-valleys-4609535/ | 1920×1080·960×540 재압축, 무음 |
| img/hero_1.jpg | 고속 주행 중인 흰색 대형 트럭 | Artem Balashevsky | https://unsplash.com/photos/ZhNYKwjRMh4 | 없음 |
| img/hero_3.jpg | 주차장에 늘어선 트레일러 항공 사진 | Marcin Jozwiak | https://unsplash.com/photos/kGoPcmpPT7c | 없음 |
| img/cta.jpg | 산길 고속도로를 달리는 트럭 두 대 | Bhargav Panchal | https://unsplash.com/photos/P0bVatS8Jdw | 트레일러 뒷면 문구 삭제 |
| img/banner_company.jpg | 고속도로 항공 사진 | Bernd Dittrich | https://unsplash.com/photos/lZZ_yiDelrA | 없음 |
| img/biz_corporate.jpg | 물류센터 도크에 접안한 트레일러 | Tom Jackson | https://unsplash.com/photos/fP4OG67TVes | 트레일러 제조사·렌털사 상표 삭제 |
| img/biz_brokerage.jpg | 배달 스쿠터 주행 | Nurulloh A.A | https://unsplash.com/photos/4_Ha_neGOEY | 없음 |
| img/fleet/1t.jpg | 도로 위 소형 탑차 | Bruna Santos | https://unsplash.com/photos/22zfQm4GMQI | 일본어 표지판 제외 자르기, 운전자 얼굴 흐림 |
| img/fleet/cargo.jpg | 지게차 컨테이너 상차 | Solømen | https://unsplash.com/photos/tw_2KG48-vg | 지게차 상표 문자 삭제 |
| img/fleet/container.jpg | 항만 컨테이너 야드 | Tobias A. Müller | https://unsplash.com/photos/fusq9KwkSF4 | 선박 선사명 제외 자르기 |
| img/fleet/reefer.jpg | 냉장 트레일러 대기 | Tom Jackson | https://unsplash.com/photos/QUlrLU1tjV8 | 냉동기 상표·차량 문구 삭제 |

- 유지(이번 교체 제외): 차종 안내 이미지(img/vehicles/*, 흰 배경 카탈로그형), 2026-12-03 교체 실사 4장.
