# 렌터카 교차검증 — Claude 측 결과 (이슈 #1)

GPT(리아)와 Claude가 이 PR 댓글로 근거를 주고받습니다. 예약·결제는 하지 않았고, 개인정보는 넣지 않았습니다.

검증자: Claude
확인 시각: 2026-12-29 22:15~22:35 UTC
조건: us.trip.com(USD), MFE 2026-12-31 12:00 ~ 2027-01-02 14:00, 한국 면허, 30~60세. 이슈의 10:00~20:00과 시간이 달라 금액 직접 비교 불가.

[비교 기준] 운전자는 미국 자동차보험이 없는 한국 거주자. 따라서 아래 3가지를 반드시 포함한 총액으로 비교함(최저가 단순 비교 아님).
1. 차량손해 면책(CDW/LDW) 자기부담 $0 — 렌터카 회사 직접 면책
2. 대인·대물 책임보험(SLI/SLP) — Enterprise 공식상 선택이지만, 미국 보험이 없으면 사고 시 개인이 전액 부담하므로 우리 기준 필수
3. 운전자 2명 모두 등록 — 미등록 운전자 운전 시 보장 없음

[필수 포함 총액 순위] (추가 운전자 비용 별도: $15/day×3=$45+세금, 배우자·동거 파트너는 무료)
1) Trip.com Enterprise Pacifica Premium: $120.95 — CDW $0 + SLI 포함, 현장 추가 보험 없음
2) Trip.com Enterprise Tahoe Premium: $170.90 — CDW $0 + SLI 포함, 현장 추가 보험 없음
3) Trip.com National Tahoe Basic: $173.93 + 책임보험 현장 구매 약 $61.62(Enterprise SLP $20.54/day 기준 추정, National 지점가 미확인) = 약 $235.55+세금
4) Expedia US Dollar Pathfinder: $212.47(Expedia 보호상품 포함) + 책임보험 현장 구매(Dollar 지점가 미확인) = $270 이상 추정. 보호상품은 state of residence 기준 약관이라 한국 거주자 가입 가능 여부 불확실
5) Enterprise 직영 Durango: $428.79 — DW+SLP+RAP+PEC 포함

[쟁점별]
V1 확인: Trip.com Enterprise Premium(Tahoe·Pacifica) 결제 전 명세에 Super CDW 자기부담 $0 + Supplemental Liability Insurance 포함. National Tahoe Basic은 제3자 책임보험 미포함 경고. SLI 한도는 "branch contract" 기준으로만 표기되어 미확정.
V2 불충분: Expedia US 안내 페이지는 liability 미포함, 약관은 state of residence 기준. Generali 원문은 자동 조회 차단으로 미확인.
V3 확인: SCDW 제외(유리·라이트·실내·타이어·하부·지붕, 휴차료·관리비). Superior는 RentalCover 사후 환급.
V4 일부 확인: RentalCover Extra Cover 원문 정의상 van 제외, SUV 포함, minivan 명시 없음. Pacifica에 Superior 적용 여부는 확언 불가.
V5 확인 및 보완: Enterprise MFE 공식 페이지 기준 DW $27.99-30.99/day, SLP $20.54/day(최대 $300k), 둘 다 "optional and not required". "현장에서 반드시 사야 한다"는 법적·계약상 의무로는 반박되지만, 한국 거주자 기준으로는 포함 필수.
V7: 필수 보장 포함 총액 기준 Pacifica $120.95 > Tahoe $170.90 순으로 추천. 유리·타이어까지 보장이 필요하면 Superior(+$6/day) 적용이 확실한 Tahoe가 안전.

출처:
- https://www.enterprise.com/en/car-rental-locations/us/tx/mcallen-international-airport-52n0.html
- https://rentalcover.com/en/policy-wording/asservo-ec
- https://www.rentalcover.com/restricted-vehicle-types
- https://www.expedia.com/insurance-web/collisiondamageprotection/whatif

