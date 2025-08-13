const mysql = require('mysql2/promise');

async function addMachineNumber() {
  try {
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'carbookingsystem'
    });

    console.log('Connected to database');

    // เพิ่มฟิลด์ machineNumber
    await connection.execute(`
      ALTER TABLE MeasuringTools 
      ADD COLUMN IF NOT EXISTS machineNumber VARCHAR(50) AFTER serialNumber
    `);

    // อัปเดตข้อมูลที่มีอยู่ให้มีหมายเลขเครื่อง
    await connection.execute(`
      UPDATE MeasuringTools 
      SET machineNumber = CONCAT('QA.', LPAD(id, 3, '0')) 
      WHERE machineNumber IS NULL OR machineNumber = ''
    `);

    console.log('Machine number field added successfully');
    await connection.end();
  } catch (error) {
    console.error('Error adding machine number field:', error);
  }
}

addMachineNumber();