// src/main.ts 
import { NestFactory } from '@nestjs/core'; 
import { AppModule } from './app.module'; 
import { ValidationPipe } from '@nestjs/common'; 
 
// เป็นฟังก์ชันหลักที่ใช้ในการบูตแอปพลิเคชัน NestJS
async function bootstrap() { // เป็นฟังก์ชันที่ใช้ในการบูตแอปพลิเคชัน
  const app = await NestFactory.create(AppModule); // เป็นการสร้างแอปพลิเคชันจากโมดูลหลัก
  app.enableCors(); // เป็นการเปิดใช้งาน CORS
  app.useGlobalPipes( // เป็นการตั้งค่า Pipe ที่จะใช้ทั่วทั้งแอปพลิเคชัน
    new ValidationPipe({ // เป็นการตั้งค่า ValidationPipe
      whitelist: true, // เป็นการลบฟิลด์ที่ไม่ได้ระบุใน DTO ออก
      forbidNonWhitelisted: true, // เป็นการแจ้งข้อผิดพลาดหากมีฟิลด์ที่ไม่ได้ระบุใน DTO
      transform: true, // เป็นการแปลงข้อมูลเข้าให้ตรงกับประเภทที่กำหนดใน DTO
    }), 
  ); 
  await app.listen(process.env.PORT ?? 3000); // เป็นการตั้งค่าพอร์ตที่แอปจะฟัง
} 

bootstrap(); 