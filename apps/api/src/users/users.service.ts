import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
@Injectable()
export class UsersService {
    constructor(
        private readonly prismaService: PrismaService
    ) {}

    findByEmail(email:string, companyId:string){
        return this.prismaService.user.findUnique({
            where: {
               companyId_email: { companyId, email },
            },
        });
    }

    
}
