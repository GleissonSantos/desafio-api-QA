import { faker } from '@faker-js/faker';

export class LoginBuilder {
    constructor() {
        this.credenciais = {
            email: '',
            password: '',
        };
    }

    comSenha(password) {
        this.credenciais.password = password;
        return this;
    }

    comEmailNaoCadastrado() {
        this.credenciais.email = faker.internet.email();
        this.credenciais.password = faker.internet.password(8, true);
        return this;
    }

    comEmailInvalido() {
        this.credenciais.email = 'emailInvalido';
        return this;
    }

    build() {
        return this.credenciais;
    }

    static new() {
        return new LoginBuilder();
    }
}