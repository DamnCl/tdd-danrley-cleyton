
const ContaBancaria = require('./ContaBancaria'); 

describe('ContaBancaria', () => {

    test('deve criar uma conta com saldo inicial zero', () => {
        // 1 - Cria a conta
        const conta = new ContaBancaria();

        
        expect(conta.getSaldo()).toBe(0); // Falha porque getSaldo() 
    });

    test('deve permitir sacar um valor positivo e reduzir o saldo', () => {
        // 1 - inicia o teste
        const conta = new ContaBancaria();
        conta.depositar(100); // Saldo inicial de 100
        const valorSaque = 50;

        
        conta.sacar(valorSaque); // Este método ainda não existe

        // 2-  verifica
        expect(conta.getSaldo()).toBe(50); 
    });

});