# API Reference: Todo Service

เอกสารอ้างอิง REST API สำหรับระบบ Todo ของโปรเจกต์นี้

## Base Information

- Base URL (dev): `http://localhost:5000`
- Content-Type สำหรับการส่งข้อมูล: `application/json`
- Resource หลัก: `Todo`

ตัวอย่างโครงสร้าง `Todo`:

```json
{
  "_id": "6625f8c72f6f338e95f1a5c1",
  "title": "อ่าน React Hooks",
  "completed": false,
  "createdAt": "2026-04-21T07:15:03.901Z",
  "updatedAt": "2026-04-21T07:15:03.901Z",
  "__v": 0
}
```

---

## 1) Health Check

### `GET /api/health`

ใช้ตรวจสอบว่า API server ทำงานปกติ

#### Success Response

Status: `200 OK`

```json
{
  "status": "ok"
}
```

---

## 2) Get Todos

### `GET /api/todos`

ดึงรายการ Todo ทั้งหมด (เรียงจากใหม่ไปเก่า)

### `GET /api/todos?search=<keyword>`

ค้นหา Todo จาก `title` แบบไม่สนตัวพิมพ์เล็ก/ใหญ่

#### Query Parameters

- `search` (optional, string): คำค้นหา เช่น `node`, `react`

#### Success Response

Status: `200 OK`

```json
[
  {
    "_id": "6625f8c72f6f338e95f1a5c1",
    "title": "อ่าน React Hooks",
    "completed": false,
    "createdAt": "2026-04-21T07:15:03.901Z",
    "updatedAt": "2026-04-21T07:15:03.901Z",
    "__v": 0
  }
]
```

---

## 3) Create Todo

### `POST /api/todos`

สร้างงานใหม่

#### Request Body

```json
{
  "title": "อ่าน Node.js"
}
```

#### Validation

- `title` ต้องมีค่า และไม่เป็นค่าว่าง

#### Success Response

Status: `201 Created`

```json
{
  "_id": "6625f94e2f6f338e95f1a5c7",
  "title": "อ่าน Node.js",
  "completed": false,
  "createdAt": "2026-04-21T07:17:18.127Z",
  "updatedAt": "2026-04-21T07:17:18.127Z",
  "__v": 0
}
```

#### Error Response

Status: `400 Bad Request`

```json
{
  "message": "Title is required."
}
```

---

## 4) Update Todo

### `PUT /api/todos/:id`

อัปเดตงานตาม `id`

#### Path Parameters

- `id` (required, string): MongoDB ObjectId ของ Todo

#### Request Body (ตัวอย่าง)

อัปเดตชื่อ:

```json
{
  "title": "อ่าน Express.js เพิ่ม"
}
```

อัปเดตสถานะ:

```json
{
  "completed": true
}
```

อัปเดตพร้อมกัน:

```json
{
  "title": "อ่าน MongoDB Aggregation",
  "completed": false
}
```

#### Success Response

Status: `200 OK`

```json
{
  "_id": "6625f94e2f6f338e95f1a5c7",
  "title": "อ่าน Express.js เพิ่ม",
  "completed": true,
  "createdAt": "2026-04-21T07:17:18.127Z",
  "updatedAt": "2026-04-21T07:20:00.942Z",
  "__v": 0
}
```

#### Error Responses

ไม่พบข้อมูล:

Status: `404 Not Found`

```json
{
  "message": "Todo not found."
}
```

รูปแบบ `id` ไม่ถูกต้อง:

Status: `500 Internal Server Error` (จาก error middleware ปัจจุบัน)

```json
{
  "message": "Internal server error."
}
```

> หมายเหตุ: เวอร์ชันปัจจุบันยังไม่ได้แยก error ประเภท invalid ObjectId เป็น `400` โดยเฉพาะ

---

## 5) Delete Todo

### `DELETE /api/todos/:id`

ลบงานตาม `id`

#### Path Parameters

- `id` (required, string): MongoDB ObjectId ของ Todo

#### Success Response

Status: `204 No Content`

Response body: ไม่มี

#### Error Response

Status: `404 Not Found`

```json
{
  "message": "Todo not found."
}
```

---

## 6) Common Error Format

โดยทั่วไป API จะตอบกลับ error แบบ:

```json
{
  "message": "..."
}
```

ตัวอย่างข้อความที่พบบ่อย:

- `Title is required.`
- `Todo not found.`
- `Internal server error.`

---

## 7) Quick Test with cURL

สร้าง Todo:

```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"ฝึกทำ REST API\"}"
```

ดึงรายการทั้งหมด:

```bash
curl http://localhost:5000/api/todos
```

ค้นหา:

```bash
curl "http://localhost:5000/api/todos?search=REST"
```

อัปเดตสถานะ:

```bash
curl -X PUT http://localhost:5000/api/todos/<TODO_ID> \
  -H "Content-Type: application/json" \
  -d "{\"completed\":true}"
```

ลบ:

```bash
curl -X DELETE http://localhost:5000/api/todos/<TODO_ID>
```

---

## 8) Notes for Frontend Integration

- ฝั่งเว็บสามารถเรียกผ่าน `/api/todos` ได้เลยตอนรัน Vite dev server เพราะมี proxy ไป backend
- ฟีเจอร์ค้นหาใช้ query `search` และควร debounce ตอนพิมพ์เพื่อลดจำนวน request
