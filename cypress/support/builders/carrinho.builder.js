
export class CarrinhoBuilder {

    constructor() {
        this.carrinho = {
            produtos: []
        };
    }

    static new() {
        return new CarrinhoBuilder();
    }

    comUmProduto(idProduto) {
        this.carrinho.produtos.push({
            idProduto: idProduto,
            quantidade: 1 
        });
        return this;
    }

    build() {
        return this.carrinho.produtos;
    }
}
