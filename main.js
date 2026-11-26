const main = document.querySelector("main")
const classes = ["grama", "coelho", "raposa"]
const mapaFront = []
class Mapa {
    static mapa_tamanho = 81
    static mapa_posicoes = [
        ["a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9"],
        ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9"],
        ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9"],
        ["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9"],
        ["e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9"],
        ["f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9"],
        ["g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8", "g9"],
        ["h1", "h2", "h3", "h4", "h5", "h6", "h7", "h8", "h9"],
        ["i1", "i2", "i3", "i4", "i5", "i6", "i7", "i8", "i9"]]
}
class animais {
    static herbivoros = [];
    static carnivoros = [];
    addHerb(animal) {
        this.herbivoros.push(animal)
    }
    addCar(animal) {
        this.carnivoros.push(animal)
    }
    morreu(animal) {
        if (animal.tipo == "herbivoro") {
            for (let i = 0; i < this.herbivoros.length; i++) {
                if (this.herbivoros[i].id == animal.id) {
                    this.herbivoros.slice(i, 1)
                    return
                }
            }
        } else {
            for (let i = 0; i < this.carnivoros.length; i++) {
                if (this.carnivoros[i].id == animal.id) {
                    this.carnivoros.slice(i, 1)
                    return
                }
            }
        }
    }
    spawm() {
        const linha = Math.floor(Math.random() * 9) + 1
        const coluna = Math.floor(Math.random() * 9) + 1
    }
    nascimento(animal, mae) {
        const linha = mae.posicao[0];
        const coluna = mae.posicao[1];
        animal.posicao = [linha, coluna]
    }
}
class coelho {
    qual;
    id;
    posicao = [];
    constructor() {
        this.qual = "coelho"
        this.id = Math.floor(Math.random() * 100000) + 1
    }
    mover() {
        const sorteio = Math.floor(Math.random() * 10) + 1
    }
    reproduzir() {
        animais.nascimento(animais.addHerb(new coelho()), this)
    }
}
class raposa {
    qual;
    constructor() {
        this.qual = "raposa"
    }
}
const sentido = (numero) => {
    if (numero %= 0) {
        if (numero >= 5) {
            return 'esquerda'
        } else {
            return 'direita'
        }
    } else {
        if (numero >= 5) {
            return 'cima'
        } else {
            return 'baixo'
        }
    }
}
const traduzir_mapa = (pos) => {
}
const animalPgrama = (pos) => {
    const junto = pos[0] + pos[1]
    for (let i = 0; i < mapaFront.length; i++) {
        if (mapaFront[i].id == junto) {
            const classe = mapaFront[i].className
            mapaFront[i].classList.replace(classe, "grama")
            return
        }
    }
}
const gramaPanimal = (pos, animal) => {
    const junto = pos[0] + pos[1]
    for (let i = 0; i < mapaFront.length; i++) {
        if (mapaFront[i].id == junto) {
            mapaFront[i].classList.replace("grama", animal.qual)
            return
        }
    }
}
const criar_mapa = () => {
    try {
        const template = document.querySelector('template')
        for (let index = 0; index <= 8; index++) {
            for (let i = 0; i <= 8; i++) {
                const div = template.content.cloneNode(true)
                let a = div.firstElementChild
                a.id = Mapa.mapa_posicoes[index][i]
                main.append(div)
            }
        }
    } catch (e) { console.error(e) }
}
const iniciar = () => { }
criar_mapa()