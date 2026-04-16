export default class KartyaPublikus{
    #obj={};
    constructor(obj={kep, nev,ar},index,szuloElem){
        this.#obj=obj
        this.index=index
        this.szuloElem=szuloElem
        this.kartyamejelenit()
    }
    kartyamejelenit(){
        let kod =`
            <div class="termek">
            <img src="${this.#obj.kep}" alt="${this.#obj.nev}">
            <p>${this.#obj.nev}</p>
            <p>${this.#obj.ar}</p>
            <button>Kosárba</button>
        `
    }
    kosarbaesemeny(){
        const buttonElem=document.querySelector(".termek")
        console.log(buttonElem)
        buttonElem.addEventListener("click",(event)=>{
            console.log("event.target",event.target)
            console.log("this",this)
            this.sajatEsemeny()
        })
    }

    sajatEsemeny(){
        const sajt =  new CustomEvent("Kosárba",{detail:this.index})
        window.dispatchEvent(sajt)
    }

    getObj(){
        return this.#obj
    }
}