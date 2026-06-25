import cadastroPage from "../pageobjects/cadastro.page";

beforeEach(async () => {
    await cadastroPage.abrirPaginaCadastro();
});

afterEach(async () => {
    await driver.execute('mobile: clearApp', { appId: 'com.wdiodemoapp' })
});

describe('Funcionalidade: cadastro', () => {
    it('Deve fazer cadastro com sucesso', async () => {
        await cadastroPage.preencherCadastro('test@example.com', 'password123', 'password123');
        await expect(cadastroPage.mensagemSucesso).toBeDisplayed();
        await driver.pause(3000);
    });

    it('Deve fazer cadastro com email inválido', async () => {
        await cadastroPage.preencherCadastro('invalid-email', 'password123', 'password123');
        await expect(cadastroPage.mensagemErroEmail).toBeDisplayed();
        await driver.pause(3000);
    });

    it('Deve fazer cadastro com senha fraca', async () => {
        await cadastroPage.preencherCadastro('test@example.com', '123', '123');
        await expect(cadastroPage.mensagemErroSenhaFraca).toBeDisplayed();
        await driver.pause(3000);
    });
    it('Deve fazer cadastro com senhas que não coincidem', async () => {
        await cadastroPage.preencherCadastro('test@example.com', 'password123', 'password456');
        await expect(cadastroPage.mensagemErroSenhasDiferentes).toBeDisplayed();
        await driver.pause(3000);
    });

});