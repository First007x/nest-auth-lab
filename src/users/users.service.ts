// src/users/users.service.ts 
import { Injectable } from '@nestjs/common'; 
import { InjectModel } from '@nestjs/mongoose'; 
import { Model } from 'mongoose'; 
import { User, UserDocument } from './schemas/user.schema'; 
 
@Injectable() 
export class UsersService { 
    constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) { } 
    //เป็นการฉีดโมเดล User เข้ามาในบริการนี้และกำหนดประเภทของโมเดลเป็น UserDocument

    findByEmail(email: string) {  // เป็นการค้นหาผู้ใช้โดยใช้ email
        return this.userModel.findOne({ email }).exec();
    } 
 
    findByEmailWithPassword(email: string) { // เป็นการค้นหาผู้ใช้โดยใช้ email พร้อมกับรหัสผ่าน
        return this.userModel.findOne({ email }).select('+passwordHash').exec(); 
    } 
 
    create(data: { email: string; passwordHash: string }) { // เป็นการสร้างผู้ใช้ใหม่และบันทึกลงในฐานข้อมูล
        return this.userModel.create(data); 
    } 
} 