
const usuario = {
    email: 'cliente@ebac.art.br',
    senha: 'GD*peToHNJ1#c$sgk08EaYJQ'
};

describe('Fluxo de compra', () => {

    it('Deve realizar um fluxo completo de compra', async () => {

        const produtos = await $$('-ios predicate string:name == "productDetails"');

        await $('~tab-Account').click();
        await $('~email').setValue(usuario.email);
        await $('-ios predicate string:name == "Password"').setValue(usuario.senha);
        await $('~btnLogin').click();

        await $('~tab-Browse').click();
        await produtos[0].click();
        await expect ($('-ios predicate string:name == "Add To Cart"')).click();
        await $('-ios predicate string:name == "Continue to payment"').click()

        await $('-ios predicate string:name == "Checkout"').click();
        await expect ($('-ios predicate string:name == "Transaction sucessful!"')).toBeDisplayed();

    });
});