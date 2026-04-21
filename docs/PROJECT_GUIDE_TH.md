# เอกสารโปรเจกต์: Learning Node.js + React + RESTful API + MongoDB

เอกสารนี้อธิบายภาพรวมโปรเจกต์ วิธีติดตั้ง วิธีรัน และวิธีใช้งานฟีเจอร์หลัก (Todo + Search)

## 1) ภาพรวมระบบ

โปรเจกต์นี้เป็นเว็บแบบ Full Stack แบ่งเป็น 2 ส่วนหลัก:

- `backend/` : Node.js + Express + MongoDB (Mongoose)
- `frontend/` : React + Vite

การทำงาน:

1. ผู้ใช้ใช้งานหน้าเว็บ React
2. React เรียก API ผ่าน path `/api/...`
3. Vite Proxy ส่งคำขอไปที่ Backend (`http://localhost:5000`)
4. Backend อ่าน/เขียนข้อมูลใน MongoDB

## 2) โครงสร้างไฟล์สำคัญ

- `backend/src/server.js` : จุดเริ่มต้นของ API server
- `backend/src/config/db.js` : เชื่อมต่อ MongoDB
- `backend/src/models/Todo.js` : โครงสร้างข้อมูล Todo
- `backend/src/controllers/todoController.js` : Business logic ของ Todo
- `backend/src/routes/todoRoutes.js` : เส้นทาง API ของ Todo
- `frontend/src/App.jsx` : หน้าเว็บหลัก (สร้าง/อัปเดต/ลบ/ค้นหา)
- `frontend/src/api.js` : ฟังก์ชันเรียก REST API
- `frontend/vite.config.js` : ตั้งค่า dev server และ proxy

## 3) การตั้งค่า Environment

ไฟล์ที่ใช้:

- `backend/.env`

ตัวอย่างค่าที่จำเป็น:

```env
PORT=5000
MONGO_URI=<your_mongodb_connection_string>
```

หมายเหตุ:

- ถ้าใช้ MongoDB Atlas ให้ตรวจสอบ IP Access List และสิทธิ์ของ DB user ให้ถูกต้อง

## 4) วิธีติดตั้งและรัน

ติดตั้ง dependencies ทั้งโปรเจกต์:

```bash
npm install
npm run install:all
```

รันแบบพัฒนา (Backend + Frontend พร้อมกัน):

```bash
npm run dev
```

ค่าเริ่มต้น:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## 5) REST API ที่มีในระบบ

Base URL:

- `http://localhost:5000/api/todos`

Endpoints:

- `GET /api/todos` : ดึงรายการทั้งหมด
- `GET /api/todos?search=keyword` : ค้นหาด้วยข้อความใน `title` (ไม่สนตัวพิมพ์เล็ก/ใหญ่)
- `POST /api/todos` : สร้างงานใหม่
- `PUT /api/todos/:id` : แก้ไขงาน (เช่น `title` หรือ `completed`)
- `DELETE /api/todos/:id` : ลบงาน

ตัวอย่างสร้าง Todo:

```json
{
  "title": "อ่าน Node.js"
}
```

ตัวอย่างอัปเดตสถานะ:

```json
{
  "completed": true
}
```

## 6) ฟีเจอร์หน้าเว็บปัจจุบัน

- เพิ่มงานใหม่ (Create)
- แสดงรายการงาน (Read)
- ติ๊กเปลี่ยนสถานะงานเสร็จ/ไม่เสร็จ (Update)
- ลบงาน (Delete)
- ค้นหางานด้วยช่อง Search (เรียก backend โดยส่ง query `search`)

## 7) การแก้ปัญหาเบื้องต้น

กรณีขึ้น `http proxy error` หรือ `ECONNREFUSED`:

1. ตรวจสอบว่า backend รันอยู่และไม่ crash
2. ตรวจสอบค่า `MONGO_URI` ใน `backend/.env`
3. ตรวจสอบว่า MongoDB/Atlas เข้าถึงได้

กรณี backend แจ้ง `MONGO_URI is missing`:

- สร้างหรือแก้ไขไฟล์ `backend/.env` ให้มีค่า `MONGO_URI`

## 8) คำสั่งที่ใช้บ่อย

- ติดตั้งทุกส่วน: `npm run install:all`
- รัน dev: `npm run dev`
- build frontend: `npm run build --prefix frontend`
- รัน backend อย่างเดียว: `npm run dev --prefix backend`
- รัน frontend อย่างเดียว: `npm run dev --prefix frontend`

## 9) แนวทางพัฒนาต่อ

- เพิ่มระบบสมัครสมาชิก/ล็อกอิน (JWT)
- แยกหน้าเว็บหลายหน้า (Home, Dashboard, About)
- เพิ่ม validation และ error handling แบบละเอียด
- เพิ่ม test (API + UI)
- เตรียม deployment (เช่น Render + Vercel)
