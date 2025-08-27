function Cliente(nome, telefoneCelular, email, endereco) {
    this.nome = nome
    this.telefoneCelular = telefoneCelular
    this.email = email
    this.endereco = endereco  

    this.getNone = () => {
        return this.nome
    }

    this.setNome = (novoNome) => {
        return this.nome = novoNome
    }

    this.getTelefoneCelular = () => {
        return this.telefoneCelular
    }

    this.setTelefoneCelular = (novoTelefoneCelular) => {
        return this.telefoneCelular = novoTelefoneCelular
    }

    this.getEmail = () => {
        return this.email
    }

    this.setEmail = (novoEmail) => {
        return this.email = novoEmail
    }

    this.getNumero = () => {
        return this.numero
    }

    this.setNumero = (novoNumero) => {
        return this.numero = novoNumero
    }

    this.NomeUpper =() =>{
        return this.nome.toUpperCase()
    }

    this.NomeLower = () =>{
        return this.nome.toLowerCase()
    }

    this.enderecoUpper = () => {
        return this.endereco.toUpperCase()
    }

    this.enderecoLower = () => {
        return this.endereco.toLowerCase()
    }

    this.emailUpper = () => {
        return this.email.toUpperCase()
    }

    this.emailLower = () => {
        return this.email.toLowerCase()
    }

      this.getDescricao = () => {
        return `
        ----------------
        Informações do Cliente: ${this.nome}
        ----------------
        Telefone:
        DDD: ${this.telefoneCelular.DDD}
        Número: ${this.telefoneCelular.numero}
        ----------------
        Endereço:
        Rua: ${this.endereco.rua}
        Número: ${this.endereco.numeroEndereco}
        Cidade: ${this.endereco.cidade}
        Estado: ${this.endereco.estado}
        ----------------
        `
    }
}

function TelefoneCelular(ddd, numero){
    this.DDD = ddd
    this.numero = numero

    this.getDDD = () => {
        return this.ddd
    }

    this.setDDD = (novoDDD) => {
        return this.ddd = novoDDD
    }

    this.getNumero = () => {
        return this.numero
    }

    this.setNumero = (novoNumero) => {
        return this.numero = novoNumero
    }
}

function Endereco(estado, cidade, rua, numeroEndereco){
    this.estado = estado
    this.cidade = cidade
    this.rua = rua
    this.numeroEndereco = numeroEndereco

    this.getEstado = () => {
        return this.estado
    }

    this.setEstado = (novoEstado) => {
        return this.estado = novoEstado
    }

    this.getCidade = () => {
        return this.cidade
    }
    
    this.setCidade = (novaCidade) => {
        return this.cidade = novaCidade
    }

    this.getRua = () => {
        return this.rua
    }

    this.setRua = (novaRua) => {
        return this.rua = novaRua
    }

    this.getNumeroEndereco = () => {
        return this.numeroEndereco
    }

    this.setNumeroEndereco = (novoNumeroEndereco) => {
        return this.numeroEndereco = novoNumeroEndereco
    }
}

/* CLIENTE 1 */

let telefone = new TelefoneCelular('11', '123456789')
let endereco = new Endereco('SP', 'SJC', 'R. rua', '231')
let cliente = new Cliente('Mariana', telefone, 'email', endereco)

/* CLIENTE 2 */

let telefone2 = new TelefoneCelular('31', '987654321')
let endereco2 = new Endereco('MG', 'Belo Horizonte', 'R. ruazinha', '123')
let cliente2 = new Cliente('Jean', telefone2, 'jean@email.com', endereco2)

/* CLIENTE 3 */

let telefone3 = new TelefoneCelular('2241', '918273645')
let endereco3 = new Endereco('RJ', 'Petrópolis', 'R. ruazona', '312')
let cliente3 = new Cliente('Bruce', telefone3, 'batman@email.com', endereco3)

let lista_clientes = [cliente, cliente2, cliente3]

let clientesOrdenados = lista_clientes.slice().sort(function(a, b) {
    if (a.nome < b.nome) {
        return -1; 
    }
    if (a.nome > b.nome) {
        return 1;   
    }
    return 0;       
});

console.log(clientesOrdenados)
console.log(cliente.getDescricao())