
import { type Page, type Locator } from '@playwright/test';

export class SauceDemoPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly pageTitle: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly sortContainer: Locator;
  readonly itemPrice: Locator;

  constructor(page: Page) {
    this.page = page;

    // Seletores centralizados via data-test (mais estáveis entre Chromium, Firefox e WebKit)
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.pageTitle = page.locator('[data-test="title"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.sortContainer = page.locator('[data-test="product-sort-container"]');
    this.itemPrice = page.locator('[data-test="inventory-item-price"]');
  }

  // Navega usando o baseURL definido no playwright.config.ts
  async navegar() {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
  }

  async login(username: string, password: string) {
    await this.navegar();
    await this.usernameInput.waitFor({ state: 'visible' });
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async adicionarAoCarrinho(produtoId: string) {
    await this.page.locator(`[data-test="add-to-cart-${produtoId}"]`).click();
  }

  async removerDoCarrinho(produtoId: string) {
    await this.page.locator(`[data-test="remove-${produtoId}"]`).click();
  }

  async ordenarPor(opcao: string) {
    await this.sortContainer.waitFor({ state: 'visible' });
    await this.sortContainer.selectOption(opcao);
  }
}




