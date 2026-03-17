class SwipePage {
    get menuSwipe() { return $("~Swipe") }

    async abrirMenuSwipe() {
        await this.menuSwipe.click()

    }
}
export default new SwipePage();