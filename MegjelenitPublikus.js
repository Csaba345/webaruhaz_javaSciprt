export default class MegjelenitPublikus{
    #lista
    constructor(lista,szuloElem){
        this.#lista=lista
        this.szuloElem=szuloElem
        this.tabalazatmegjelenit()
    }
    tabalazatmegjelenit(){
        this.#lista.array.forEach((elem ,index) => {
            new KartyaAdmin(elem,index,this.szuloElem)
        });
    }
}