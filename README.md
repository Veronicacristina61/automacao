# 🧪 Automação E2E - SauceDemo

Suíte com **5 cenários automatizados** para testar fluxos da loja virtual SauceDemo, construída com **Playwright** e **TypeScript** executados diretamente sem etapa prévia de compilação.

## 📋 Cenários Cobertos

1. **CT-01 (Login válido):** Autentica com usuário padrão, confere o redirecionamento via regex (`/inventory\.html/`) e valida o título da vitrine.
2. **CT-02 (Login inválido):** Tenta acesso com dados incorretos e verifica o alerta de erro exibido na tela.
3. **CT-03 (Inclusão no carrinho):** Adiciona dois itens, valida o contador no ícone e confirma ambos os nomes dentro da página do carrinho.
4. **CT-04 (Remoção do carrinho):** Inclui e exclui um item, assegurando que o contador desapareça.
5. **CT-05 (Ordenação e carrinho):** Filtra do menor para o maior preço (`$7.99`), adiciona o produto mais barato e valida sua presença na tela do carrinho.

## 🏗️ Arquitetura e Boas Práticas

* **Page Object Model (POM):** Mapeamento de seletores (`data-test`) e ações isolados em `src/tests/pages/saucedemo.page.ts`.
* **Hook `beforeEach`:** Instancia a página limpa antes de cada caso de teste.
* **Execução Cross-Browser:** Configurado em `playwright.config.ts` para rodar nos motores Chromium, Firefox e WebKit.

## 📁 Estrutura de Pastas

```text
├── src/
│   └── tests/
│       ├── pages/
│       │   └── saucedemo.page.ts
│       └── saucedemo.spec.ts
├── .gitignore
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

## ▶️ Como Executar

Instale as dependências:
```bash
npm install
```

Rode todos os testes nos três navegadores:
```bash
npm test
```

Para abrir o modo interativo visual:
```bash
npx playwright test --ui
```
