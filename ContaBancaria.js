
class ContaBancaria {
    constructor() {
        this.saldo = 0;
    }

    getSaldo() {
        return this.saldo;
    }

    depositar(valor) {
        // 1. Validação de Tipo (Requisito de Qualidade)
        if (typeof valor !== 'number') {
            return false;
        }
        
        // 2. Validação de Valor (Requisito: valores <= 0)
        if (valor <= 0) {
            return false;
        }

        this.saldo += valor;
        return true;
    }
    
}
class ContaBancaria {

    sacar(valor) {
        
        this.saldo -= valor;
    }
}

module.exports = ContaBancaria;
