const calculadoraSoma = function(num, num2){
   return num + num2
}

const calculadoraSubtracao = function(num, num2){
    return num - num2
}

const calculadoraMultiplicacao = function(num, num2){
    return num * num2
}

const calculadoraDivisao = function(num, num2){
    return num / num2
}

let opcao
 do{
    opcao = calculadoraMultiplicacao(5, 3)
    console.log(`resultado = ${opcao}`)
 } while(typeof 5 == "string" && typeof 3 == "string")

 
