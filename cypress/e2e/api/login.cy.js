import { LoginBuilder } from "../../support/builders/login.builder";
import { NovoUsuarioAdministradorBuilder, NovoUsuarioRegularBuilder } from "../../support/builders/newUsers.builder";

describe('API - Serverest Testes de Login', () => {
    
    let idsUsuariosCriados = [];

    beforeEach(() => {
        idsUsuariosCriados = []; 
    });

    afterEach(() => {
        cy.limparUsuarios(idsUsuariosCriados); 
    });

    it('Deve fazer login com usuário regular válido com sucesso', () => {

        const novoUsuario = NovoUsuarioRegularBuilder.new().build();

        cy.request({ method: 'POST', url: '/usuarios', body: novoUsuario })
            .then(res => {
                expect(res.status).to.eq(201)
                expect(res.body.message).to.contain('Cadastro realizado com sucesso')
                idsUsuariosCriados.push(res.body._id); 
            })

        cy.request({ method: 'POST', url: '/login', body: { email: novoUsuario.email, password: novoUsuario.password } })
            .then(res => {
                expect(res.status).to.eq(200)
                expect(res.body.message).to.contain('Login realizado com sucesso')
                expect(res.body).to.have.property('authorization')
            })

    })

    it('Deve fazer login com usuário administrador válido com sucesso', () => {

        const novoUsuario = NovoUsuarioAdministradorBuilder.new().build();

        cy.request({ method: 'POST', url: '/usuarios', body: novoUsuario })
            .then(res => {
                expect(res.status).to.eq(201)
                expect(res.body.message).to.contain('Cadastro realizado com sucesso')
                idsUsuariosCriados.push(res.body._id); 
            })

        cy.request({ method: 'POST', url: '/login', body: { email: novoUsuario.email, password: novoUsuario.password } })
            .then(res => {
                expect(res.status).to.eq(200)
                expect(res.body.message).to.contain('Login realizado com sucesso')
                expect(res.body).to.have.property('authorization')
            })

    })

    it('Não deve fazer login com usuário não cadastrado', () => {
        const usuarioNovo = LoginBuilder.new().comEmailNaoCadastrado().build();

        cy.request({ method: 'POST', url: '/login', body: usuarioNovo, failOnStatusCode: false })
            .then(res => {
                expect(res.status).to.eq(401)
                expect(res.body.message).to.contain('Email e/ou senha inválidos')
            })

    })

    it('Não deve fazer login com email inválido', () => {
        const usuarioNovo = LoginBuilder.new().comEmailInvalido().build();

        cy.request({ method: 'POST', url: '/login', body: usuarioNovo, failOnStatusCode: false })
            .then(res => {
                expect(res.status).to.eq(400)
                expect(res.body.email).to.contain('email deve ser um email válido')
            })

    })

    it('Não deve fazer login sem informar campo obrigatório', () => {

        const novoUsuario = LoginBuilder.new().comSenha('senha123').build();

        cy.request({ method: 'POST', url: '/login', body: { password: novoUsuario.password }, failOnStatusCode: false })
            .then(res => {
                expect(res.status).to.eq(400)
                expect(res.body.email).to.contain('email é obrigatório')
            })

    })

})
