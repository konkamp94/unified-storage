import { Injectable } from '@nestjs/common';
import { User } from '../entities/users.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserInputDto } from '../dtos/create-user.input.dto';
import { UsersMapper } from '../mappers/users.mapper';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User) private readonly repository: Repository<User>,
        private readonly mapper: UsersMapper
    ) { }

    createUser(user: CreateUserInputDto): Promise<User> {
        let userEntity = this.mapper.createInputDtoToEntity(user);
        return this.repository.save(userEntity);
    }

    findUserByUsername(username: string): Promise<User> {
        return this.repository.findOne({ where: { username } })
    }
}
