import loginPage from "../pageobjects/login.page";

describe('Funcionalidade: login', () => {

    beforeEach(async () => {
        await loginPage.abrirMenuLogin()
    });

    afterEach(async () => {
        await browser.relaunchActiveApp() // Reinicia o aplicativo após cada teste para garantir um estado limpo
    });

    it('Deve fazer login com sucesso', async () => {
        await loginPage.preencherLogin('user@example.com', 'password123')
        expect(await loginPage.mensagemAlerta()).toEqual('You are logged in!')
    });

    it('Deve fazer login com email inválido', async () => {
        await loginPage.preencherLogin('invalid-email', 'password123')
        expect(await loginPage.mensagemErro('Please enter a valid email address'))
    });

    it('Deve falhar ao fazer login com senha errada', async () => {
        await loginPage.preencherLogin('user@example.com', '123456')
        expect(await loginPage.mensagemErro('Please enter at least 8 characters'))
    });
});