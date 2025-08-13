# การ Deploy บน Plesk สำหรับ doc.nozomi-th.com

## ขั้นตอนการ Deploy

### 1. ตั้งค่า Node.js Application ใน Plesk
1. เข้า Plesk Panel > Websites & Domains > doc.nozomi-th.com
2. ไปที่ Node.js > เปิดใช้งาน Node.js
3. ตั้งค่า:
   - Application root: `/httpdocs` (หรือโฟลเดอร์ที่มี package.json)
   - Application startup file: `app.js`
   - Application mode: `production`

### 2. Deploy ผ่าน Git Repository
1. ใน Plesk ไปที่ Git > Add Repository
2. Repository URL: `https://github.com/hrnozomi382/cccc.git`
3. Repository path: `/httpdocs`
4. Branch: `main`

### 3. ตั้งค่า Environment Variables
ใน Node.js settings เพิ่ม:
```
DB_HOST=localhost
DB_USER=nozomi_car_booking_user
DB_PASSWORD=Y43hP&Pk_kldx7jj
DB_NAME=carbookingsystem
JWT_SECRET=your-secret-key-here
NODE_ENV=production
PORT=3000
```

### 4. สร้างฐานข้อมูล
1. ใน Plesk ไปที่ Databases > Add Database
2. สร้างฐานข้อมูล `carbookingsystem`
3. สร้าง user `nozomi_car_booking_user`
4. Import ไฟล์ `setup-database.sql`

### 5. Deploy และรัน
1. กด Deploy ใน Git section
2. รัน commands:
   ```bash
   npm install
   npm run build
   npm start
   ```

### 6. ตั้งค่า SSL
1. ไปที่ SSL/TLS Certificates
2. เลือก Let's Encrypt
3. ติดตั้ง SSL certificate สำหรับ doc.nozomi-th.com