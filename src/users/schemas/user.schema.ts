// src/users/schemas/user.schema.ts 
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'; 
import { HydratedDocument } from 'mongoose'; 

export type UserDocument = HydratedDocument<User>; // เป็นการกำหนดประเภทของเอกสาร User
@Schema({ timestamps: true }) // เป็นการกำหนด Schema ของ User พร้อมกับการเพิ่มฟิลด์ timestamps
export class User {  //เป็นการกำหนดคลาส User

    // เป็นการกำหนดฟิลด์ email จะต้องไม่ซ้ำกันและแปลงเป็นตัวพิมพ์เล็กและตัดช่องว่างทำเป็นด Index
    @Prop({ required: true, unique: true, lowercase: true, trim: true, index: true })
    email: string; 

    // เป็นการกำหนดฟิลด์ passwordHash จะต้องไม่ถูกเลือกเมื่อดึงข้อมูลและต้องไม่เป็นค่าว่าง
    @Prop({ required: true, select: false }) 
    passwordHash: string; 
} 

export const UserSchema = SchemaFactory.createForClass(User);  // เป็นการสร้าง Schema จากคลาส User