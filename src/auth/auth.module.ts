// src/auth/auth.module.ts 
import { Module } from '@nestjs/common'; 
import { JwtModule } from '@nestjs/jwt'; 
import { PassportModule } from '@nestjs/passport'; 
import { ConfigModule, ConfigService } from '@nestjs/config'; 
import { AuthService } from './auth.service'; 
import { AuthController } from './auth.controller'; 
import { UsersModule } from '../users/users.module'; 
import { JwtStrategy } from './strategies/jwt.strategy'; 
 
@Module({ 
  imports: [ 
    UsersModule,  // การนำเข้าโมดูลผู้ใช้เพื่อเข้าถึงบริการที่เกี่ยวข้องกับผู้ใช้
    PassportModule, // การนำเข้า PassportModule เพื่อจัดการกับการยืนยันตัวตน
    JwtModule.registerAsync({ // การกำหนดค่าแบบอะซิงโครนัสสำหรับ JwtModule
      imports: [ConfigModule], // การนำเข้า ConfigModule เพื่อเข้าถึงการตั้งค่าคอนฟิกูเรชัน
      inject: [ConfigService], // การฉีด ConfigService เพื่อดึงค่าคอนฟิกูเรชัน
      useFactory: async (config: ConfigService) => ({ // ฟังก์ชันโรงงานเพื่อกำหนดค่า JwtModule
        secret: config.get<string>('JWT_SECRET'), // ดึงความลับของ JWT จากการตั้งค่าคอนฟิกูเรชัน
        signOptions: { // ตัวเลือกการลงชื่อสำหรับโทเค็น JWT
          expiresIn: parseInt(config.get<string>('JWT_EXPIRATION') ?? '3600', 10), // กำหนดระยะเวลาหมดอายุของโทเค็น (ค่าเริ่มต้นคือ 3600 วินาที)
        }, 
      }), 
    }), 
  ], 
  controllers: [AuthController],  // การกำหนดตัวควบคุมที่เกี่ยวข้องกับการยืนยันตัวตน
  providers: [AuthService, JwtStrategy], // การกำหนดผู้ให้บริการสำหรับการยืนยันตัวตนและกลยุทธ์ JWT
}) 
export class AuthModule { } 

 

 