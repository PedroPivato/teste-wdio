import formsPage from '../pageobjects/forms.page';

describe('Funcionalidade: Tela de formulário', () => {

    beforeEach(async () => {
        formsPage.abrirMenuForm()
    });

    afterEach(async () => {
        await driver.back()
    });

    it('Deve validar se o texto foi preenchido corretamente', async () => {
        await formsPage.preencherTexto('Teste de escrita')
        expect(await formsPage.validarTexto()).toEqual('Teste de escrita')
    });

    it('Deve validar a seleção do dropdown', async () => {
        await formsPage.selecionarOpcao('webdriver.io is awesome')
        expect(await formsPage.validarOpcao()).toEqual('webdriver.io is awesome')
    });

    it('Deve trocar o botão de on para off', async () => {
        const botaoOnOff = await driver.$("~switch");
        await botaoOnOff.click();
        //Trocar para OFF
        await driver.execute('mobile: swipeGesture', {
            left: 100, top: 1200, width: 200, height: 100,
            direction: 'left',
            percent: 0.5
        });
    });
});