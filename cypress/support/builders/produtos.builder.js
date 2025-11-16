import { faker } from '@faker-js/faker';

export class ProdutoBuilder{ 

    constructor(){  
        this.produto = {
            nome: faker.commerce.productName(),
            preco: faker.number.int({ min: 10, max: 1000 }),
            descricao: faker.commerce.productDescription(),
            quantidade: faker.number.int({ min: 1, max: 100 })
        };
    }

    static new(){
        return new ProdutoBuilder();
    }

    build(){
        return { ...this.produto }; 
    }

} 