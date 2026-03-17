class FormsPage {

    get menuForms() { return $("~Forms") }
    get campoTexto() { return $("~text-input") }
    get labelResultado() { return $("~input-text-result") }
    get dropdown() { return $("//android.widget.EditText[@resource-id='text_input']") }


    async abrirMenuForm() {
        await this.menuForms.click()
    }
    async preencherTexto(texto) {
        await this.campoTexto.addValue(texto)
    }
    async validarTexto() {
        return await this.labelResultado.getText()
    }
    async selecionarOpcao(txtOpcao) {
        await this.dropdown.click()
        const opcao = $(`//android.widget.CheckedTextView[@resource-id='android:id/text1' and @text='${txtOpcao}']`)
        await opcao.click()
    }
    async validarOpcao() {
        return await this.dropdown.getText()
    }
}

export default new FormsPage();