import { Telefone, Endereco, Cliente, Empresa } from './RI4-modulo.js'

const enderecoEmpresa = new Endereco('SP', 'São José dos Campos', 'Av Andrômeda', '1000')
const empresa = new Empresa('Amazon.com.br LTDA', 'Amazon', '15.436.940/0001-03', enderecoEmpresa)

empresa.adicionarTelefone(new Telefone('12', '39184726'))
empresa.adicionarTelefone(new Telefone('12', '996204817'))

const enderecoJoao = new Endereco('SP', 'São José dos Campos', 'Av Andrômeda', '987')
const joao = new Cliente('João', '052.318.647-90', enderecoJoao)
joao.adicionarTelefone(new Telefone('12', '997413826'))
joao.adicionarTelefone(new Telefone('12', '32815479'))

const enderecoGabriel = new Endereco('SP', 'São José dos Campos', 'Av Andrômeda', '412')
const gabriel = new Cliente('Gabriel', '184.729.503-11', enderecoGabriel)
gabriel.adicionarTelefone(new Telefone('12', '988264719'))
gabriel.adicionarTelefone(new Telefone('12', '33472918'))

const enderecoBarbara = new Endereco('SP', 'São José dos Campos', 'Av São João', '789')
const barbara = new Cliente('Barbara', '310.482.976-55', enderecoBarbara)
barbara.adicionarTelefone(new Telefone('12', '991847263'))
barbara.adicionarTelefone(new Telefone('12', '34926817'))

const enderecoMarcia = new Endereco('SP', 'São José dos Campos', 'Av Andrômeda', '452')
const marcia = new Cliente('Márcia', '628.914.735-02', enderecoMarcia)
marcia.adicionarTelefone(new Telefone('12', '993627148'))
marcia.adicionarTelefone(new Telefone('12', '32748619'))

const enderecoRafael = new Endereco('SP', 'São José dos Campos', 'Rua Iguaçu', '100')
const rafael = new Cliente('Rafael', '793.156.284-49', enderecoRafael)
rafael.adicionarTelefone(new Telefone('12', '994718362'))
rafael.adicionarTelefone(new Telefone('12', '31629487'))

empresa.adicionarCliente(joao)
empresa.adicionarCliente(gabriel)
empresa.adicionarCliente(barbara)
empresa.adicionarCliente(marcia)
empresa.adicionarCliente(rafael)

console.log(empresa.detalhe())
