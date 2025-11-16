# Projeto Desafio API QA

Este projeto contém testes automatizados de API utilizando Cypress para o desafio de QA, testando as funcionalidades da API ServerRest (https://serverest.dev).

## 🎯 Levantamento de Cenários

### Funcionalidades Implementadas e Testadas

#### 1. **Login de Usuários** 
- ✅ Login com usuário regular válido
- ✅ Login com usuário administrador válido  
- ✅ Login com email não cadastrado (cenário negativo)
- ✅ Login com email inválido (cenário negativo)
- ✅ Login sem informar campo obrigatório (cenário negativo)

#### 2. **Cadastro de Usuários**
- ✅ Cadastro de usuário regular com sucesso
- ✅ Cadastro de usuário administrador com sucesso

#### 3. **Gestão de Produtos**
- ✅ Cadastro de produto com usuário administrador
- ✅ Exclusão de produto com sucesso

#### 4. **Gestão de Carrinho**
- ✅ Criação de carrinho com produtos
- ✅ Finalização de compra (exclusão do carrinho)

### Cenários adicionais a serem automação em uma nova versão

#### **Login de Usuários - Cenários Expandidos**
- 🔄 Login com senha incorreta
- 🔄 Login com email em formato válido mas não cadastrado
- 🔄 Login com campos vazios
- 🔄 Login com email muito longo
- 🔄 Login com caracteres especiais na senha
- 🔄 Validação de token de autenticação expirado
- 🔄 Tentativas múltiplas de login com dados incorretos

#### **Cadastro de Usuários - Cenários Expandidos**
- 🔄 Cadastro com email já existente
- 🔄 Cadastro com email inválido
- 🔄 Cadastro com nome vazio
- 🔄 Cadastro com senha muito fraca
- 🔄 Cadastro com campos obrigatórios ausentes
- 🔄 Cadastro com dados no limite de caracteres
- 🔄 Edição de dados de usuário existente
- 🔄 Exclusão de usuário
- 🔄 Listagem de usuários com paginação
- 🔄 Busca de usuário por ID

#### **Gestão de Produtos - Cenários Expandidos**
- 🔄 Cadastro de produto sem permissão de administrador
- 🔄 Cadastro de produto com nome duplicado
- 🔄 Cadastro de produto com preço negativo
- 🔄 Cadastro de produto com quantidade negativa
- 🔄 Cadastro de produto com campos obrigatórios vazios
- 🔄 Cadastro de produto com descrição muito longa
- 🔄 Tentativa de edição de produto existente
- 🔄 Tentativa de exclusão de produto inexistente
- 🔄 Listagem de produtos com filtros
- 🔄 Busca de produto por ID
- 🔄 Validação de estoque de produtos

#### **Gestão de Carrinho - Cenários Expandidos**
- 🔄 Adição de produto inexistente ao carrinho
- 🔄 Adição de produto com quantidade maior que estoque
- 🔄 Adição de múltiplos produtos ao carrinho
- 🔄 Remoção de produto específico do carrinho
- 🔄 Alteração de quantidade de produto no carrinho
- 🔄 Carrinho com produto sem estoque suficiente
- 🔄 Carrinho vazio (tentativa de finalizar compra)
- 🔄 Listagem de carrinhos ativos
- 🔄 Cancelamento de carrinho (exclusão sem finalizar compra)
- 🔄 Validação de carrinho após exclusão de produto
- 🔄 Carrinho com produtos de diferentes categorias


### Estratégia de Priorização

**Alta Prioridade (P1):**
- Fluxos principais de negócio (login, cadastro, compra)
- Validações de dados obrigatórios

**Média Prioridade (P2):**
- Cenários de validação de campos
- Testes de limites e bordas
- Cenários de edição e exclusão

**Baixa Prioridade (P3):**
- Validações de caracteres especiais e encoding
- Testes de limites de caracteres em campos opcionais

## 📋 Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn

## 🚀 Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd desafio-api-QA
```

2. Instale as dependências:
```bash
npm install
# ou
npm i
```

## 📦 Estrutura do Projeto

```
desafio-api-QA/
├── cypress/
│   ├── e2e/
│   │   └── api/
│   │       ├── carrinho.cy.js
│   │       ├── createNewUser.cy.js
│   │       ├── createProduct.cy.js
│   │       └── login.cy.js
│   └── support/
│       ├── commands.js
│       ├── e2e.js
│       └── builders/
│           ├── carrinho.builder.js
│           ├── login.builder.js
│           ├── newUsers.builder.js
│           └── produtos.builder.js
├── .github/
│   └── workflows/
│       └── pipeline-actions.yml
├── cypress.config.js
├── package.json
└── README.md
```

## 🧪 Executando os Testes

### Modo Interativo
```bash
npm run test:open
```

### Modo Headless
```bash
npm run test
```

### Executar em browsers específicos
```bash
npm run test:chrome
npm run test:firefox
```

## 🏗️ Design Patterns Implementados

### **Builder Pattern**
- **Localização:** `cypress/support/builders/`
- **Propósito:** Criação de objetos de teste complexos de forma fluente e reutilizável
- **Vantagens:**
  - Separação clara entre construção e representação de dados
  - Facilita criação de dados de teste variados
  - Código mais limpo e legível
  - Reutilização entre diferentes cenários


### **Custom Commands Pattern**
- **Localização:** `cypress/support/commands.js`
- **Propósito:** Encapsular ações complexas e reutilizáveis
- **Implementações:**
  - `cy.logarComoAdmin()` - Login automatizado de administrador
  - `cy.criarProduto()` - Criação padronizada de produtos
  - `cy.criarCarrinho()` - Gestão de carrinho de compras
  - `cy.limparUsuarios()` - Limpeza de dados de teste


## 🎯 Melhores Práticas Implementadas

### **Organização e Estrutura**
- ✅ **Separação por funcionalidade:** Testes organizados por contexto de negócio
- ✅ **Builders para dados dinâmicos:** Uso de Faker.js para dados únicos a cada execução
- ✅ **Custom Commands:** Reutilização de ações complexas
- ✅ **Cleanup automático:** Limpeza de dados após cada teste

### **Gerenciamento de Dados**
- ✅ **Dados dinâmicos:** Faker.js para evitar conflitos de dados
- ✅ **Isolamento de testes:** Cada teste cria seus próprios dados
- ✅ **Cleanup de usuários:** Remoção automática de usuários de teste

### **Padrões de Teste**
- ✅ **AAA Pattern:** Arrange, Act, Assert bem definidos
- ✅ **Testes independentes:** Cada teste pode executar isoladamente
- ✅ **Nomeação descritiva:** Nomes de teste claros em português
- ✅ **Assertions específicas:** Validações detalhadas de status e mensagens

### **Configuração e Ambiente**
- ✅ **Configuração centralizada:** cypress.config.js com configurações globais
- ✅ **Base URL configurada:** Ambiente de teste padronizado
- ✅ **Timeouts otimizados:** Tempos de espera adequados para APIs
- ✅ **GitHub Actions:** Pipeline de CI/CD automatizado


## 🔧 Configurações

As configurações do Cypress estão no arquivo `cypress.config.js`.

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 👤 Autor

**Gleisson Rodrigo**
- GitHub: [@GleissonSantos](https://github.com/GleissonSantos)

### 📊 Estatísticas do Projeto
- **11 cenários automatizados** cobrindo 4 funcionalidades principais
- **49 cenários adicionais** levantados para futuras implementações
- **4 builders** implementados com padrão Builder
- **4 custom commands** para reutilização
- **100% de cobertura** dos requisitos principais do desafio

---