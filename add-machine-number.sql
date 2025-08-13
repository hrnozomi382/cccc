-- เพิ่มฟิลด์ machineNumber ให้กับตาราง MeasuringTools
USE carbookingsystem;

ALTER TABLE MeasuringTools 
ADD COLUMN machineNumber VARCHAR(50) AFTER serialNumber;

-- อัปเดตข้อมูลที่มีอยู่ให้มีหมายเลขเครื่อง
UPDATE MeasuringTools SET machineNumber = CONCAT('QA.', LPAD(id, 3, '0')) WHERE machineNumber IS NULL;