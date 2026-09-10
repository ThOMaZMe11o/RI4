export class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd
        this.numero = numero
    }

    getDdd() {
        return this.ddd
    }
    setDdd(ddd) {
        this.ddd = ddd
    }
    getDddMaiusculo() {
        return this.ddd.toString().toUpperCase()
    }
    getDddMinusculo() {
        return this.ddd.toString().toLowerCase()
    }

    getNumero() {
        return this.numero
    }
    setNumero(numero) {
        this.numero = numero
    }
    getNumeroMaiusculo() {
        return this.numero.toString().toUpperCase()
    }
    getNumeroMinusculo() {
        return this.numero.toString().toLowerCase()
    }
}

export class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado
        this.cidade = cidade
        this.rua = rua
        this.numero = numero
    }

    getEstado() {
        return this.estado
    }
    setEstado(estado) {
        this.estado = estado
    }
    getEstadoMaiusculo() {
        return this.estado.toUpperCase()
    }
    getEstadoMinusculo() {
        return this.estado.toLowerCase()
    }

    getCidade() {
        return this.cidade
    }
    setCidade(cidade) {
        this.cidade = cidade
    }
    getCidadeMaiusculo() {
        return this.cidade.toUpperCase()
    }
    getCidadeMinusculo() {
        return this.cidade.toLowerCase()
    }

    getRua() {
        return this.rua
    }
    setRua(rua) {
        this.rua = rua
    }
    getRuaMaiusculo() {
        return this.rua.toUpperCase()
    }
    getRuaMinusculo() {
        return this.rua.toLowerCase()
    }

    getNumero() {
        return this.numero
    }
    setNumero(numero) {
        this.numero = numero
    }
    getNumeroMaiusculo() {
        return this.numero.toString().toUpperCase()
    }
    getNumeroMinusculo() {
        return this.numero.toString().toLowerCase()
    }
}

export class Cliente {
    #cpf

    constructor(nome, cpf, endereco) {
        this.nome = nome
        this.endereco = endereco
        this.telefones = new Set()
        this.#cpf = cpf
    }

    getNome() {
        return this.nome
    }
    setNome(nome) {
        this.nome = nome
    }
    getNomeMaiusculo() {
        return this.nome.toUpperCase()
    }
    getNomeMinusculo() {
        return this.nome.toLowerCase()
    }

    getCpf() {
        return this.#cpf
    }
    getCpfMaiusculo() {
        return this.#cpf.toUpperCase()
    }
    getCpfMinusculo() {
        return this.#cpf.toLowerCase()
    }

    getEndereco() {
        return this.endereco
    }
    setEndereco(endereco) {
        this.endereco = endereco
    }

    getTelefones() {
        return this.telefones
    }
    adicionarTelefone(telefone) {
        this.telefones.add(telefone)
    }
    removerTelefone(telefone) {
        this.telefones.delete(telefone)
    }
}

export class Empresa {
    #cnpj

    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.razaoSocial = razaoSocial
        this.nomeFantasia = nomeFantasia
        this.endereco = endereco
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()
    }

    getRazaoSocial() {
        return this.razaoSocial
    }
    setRazaoSocial(razaoSocial) {
        this.razaoSocial = razaoSocial
    }
    getRazaoSocialMaiusculo() {
        return this.razaoSocial.toUpperCase()
    }
    getRazaoSocialMinusculo() {
        return this.razaoSocial.toLowerCase()
    }

    getNomeFantasia() {
        return this.nomeFantasia
    }
    setNomeFantasia(nomeFantasia) {
        this.nomeFantasia = nomeFantasia
    }
    getNomeFantasiaMaiusculo() {
        return this.nomeFantasia.toUpperCase()
    }
    getNomeFantasiaMinusculo() {
        return this.nomeFantasia.toLowerCase()
    }

    getCnpj() {
        return this.#cnpj
    }
    getCnpjMaiusculo() {
        return this.#cnpj.toUpperCase()
    }
    getCnpjMinusculo() {
        return this.#cnpj.toLowerCase()
    }

    getEndereco() {
        return this.endereco
    }
    setEndereco(endereco) {
        this.endereco = endereco
    }

    getClientes() {
        return this.clientes
    }
    adicionarCliente(cliente) {
        this.clientes.add(cliente)
    }
    removerCliente(cliente) {
        this.clientes.delete(cliente)
    }

    getTelefones() {
        return this.telefones
    }
    adicionarTelefone(telefone) {
        this.telefones.add(telefone)
    }
    removerTelefone(telefone) {
        this.telefones.delete(telefone)
    }

    detalhe() {
        let texto = "Razão Social: " + this.razaoSocial + "\n"
            + "Nome fantasia: " + this.nomeFantasia + "\n"
            + "----------------\n"

        this.clientes.forEach(function (cliente) {
            texto += "Nome: " + cliente.getNome() + "\n"
            texto += "Estado: " + cliente.getEndereco().getEstado()
                + " cidade: " + cliente.getEndereco().getCidade()
                + " rua: " + cliente.getEndereco().getRua()
                + " numero: " + cliente.getEndereco().getNumero() + "\n"

            cliente.getTelefones().forEach(function (telefone) {
                texto += "ddd: " + telefone.getDdd() + " numero: " + telefone.getNumero() + "\n"
            })

            texto += "\n"
        })

        return texto
    }
}
