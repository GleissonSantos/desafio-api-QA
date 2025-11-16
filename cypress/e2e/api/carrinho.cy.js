import { CarrinhoBuilder } from "../../support/builders/carrinho.builder";
import { ProdutoBuilder } from "../../support/builders/produtos.builder";

describe('API - Serverest Testes de Carrinho', () => {

    let idsUsuariosCriados = [];

    beforeEach(() => {
        idsUsuariosCriados = [];
    });

    afterEach(() => {
        cy.limparUsuarios(idsUsuariosCriados);
    });

    it('Deve criar novo carrinho com sucesso', () => {

        cy.logarComoAdmin().then(({ token, userId }) => {
            idsUsuariosCriados.push(userId);

            const novoProduto = ProdutoBuilder.new().build();
            cy.criarProduto(token, novoProduto)
                .then(res => {
                    expect(res.status).to.eq(201)
                    const idProduto = res.body._id;

                    const novoCarrinho = CarrinhoBuilder.new().comUmProduto(idProduto).build();
                    cy.criarCarrinho(token, novoCarrinho)
                        .then(res => {
                            expect(res.status).to.eq(201);
                            expect(res.body.message).to.contain('Cadastro realizado com sucesso');
                            cy.log(res.body._id);
                        })
                });
        });
    });

    it('Deve deletar carrinho com sucesso concluindo uma compra', () => {
        cy.logarComoAdmin().then(({ token, userId }) => {
            idsUsuariosCriados.push(userId);

            const novoProduto = ProdutoBuilder.new().build();
            cy.criarProduto(token, novoProduto)
                .then(res => {
                    expect(res.status).to.eq(201)
                    const idProduto = res.body._id;

                    const novoCarrinho = CarrinhoBuilder.new().comUmProduto(idProduto).build();
                    cy.criarCarrinho(token, novoCarrinho)
                        .then(res => {
                            expect(res.status).to.eq(201);
                            expect(res.body.message).to.contain('Cadastro realizado com sucesso');
                        
                            cy.excluirCarrinhoFinalizandoCompra(token)
                                .then(res => {
                                    expect(res.status).to.eq(200);
                                    expect(res.body.message).to.contain('Registro excluído com sucesso');
                                });
                        });
                });
        });
    });
});