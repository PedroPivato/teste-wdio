class DragPage {
    get menuDrag() { return $("~Drag") }

    async abrirMenuDrag() {
        await this.menuDrag.click()
    }

    get pecas() { return $$("~drag-l1, ~drag-c1, ~drag-r1, ~drag-l2, ~drag-c2, ~drag-r2, ~drag-l3, ~drag-c3, ~drag-r3") }
    get destinos() { return $$("~drop-l1, ~drop-c1, ~drop-r1, ~drop-l2, ~drop-c2, ~drop-r2, ~drop-l3, ~drop-c3, ~drop-r3") }

    async arrastarPeca(peca, destino) {
        await peca.dragAndDrop(destino);
    }

    async arrastarTodasAsPecas() {
        const ids = ['l1', 'c1', 'r1', 'l2', 'c2', 'r2', 'l3', 'c3', 'r3'];

        for (const id of ids) {
            const peca = await driver.$(`~drag-${id}`);
            const destino = await driver.$(`~drop-${id}`);
            await peca.dragAndDrop(destino);
        }
    }

    get telaSucesso() {
        return $('android=new UiSelector().text("Congratulations")');
    }
}


export default new DragPage();  