// src/auth/auth.service.ts 
import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common'; 
import { UsersService } from '../users/users.service'; 
import { JwtService } from '@nestjs/jwt'; 
import { AuthDto } from './dto/auth.dto'; 
import * as argon2 from 'argon2'; 

@Injectable() 
export class AuthService {   // เป็นการสร้างบริการสำหรับการจัดการการยืนยันตัวตน (Authentication)
    constructor( 
        private usersService: UsersService, // การฉีด UsersService เพื่อเข้าถึงฟังก์ชันที่เกี่ยวข้องกับผู้ใช้
        private jwtService: JwtService, // การฉีด JwtService เพื่อจัดการกับ JSON Web Tokens (JWTs)
    ) { } 
 
    private normalizeEmail(email: string) { // เป็นฟังก์ชันช่วยเหลือเพื่อทำให้อีเมลเป็นมาตรฐาน
        return email.trim().toLowerCase(); // ตัดช่องว่างที่ไม่จำเป็นและแปลงอีเมลเป็นตัวพิมพ์เล็กทั้งหมด
    } 
 
    async signUp(dto: AuthDto) {  // ฟังก์ชันสำหรับการลงทะเบียนผู้ใช้ใหม่
        const email = this.normalizeEmail(dto.email); // ทำให้อีเมลเป็นมาตรฐาน
        const userExists = await this.usersService.findByEmail(email); // ตรวจสอบว่าผู้ใช้ที่มีอีเมลนี้มีอยู่แล้วหรือไม่
        if (userExists) throw new BadRequestException('Email นี้ถูกใช้งานแล้ว'); // หากมีผู้ใช้แล้ว ให้ขว้างข้อยกเว้น
        const passwordHash = await argon2.hash(dto.password); // แฮชรหัสผ่านของผู้ใช้เพื่อความปลอดภัย
        const newUser = await this.usersService.create({  // สร้างผู้ใช้ใหม่ในระบบ
            email, // ใช้อีเมลที่ทำให้เป็นมาตรฐานแล้ว
            passwordHash, // ใช้แฮชของรหัสผ่าน
        }); 
        return this.signToken(String(newUser._id), newUser.email); // ลงชื่อเข้าใช้ผู้ใช้ใหม่และส่งคืนโทเค็นการเข้าถึง
    } 
    async signIn(dto: AuthDto) {  // ฟังก์ชันสำหรับการเข้าสู่ระบบของผู้ใช้ที่มีอยู่แล้ว
        const email = this.normalizeEmail(dto.email); // ทำให้อีเมลเป็นมาตรฐาน
        const user = await this.usersService.findByEmailWithPassword(email); // ค้นหาผู้ใช้ตามอีเมลและดึงแฮชของรหัสผ่าน
        if (!user) throw new UnauthorizedException('อีเมลหรือรหัสผ่านไม่ถูกต้อง');  // ถ้าไม่พบผู้ใช้ ให้ขว้างข้อยกเว้น
        const passwordMatches = await argon2.verify(user.passwordHash, dto.password); // ตรวจสอบว่ารหัสผ่านที่ให้มาตรงกับแฮชของรหัสผ่านหรือไม่
        if (!passwordMatches) throw new UnauthorizedException('อีเมลหรือรหัสผ่านไม่ถูกต้อง'); // หากรหัสผ่านไม่ตรงกัน ให้ขว้างข้อยกเว้น
        return this.signToken(String(user._id), user.email); // ลงชื่อเข้าใช้ผู้ใช้และส่งคืนโทเค็นการเข้าถึง
    } 
    async signToken(userId: string, email: string) { // ฟังก์ชันสำหรับการสร้างโทเค็นการเข้าถึง (Access Token) สำหรับผู้ใช้
        const payload = { sub: userId, email }; // สร้าง payload สำหรับโทเค็นโดยมี user ID (sub) และอีเมล
        const token = await this.jwtService.signAsync(payload); // สร้างโทเค็นโดยใช้ JwtService
        return { 
            access_token: token, // ส่งคืนโทเค็นการเข้าถึงในรูปแบบของวัตถุ
        }; 
    } 
} 