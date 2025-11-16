import { faker } from '@faker-js/faker';

export class NovoUsuarioRegularBuilder {
    constructor() {
        this.usuarioRegular = {
            nome: faker.person.fullName(),
            email: faker.internet.email(),
            password: faker.internet.password(8, true),
            administrador: 'false'
        };
    }

    static new() {
        return new NovoUsuarioRegularBuilder();
    }

    build() {
        return { ...this.usuarioRegular }; 
    }

}

export class NovoUsuarioAdministradorBuilder {
    constructor() {
        this.usuarioAdmin = {
            nome: faker.person.fullName(),
            email: faker.internet.email(),
            password: faker.internet.password(8, true),
            administrador: 'true'
        };
    }

    static new() {
        return new NovoUsuarioAdministradorBuilder();
    }

    build() {
        return { ...this.usuarioAdmin }; 
    }

}