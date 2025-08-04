/*
    - É usado para criar métodos ou propriedades que pertencem à própria classe, e não às instâncias (objetos) criadas com ela
    - Um método normal é chamado no objeto
    - Um método static é chamado diretamente na classe
    - Não funciona this
*/

class Calculadora {
    static somar(a, b) {
      return a + b
    }
  
    multiplicar(a, b) {
      return a * b
    }
  }
  
  console.log(Calculadora.somar(2, 3))  // 5 ✅ (static)
  const calc = new Calculadora()
  console.log(calc.multiplicar(2, 3))  // 6 ✅ (normal)

  const calc2 = new Calculadora()
  console.log(calc2.somar(2, 3)) // ❌ Erro! Método static não é acessado por objeto