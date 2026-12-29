const os = require("os");
//permite saber em qual plataforma está sendo executado o node
console.log(os.platform());
//mostra a arqutetura cpu que o node.js foi compilado
console.log(os.arch());
//retorn o nome oficial do sistema operacional
console.log(os.type());
//retorna a versao do kernel do sistema operacional
console.log(os.release());
//retorna mais detalhes especificos do so que o relase
console.log(os.version());
//retorna um array de objetos com detalhes sobre a logica do nucle da  cpu
console.log(os.cpus());
//mostra o tempo desde que o sistema foi esta ligado
console.log(os.uptime());
//mostrar o total de memoria do sistema em bytes
console.log(os.totalmem());
//mostra a memoria livre em bytes
console.log(os.freemem());
//retornar informacoes sobre o atual usuario do sistema
console.log(os.userInfo());
//retorna um ojeto contento apenas interfaces de redes atribuindo endereços de redes
console.log(os.networkInterfaces());

