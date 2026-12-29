const crypto = require("crypto");
//é possível criarumhash para um dado do tipo texto
const hashSenha = crypto
	.createHash("sha256")
	.update("myStrongPassoword")
	.digest("hex");

console.log("Hash criado: ", hashSenha);

//em createHash apenas uma pessoa com a chave pode verificar o hash
//mistura uma chave secreta ao texto antes de aplicar o algoritmo 

const hashSenhaHmac= crypto
	.createHmac("sha256","secretkey")
	.update("important-secret-message")
	.digest("hex");

console.log("Resutado do createHmac: ",hashSenhaHmac)
