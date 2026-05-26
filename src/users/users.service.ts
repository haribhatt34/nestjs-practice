import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
    private users = [
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' },
    ];

    findAll() {
        return this.users;
    }

    findOne(id: number) {
        return this.users.find(u => u.id === id);
    }

    create(name: string) {
        const newUser = { id: this.users.length + 1, name };
        this.users.push(newUser);
        return newUser;
    }
}