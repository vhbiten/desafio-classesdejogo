class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome
        this.idade = idade
        this.tipo = tipo
    }

    atacar() {
        const tipo = this.tipo
        let ataque = ""

        if (tipo === "mago") ataque = "magia"
        else if (tipo === "guerreiro") ataque = "espada"
        else if (tipo === "monge") ataque = "artes marciais"
        else if (tipo === "ninja") ataque = "shuriken"

        console.log(`o ${this.tipo} atacou usando ${ataque}`)
    }
}

const heroi1 = new Heroi('Gandalf', 2019, 'mago')
const heroi2 = new Heroi('Aragorn', 87, 'guerreiro')
const heroi3 = new Heroi('Liang', 30, 'monge')
const heroi4 = new Heroi('Hattori', 28, 'ninja')

heroi1.atacar()
heroi2.atacar()
heroi3.atacar()
heroi4.atacar()