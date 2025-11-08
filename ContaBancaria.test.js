
const ContaBancaria = require('./ContaBancaria'); 

describe('ContaBancaria', () => {

    test('deve criar uma conta com saldo inicial zero', () => {
        // 1. Act (Ação): Cria a conta
        const conta = new ContaBancaria();

        // 2. Assert (Verificar): Espera que o saldo inicial seja 0
        expect(conta.getSaldo()).toBe(0); // (Falha porque getSaldo() não existe)
    });

});