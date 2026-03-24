let nome = prompt(`Insira seu nome: `)
let tipo = parseFloat(prompt(`Tipo de conta (1-Corrente, 2-Poupança, 3-Salário): `))
let operacao = parseFloat(prompt(`Operação (1-Saque, 2-Depósito, 3-Consulta): `))
let saldo = parseFloat(prompt(`Saldo atual: `))
let valor = parseFloat(prompt(`Valor da operação: `))

let limite

switch (tipo) {
    case 1:
        limite = 3000
        break
    case 2:
        limite = 1500
        break
    case 3:
        limite = 2000
        break
    default:
        console.log(`Tipo de conta inválido.`)
}

let nomeOperacao

switch (operacao) {
    case 1:
        nomeOperacao = `Saque`
        break
    case 2:
        nomeOperacao = `Depósito`
        break
    case 3:
        nomeOperacao = `Consulta`
        break
    default:
        console.log(`Operação inválida.`)
}

if ((tipo == 1 || tipo == 2 || tipo == 3) && (operacao == 1 || operacao == 2 || operacao == 3)) {

    let mensagem

    switch (true) {
        case operacao == 1 && valor > limite:
            mensagem = `Saque negado --- valor acima do limite diário.`
            break
        case operacao == 1 && valor > saldo:
            mensagem = `Saque negado --- saldo insuficiente.`
            break
        case operacao == 1:
            saldo = saldo - valor
            mensagem = `Saque realizado com sucesso.`
            break
        case operacao == 2:
            saldo = saldo + valor
            mensagem = `Depósito realizado com sucesso.`
            break
        case operacao == 3:
            mensagem = `Consulta realizada.`
            break
    }

    let status = saldo > 0 ? `Saldo positivo` : `Saldo zerado/negativo`

    console.log(`Saldo final: R$ ${saldo.toFixed(2)}`)
    console.log(`${mensagem}`)
    console.log(`${status}`)
}
