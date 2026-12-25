const {Buffer} = require("node:buffer")
//const buf = Buffer.from("Hello")
//console.log(buf)

//conversão de string para buffer
console.log("Conversão Texto para Buffer: ");
console.log("O texto é: freeCodeCamp ")
const strParaBuffer = Buffer.from("freeCodeCamp");
console.log("Convertido fica: ",strParaBuffer);
//conversão de array de números para buffer
console.log("Conversão Array de Numeros para Buffer: ");
array= [70,82,69,67,79,67,65,77,80];
console.log("O array é ",array);
const arrayParaBuffer =Buffer.from(array);
console.log("Convetido fica: ",arrayParaBuffer);
// é possível acessar elementos indivudalmente do buffer como se fosse um array
console.log("Acessando o primeiro elemento do texto: ",strParaBuffer[0]);
console.log("Acessando o primeiro elemento do array de números: ",arrayParaBuffer[0]);
//é possível usar o toString() para saber o que tem nas variáveis convertidas
console.log("Na variavel e texto convertida temos: ",strParaBuffer.toString());
console.log("Na variável de array convertida temos: ", arrayParaBuffer.toString());
//para criar um buffer é so usar o método alloc()  passando o número de bytes
//o buffer criado possui apenas 00
const algumBuffer = Buffer.alloc(10);
//usando o buffer criado, podemos escrever nele
algumBuffer.write("Hello fCC");
console.log("Acessando o buffer criado: ",algumBuffer)
console.log("Na variavel buffer criada temos: ",algumBuffer.toString());
//se o tamanho alocado for menor do que o passado, a veriavel fica truncada
algumBuffer.write("Hello freeCodeCamp");
console.log(algumBuffer);
console.log(algumBuffer.toString());
//parasaber o tamanho de buffers necessário usa a função byteLength()
console.log(Buffer.byteLength("Hello freeCodeCamp"));




