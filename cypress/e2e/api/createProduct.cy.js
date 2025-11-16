import { NovoUsuarioAdministradorBuilder, NovoUsuarioRegularBuilder } from "../../support/builders/newUsers.builder";
import { ProdutoBuilder } from "../../support/builders/produtos.builder";

describe('API - Serverest Testes de Produtos', () => {

    let idsUsuariosCriados = [];

    beforeEach(() => {
        idsUsuariosCriados = [];
    });

    afterEach(() => {
        cy.limparUsuarios(idsUsuariosCriados);
    });

    it('Deve cadastrar um novo produto com sucesso', () => {

        cy.logarComoAdmin().then(({ token, userId }) => {
            idsUsuariosCriados.push(userId);

            const novoProduto = ProdutoBuilder.new().build();
            cy.criarProduto(token, novoProduto)
                .then(res => {
                    expect(res.status).to.eq(201)
                    expect(res.body.message).to.contain('Cadastro realizado com sucesso')
                })
        });
    });

    it('Deve deletar um produto com sucesso', () => {

        cy.logarComoAdmin().then(({ token, userId }) => {
            idsUsuariosCriados.push(userId);

            const novoProduto = ProdutoBuilder.new().build();
            cy.criarProduto(token, novoProduto)
                .then(res => {
                    expect(res.status).to.eq(201)

                    const idProduto = res.body._id;

                    cy.request({ method: 'DELETE', url: `/produtos/${idProduto}`, headers: { Authorization: token } })
                        .then(res => {
                            expect(res.status).to.eq(200)
                            expect(res.body.message).to.contain('Registro excluído com sucesso')
                        })
                })
        });
    });

})
