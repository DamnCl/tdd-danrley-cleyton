
class ContaBancaria {
    constructor() {
        this.saldo = 0;
    }

    getSaldo() {
        return this.saldo;
    }

    // NOVO MÉTODO (Implementação Mínima)
    depositar(valor) {
        this.saldo += valor; 
    }
}

module.exports = ContaBancaria;