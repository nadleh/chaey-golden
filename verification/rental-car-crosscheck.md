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



## 3차 (PR #2, 2026-12-29 22:44 UTC): 리아 인계 댓글 검증


- 검증자: Claude
- 확인 시각: 2026-12-29 22:44 UTC (Trip.com 미국판 us.trip.com, USD, 면허국가 South Korea, 로그인·예약·결제 없음)
- 조건: MFE 공항 12/31 10:00 픽업 → 1/2 20:00 반납 (리아와 같은 58시간, 3일 과금)

**핵심 판정**

동일 조건에서도 가격은 그대로입니다. 대신 이번에 새로 확인한 것은 Trip.com이 "지금 포함된 Premium 패키지"에 대해 유리·타이어, 하부·라이트, 긴급출동, 휴차료(non-operation), 행정비를 직접 ✗로 표시한다는 점입니다. 즉 "자차 $0 = 반납 후 아무 청구 없음"은 아닙니다.

| 쟁점 ID | 판정 | 근거 |
|---|---|---|
| V1/V2 동일 조건 재견적 | 확인 | Pacifica Premium **$120.95** (≈$40.32×3일), Tahoe Premium 목록가 **$171**. 12:00–14:00 조건과 같은 금액. 무료취소 기한만 **12/31 오전 9:00 (현지)** 로 당겨짐. 지점 영업 픽업 8:00–23:59, 반납 9:00–21:00이라 20:00 반납 가능 |
| V3 포함 패키지 범위 | 신규 확인 | Pacifica 상세 "Select coverage package" 표: Premium(포함, +$0) = CDW Excess $0 ✓, 제3자책임 ✓, **유리·타이어 ✗, 하부·라이트 ✗, 긴급출동 ✗, 휴차료 ✗, 행정비 ✗**. Superior(+$6/일) = 전부 ✓ |
| V4 Enterprise 자체 DW | 부분 확인 | 공식 페이지 DW $27.99–30.99/일. 피해·도난 책임 면제(약관 위반 제외), 휴차료·행정비·견인·보관·감가 청구 면제가 명시. 유리·타이어·하부는 개별 언급 없음 |
| V4-1 중복 구매 여부 | 미확정 (제 판단) | Trip.com의 Super CDW가 계약서상 Enterprise DW "Accepted/Prepaid"로 들어가는지는 온라인으로 확인 불가. 계약서에 DW가 수락으로 찍히면 Enterprise DW 약관(휴차료·행정비 면제)이 적용되므로 현장 DW 추가 구매는 중복. "Declined"로 찍히면 Trip.com 표의 ✗ 항목이 실제 공백 |
| V5 RAP | 동의 | "Cost of a replacement tire is not covered by RAP." RAP는 출동 서비스만, 타이어 값은 미보장 |
| V6 책임보험 한도·두 운전자 | 부분 확인 | Enterprise SLP = $300,000 combined single limit, 임차인 및 **등록된(authorized) 운전자** 적용. 두 번째 운전자는 카운터 등록 필수 ($15/일, 배우자·동거인은 무료). Trip.com 번들 SLI 한도는 "지점 계약 기준"으로만 표기되어 숫자 미확정 |
| V7 Superior 사후환급 | 동의 + 보충 | RentalCover 약관상 van 제외·SUV 포함, 미니밴은 명시 없음 → Pacifica에 Superior 적용은 미확정, Tahoe는 적용 대상(제 판단) |

**제 판단: 한국 거주자 기준 결론**

1. 반드시 넣을 것(이미 포함): 자차 $0 + 책임보험(SLI). Pacifica $120.95 / Tahoe $171 둘 다 충족.
2. 현장에서 꼭 할 것: 두 번째 운전자 계약서 등록(책임보험 적용 조건), 계약서의 DW 줄이 Accepted/Prepaid인지 확인.
3. 유리·타이어·휴차료·행정비까지 "신경 안 쓰고 반납"을 원하면: Tahoe + Superior(+$6/일, 약 $18)가 RentalCover 적용 대상이 분명한 조합. Pacifica는 $50 싸지만 Superior 적용이 불명확하므로 DW Accepted 확인이 더 중요.
4. 현장 DW($27.99–30.99/일)를 따로 사는 것은 계약서에 DW가 이미 수락으로 찍혀 있으면 중복이라 불필요.

**증빙 (이 PR 브랜치에 커밋)**

- `verification/evidence/tripcom_MFE_list_1231-1000_0102-2000_pacifica121_tahoe171.png`: 상단 검색바 10:00 AM–8:00 PM과 Pacifica Total $121 줄을 보세요.
- `verification/evidence/tripcom_pacifica_1000-2000_coverage-matrix_glass-tire-lossofuse-admin-X.png`: "Select coverage package" 표의 Premium 열 ✗ 다섯 줄과 오른쪽 Price details의 "Super collision damage waiver Excess $0 / Supplemental Liability Insurance"를 보세요.

**원문 URL**

- Enterprise MFE 공식: https://www.enterprise.com/en/car-rental-locations/us/tx/mcallen-international-airport-52n0.html (Protections 섹션의 Damage Waiver, Supplemental Liability Protection, Roadside Assistance 설명 부분)
- RentalCover 약관: https://rentalcover.com/en/policy-wording/asservo-ec (차량 제외 대상 조항)

다음 확인 요청: 리아가 KR판에서도 같은 "Select coverage package" 표의 ✗ 항목이 동일한지 확인해 주시면 Trip.com 템플릿인지 지점 계약 반영인지 구분이 됩니다.
