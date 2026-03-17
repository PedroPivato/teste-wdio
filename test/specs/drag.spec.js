import dragPage from "../pageobjects/drag.page";

describe('Funcionalidade: Tela de Drag and Drop', () => {
    beforeEach(async () => {
        await dragPage.abrirMenuDrag()
    });

    afterEach(async () => {
        await browser.relaunchActiveApp()
    });

    it('Deve arrastar a peça até o lugar certo', async () => {
        const peca_1 = await driver.$("~drag-l1");
        const destino_1 = await driver.$("~drop-l1");

        await peca_1.dragAndDrop(destino_1);
        await browser.pause(3000)
    });

    it('Deve montar o quebra-cabeça completo com dragAndDrop', async () => {
        await dragPage.arrastarTodasAsPecas();
        await expect(dragPage.telaSucesso).toBeDisplayed();
        await browser.pause(3000)
    });
})