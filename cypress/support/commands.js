import { NovoUsuarioAdministradorBuilder, NovoUsuarioRegularBuilder } from "./builders/newUsers.builder";


Cypress.Commands.add('logarComoAdmin', () => {
    const novoUsuarioAdmin = NovoUsuarioAdministradorBuilder.new().build();
    let userId;

    return cy.request({ method: 'POST', url: '/usuarios', body: novoUsuarioAdmin })
        .then(res => {
            expect(res.status).to.eq(201)
            expect(res.body.message).to.contain('Cadastro realizado com sucesso')
            userId = res.body._id; 
            
            return cy.request({ method: 'POST', url: '/login', body: { email: novoUsuarioAdmin.email, password: novoUsuarioAdmin.password } })
        })
        .then(res => {
            expect(res.status).to.eq(200)
            expect(res.body.message).to.contain('Login realizado com sucesso')
            expect(res.body).to.have.property('authorization')

            return { 
                token: res.body.authorization,
                userId: userId 
            }; 
        });
});

Cypress.Commands.add('criarProduto', (token, produto) => {
    return cy.request({ 
        method: 'POST', 
        url: '/produtos', 
        body: produto, 
        headers: { Authorization: token } });
});

Cypress.Commands.add('limparUsuarios', (idsUsuarios) => {
    idsUsuarios.forEach(userId => {
        cy.request({
            method: 'DELETE',
            url: `/usuarios/${userId}`,
            failOnStatusCode: false
        });
    });
});

Cypress.Commands.add('criarCarrinho', (token, produtos) => {
    return cy.request({ 
        method: 'POST', 
        url: '/carrinhos', 
        body: { produtos: produtos }, 
        headers: { Authorization: token } 
    });
});

Cypress.Commands.add('excluirCarrinhoFinalizandoCompra', (token) => {
    return cy.request({ 
        method: 'DELETE', 
        url: `/carrinhos/concluir-compra`, 
        headers: { Authorization: token } 
    });
});