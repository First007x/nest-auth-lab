// src/auth/auth.controller.ts 
import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common'; 
import { AuthService } from './auth.service'; 
import { AuthDto } from './dto/auth.dto'; 
import { AuthGuard } from '@nestjs/passport'; 

@Controller('auth')  // กำหนดเส้นทางพื้นฐานสำหรับการควบคุมการยืนยันตัวตนเป็น 'auth'
export class AuthController { // สร้างตัวควบคุมสำหรับการจัดการคำขอที่เกี่ยวข้องกับการยืนยันตัวตน
    constructor(private authService: AuthService) { }  // การฉีด AuthService เพื่อใช้ฟังก์ชันที่เกี่ยวข้องกับการยืนยันตัวตน


    @Post('signup') // ฟังก์ชันสำหรับการลงทะเบียนผู้ใช้ใหม่
    signup(@Body() dto: AuthDto) { // รับข้อมูลการยืนยันตัวตนจากร่างคำขอ
        return this.authService.signUp(dto); // เรียกใช้ฟังก์ชัน signUp ใน AuthService เพื่อดำเนินการลงทะเบียน
    } 
    @Post('signin') // ฟังก์ชันสำหรับการเข้าสู่ระบบของผู้ใช้ที่มีอยู่แล้ว
    signin(@Body() dto: AuthDto) { // รับข้อมูลการยืนยันตัวตนจากร่างคำขอ
        return this.authService.signIn(dto); // เรียกใช้ฟังก์ชัน signIn ใน AuthService เพื่อดำเนินการเข้าสู่ระบบ
    } 
    @UseGuards(AuthGuard('jwt')) // ใช้การป้องกันด้วย JWT เพื่อปกป้องเส้นทางนี้
    @Get('profile') // ฟังก์ชันสำหรับดึงข้อมูลโปรไฟล์ของผู้ใช้ที่เข้าสู่ระบบแล้ว
    getProfile(@Req() req: any) { // รับคำขอที่มีข้อมูลผู้ใช้ที่ได้รับการยืนยันตัวตน
        return req.user; // ส่งคืนข้อมูลผู้ใช้จากคำขอ
    } 
} 