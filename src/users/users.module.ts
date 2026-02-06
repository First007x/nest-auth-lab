// src/users/users.module.ts 
import { Module } from '@nestjs/common'; 
import { MongooseModule } from '@nestjs/mongoose'; 
import { UsersService } from './users.service'; 
import { User, UserSchema } from './schemas/user.schema'; 

 

@Module({ 
  imports: [MongooseModule.forFeature([{ name: User.name, schema: UserSchema }])], // เป็นการนำเข้าโมดูล Mongoose สำหรับโมเดล User
  providers: [UsersService], // เป็นการลงทะเบียนบริการ UsersService
  exports: [UsersService], // เป็นการส่งออกบริการ UsersService เพื่อให้โมดูลอื่นๆ สามารถใช้งานได้
}) 

export class UsersModule { } 