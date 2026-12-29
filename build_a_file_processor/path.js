const path = require("path");
//retorna o caminho absoluto do arquivo atual
console.log(__filename);
//retorna o caminho absoluto do diretorio que contem o arquivo
console.log(__dirname);
//para mostrar o  nome do arquivo
console.log(path.basename(__filename));
//mostra o caminho da pasta e nome do diretorio atual
console.log(path.dirname(__dirname));
//mostra a extensao do arquivo
console.log(path.extname(__filename));

const parsedFile= path.parse(__filename);

console.log(parsedFile);


