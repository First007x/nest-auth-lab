// src/auth/dto/auth.dto.ts 
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator'; 
 
export class AuthDto {  // เป็นการสร้าง Data Transfer Object (DTO) สำหรับการรับข้อมูลการยืนยันตัวตน (Authentication)
    
    @IsEmail({}, { message: 'รูปแบบอีเมลไม่ถูกต้อง' }) //เป็นการกำหนดกฎการตรวจสอบข้อมูลสำหรับฟิลด์ email
    email: string; 

    @IsNotEmpty() //เป็นการตรวจสอบให้แน่ใจว่าฟิลด์ password ไม่ว่างเปล่า
    @MinLength(8, { message: 'รหัสผ่านต้องยาวอย่างน้อย 8 ตัวอักษร' }) // กำหนดความยาวขั้นต่ำของรหัสผ่านเป็น 8 ตัวอักษร
    password: string; 

} 