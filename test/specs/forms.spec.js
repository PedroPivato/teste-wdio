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
        await browser.swipe({
            direction: 'left',                  // Swipe from right to left
            duration: 5000,                     // Last for 5 seconds
            percent: 0.1,                       // Swipe 50% of the scrollableElement
            scrollableElement: botaoOnOff,  // The element to swipe within
        })
    });
})