class cadastroPage {
    get menuLogin() {
        return $('~Login');
    }
    get paginaCadastro() {
        return $('~button-sign-up-container');
    }

    async abrirPaginaCadastro() {
        await this.menuLogin.click();
        await this.paginaCadastro.click();
    }

    get campoEmail() {
        return $('~input-email');
    }
    get campoSenha() {
        return $('~input-password');
    }
    get campoConfirmarSenha() {
        return $('~input-repeat-password');
    }
    get botaoRegistrar() {
        return $('~button-SIGN UP');
    }

    async preencherCadastro(email, senha, confirmarSenha) {
        await this.campoEmail.clearValue();
        await this.campoEmail.setValue(email);
        await this.campoSenha.clearValue();
        await this.campoSenha.setValue(senha);
        await this.campoConfirmarSenha.clearValue();
        await this.campoConfirmarSenha.setValue(confirmarSenha);
        await this.botaoRegistrar.click();
    }

    get mensagemSucesso() {
        return $('id=android:id/message');
    }
    get mensagemErroEmail() {
        return $('android=new UiSelector().text("Please enter a valid email address")');
    }
    get mensagemErroSenhaFraca() {
        return $('android=new UiSelector().text("Please enter at least 8 characters")');
    }
    get mensagemErroSenhasDiferentes() {
        return $('android=new UiSelector().text("Please enter the same password")');
    }

    async obterMensagemSucesso() {
        return await this.mensagemSucesso.getText();
    }
    async obterMensagemErroEmail() {
        return await this.mensagemErroEmail.getText();
    }
    async obterMensagemErroSenhaFraca() {
        return await this.mensagemErroSenhaFraca.getText();
    }
    async obterMensagemErroSenhasDiferentes() {
        return await this.mensagemErroSenhasDiferentes.getText();
    }
}

export default new cadastroPage();