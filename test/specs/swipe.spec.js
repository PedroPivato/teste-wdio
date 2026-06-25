import swipePage from "../pageobjects/swipe.page";

beforeEach(async () => {
    await swipePage.abrirMenuSwipe()
});

afterEach(async () => {
    await driver.back()
});

describe('Funcionalidade: tela de swipe', () => {
    it('Deve realizar o swipe para a esquerda', async () => {
        await driver.execute('mobile: swipeGesture', {
            left: 100, top: 500, width: 800, height: 200,
            direction: 'left',
            percent: 0.75
        })
    });

    it('Deve realizar o swipe para baixo', async () => {
        await driver.execute('mobile: swipeGesture', {
            left: 100, top: 500, width: 800, height: 200,
            direction: 'down',
            percent: 0.75
        });
    });

    it('Deve arrastar pra cima usando coordenadas', async () => {
        /* await driver.swipe('down'); // Primeiro desce */

        await driver.swipe({
            from: { x: 528, y: 367 },
            to: { x: 551, y: 2074 }
        });
    });

    it('Deve arrastar pro lado', async () => {
        const carousel = $("-android uiautomator:new UiSelector().resourceId(\"__CAROUSEL_ITEM_0_READY__\")");

        await driver.swipe({
            direction: 'left',
            duration: 5000,
            percent: 0.5,
            scrollableElement: carousel,
        })
    });
});