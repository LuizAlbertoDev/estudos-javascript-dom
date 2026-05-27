// 🎯 Desafio: Crie a lógica da calculadora de soma!
//
// Passos que você deve seguir:
//
// 1. Selecione os elementos do HTML:
//    - Os dois inputs (#numero1 e #numero2)
//    - O botão (#botao-somar)
//    - O parágrafo do resultado (#resultado)
const numero1 = document.querySelector("#numero1")
const numero2 = document.querySelector("#numero2")
const btnSomar = document.querySelector("#botao-somar")
const resultado = document.querySelector("#resultado")
//
// 2. Adicione um evento de clique (click) no botão.
// 3. Dentro da função de clique:
//    - Pegue o valor do primeiro input e do segundo input.
//    - ATENÇÃO: Os valores que vêm do input são sempre TEXTO (String). 
//      Se você fizer "2" + "3", o JS vai juntar e dar "23".
//      Para evitar isso, converta os valores para número usando a função Number().
//      Exemplo: const valor1 = Number(input1.value);
//    - Some os dois números.
//    - Altere o texto do parágrafo de resultado (#resultado) para mostrar a soma.
//      Exemplo: resultado.textContent = "Resultado: " + soma;
btnSomar.addEventListener("click",()=>{
    const n1 = Number(numero1.value.trim())
    const n2 = Number(numero2.value.trim())
    resultado.textContent = `Resultado: ${n1 + n2}`
})
