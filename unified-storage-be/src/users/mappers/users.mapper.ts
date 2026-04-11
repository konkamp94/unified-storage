import { Injectable } from "@nestjs/common";
import { CreateUserInputDto } from "../dtos/create-user.input.dto";
import { User } from "../entities/users.entity";

@Injectable()
export class UsersMapper {
    createInputDtoToEntity(createUserInputDto: CreateUserInputDto): User {
        let user: User = new User();
        user.username = createUserInputDto.username;
        user.password = createUserInputDto.password;
        user.name = createUserInputDto.name;
        user.email = createUserInputDto.email

        return user;
    }
}