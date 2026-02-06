// src/auth/strategies/jwt.strategy.ts 
import { Injectable } from '@nestjs/common'; 
import { PassportStrategy } from '@nestjs/passport'; 
import { ExtractJwt, Strategy } from 'passport-jwt'; 
import { ConfigService } from '@nestjs/config'; 
 
type JwtPayload = { sub: string; email: string };  // เป็นการกำหนดชนิดข้อมูลสำหรับ payload ของ JWT ซึ่งประกอบด้วย user ID (sub) และ email
 
@Injectable() 
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') { // เป็นการตรวจสอบตัวตนด้วย JWT โดยใช้ Passport.js
    constructor(config: ConfigService) {  // การฉีด ConfigService เพื่อเข้าถึงการตั้งค่าคอนฟิกูเรชันต่างๆ
        super({
            // กำหนดตัวเลือกสำหรับตรวจสอบ JWT 
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // ดึง JWT จากหัวข้อ Authorization ในรูปแบบ Bearer Token
            ignoreExpiration: false,  // ไม่ละเว้นการตรวจสอบวันหมดอายุของโทเค็น
            secretOrKey: config.get<string>('JWT_SECRET') || '', // ดึงค่าคีย์ลับสำหรับการตรวจสอบโทเค็นจากตัวแปรสภาวะแวดล้อม
        }); 
    } 
    validate(payload: JwtPayload) { // ฟังก์ชันนี้จะถูกเรียกเมื่อโทเค็นถูกตรวจสอบแล้วและใช้เพื่อดึงข้อมูลผู้ใช้จาก payload
        return { userId: payload.sub, email: payload.email }; // ส่งคืนข้อมูลผู้ใช้ที่จำเป็นสำหรับการยืนยันตัวตน
    } 
} 