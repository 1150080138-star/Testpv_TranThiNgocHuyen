
## Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js (≥ 20) |
| Language | TypeScript 5 |
| Framework | Express 5 |
| Validation | Zod 4 |
| Test runner | Vitest 4 |
| Dev server | ts-node-dev |

---

## Timezone & Date Convention

- **Timezone**: `Asia/Ho_Chi_Minh` (UTC +7)
- **Date format**: `YYYY-MM-DD` for all input and output.
- Internally, dates are processed as **UTC midnight** (`Date.UTC(y, m, d)`) to avoid DST ambiguity.  
  "2026-01-01" → `Date.UTC(2026, 0, 1)` → consistent across environments.
- **Weekday convention**: `0 = Monday, 1 = Tuesday, …, 6 = Sunday`  
  (matches the spec: Thứ Ba = 1, Thứ Năm = 3).
- **Holiday ranges** are **inclusive** at both ends (start date and end date count as holidays).

---

## Cách chạy local

### 1. Install dependencies

```bash
npm install
```

### 2. Start dev server (hot-reload)

```bash
npm run dev
# Server sẽ chạy tại http://localhost:3000
```

### 3. Build & start production

```bash
npm run build
npm start
```

### 4. Run tests

```bash
npm test
```

---

## Cấu trúc thư mục

```
backend-test/
├── src/
│   ├── app.ts                       # Express app + server entry
│   ├── controllers/
│   │   ├── schedule.controller.ts   # HTTP handler – POST /schedule/generate
│   │   └── invoice.controller.ts    # HTTP handler – POST /invoice/calc
│   ├── services/
│   │   ├── schedule.service.ts      # Business logic – lịch học
│   │   └── invoice.service.ts       # Business logic – học phí
│   ├── validators/
│   │   ├── schedule.validator.ts    # Zod schema cho schedule request
│   │   └── invoice.validator.ts     # Zod schema cho invoice request
│   ├── routes/
│   │   ├── schedule.routes.ts
│   │   └── invoice.routes.ts
│   ├── middlewares/
│   │   └── error.middleware.ts      # Global error handler (500)
│   └── utils/
│       ├── date.utils.ts            # parseDate, formatDate, getWeekday, …
│       └── error.utils.ts           # formatZodErrors
├── tests/
│   ├── schedule.test.ts             # ≥ 8 test cases cho generateSchedule
│   └── invoice.test.ts              # ≥ 12 test cases cho calcInvoice
├── docs/
│   ├── erd.md                       # ERD (Mermaid) + design notes
│   └── api-list.md                  # 16 endpoints được thiết kế
├── package.json
├── tsconfig.json
├── vitest.config.ts
└── README.md
```

---

## API Endpoints

### `POST /schedule/generate`

Tạo lịch học cho một khóa.

**Request**
```json
{
  "startDate": "2026-01-01",
  "totalClasses": 16,
  "classWeekdays": [1, 3],
  "holidays": ["2026-04-30", "2026-05-01"],
  "holidayRanges": [["2026-01-26", "2026-02-05"]]
}
```

**Response 200**
```json
{
  "endDate": "2026-03-10",
  "fullSchedule": [
    "2026-01-01", "2026-01-06", "2026-01-08",
    "2026-01-13", "2026-01-15", "2026-01-20",
    "2026-01-22", "2026-02-10", "2026-02-12",
    "2026-02-17", "2026-02-19", "2026-02-24",
    "2026-02-26", "2026-03-03", "2026-03-05",
    "2026-03-10"
  ]
}
```

**curl**
```bash
curl -s -X POST http://localhost:3000/schedule/generate \
  -H "Content-Type: application/json" \
  -d '{
    "startDate": "2026-01-01",
    "totalClasses": 16,
    "classWeekdays": [1, 3],
    "holidays": ["2026-04-30", "2026-05-01"],
    "holidayRanges": [["2026-01-26", "2026-02-05"]]
  }'
```

---

### `POST /invoice/calc`

Tính học phí theo gói + khuyến mãi + hoàn tiền.

**Request**
```json
{
  "courseType": "MONTHLY",
  "basePrice": 1500000,
  "months": 2,
  "promoCode": "SAVE10",
  "canceledClasses": 1,
  "refundPerClass": 40000
}
```

**Response 200**
```json
{
  "subtotal": 3000000,
  "discount": 300000,
  "refund": 40000,
  "total": 2660000
}
```

**curl**
```bash
curl -s -X POST http://localhost:3000/invoice/calc \
  -H "Content-Type: application/json" \
  -d '{
    "courseType": "MONTHLY",
    "basePrice": 1500000,
    "months": 2,
    "promoCode": "SAVE10",
    "canceledClasses": 1,
    "refundPerClass": 40000
  }'
```

---

## Error Format

Validation error (HTTP 400):
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input",
    "details": [
      { "field": "months", "reason": "must be between 1 and 3" }
    ]
  }
}
```

Server error (HTTP 500):
```json
{
  "error": {
    "code": "INTERNAL_SERVER_ERROR",
    "message": "An unexpected error occurred. Please try again later."
  }
}
```

---

## Business Rules (tóm tắt)

### Schedule Generator
- `classWeekdays` tự động normalize: loại duplicate + sắp xếp tăng dần.
- Ngày học **bị bỏ qua** nếu: nằm trong `holidays` **HOẶC** nằm trong bất kỳ `holidayRanges` nào (inclusive cả hai đầu).
- Quét tuần tự từ `startDate` cho đến khi đủ `totalClasses` buổi hợp lệ.

### Invoice Calculator
- `MONTHLY`: `subtotal = basePrice × months`, `months ∈ [1, 3]`.
- `FULL_COURSE`: `subtotal = basePrice`.
- `SAVE10`: `discount = floor(0.10 × subtotal)`.
- `FLAT50K`: `discount = 50,000` (không vượt subtotal).
- `refund = canceledClasses × refundPerClass`.
- `total = max(0, subtotal − discount − refund)`.
