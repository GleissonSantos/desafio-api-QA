
import { NovoUsuarioAdministradorBuilder, NovoUsuarioRegularBuilder } from "../../support/builders/newUsers.builder";

describe('API - Serverest Testes de Novos Usuários', () => {

    let idsUsuariosCriados = [];

    beforeEach(() => {
        idsUsuariosCriados = []; 
    });

    afterEach(() => {
        cy.limparUsuarios(idsUsuariosCriados); 
    });

    it('Deve cadastrar usuário regular com sucesso', () => {
        const novoUsuario = NovoUsuarioRegularBuilder.new().build();

        cy.request({ method: 'POST', url: '/usuarios', body: novoUsuario })
            .then(res => {
                expect(res.status).to.eq(201)
                expect(res.body.message).to.contain('Cadastro realizado com sucesso')
                idsUsuariosCriados.push(res.body._id); 
            })
    })

    it('Deve cadastrar usuário administrador com sucesso', () => {
        const novoUsuarioAdmin = NovoUsuarioAdministradorBuilder.new().build();

        cy.request({ method: 'POST', url: '/usuarios', body: novoUsuarioAdmin })
            .then(res => {
                expect(res.status).to.eq(201)
                expect(res.body.message).to.contain('Cadastro realizado com sucesso')
                idsUsuariosCriados.push(res.body._id); 
            })
    })
})

