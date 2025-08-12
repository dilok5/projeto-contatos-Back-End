/*****************************************************************************************************************************
 * Objetivo: API para realizar requisiões de Contatos da UNIFecaf 
 * 
 */

/*
    MVC - (model, view, controller)

    Model - modelagem de dados (BD)
    Controller - É responsável pela regra de negócio do projeto
    View - É reponsavel pela interação do cliente (usuário)

    Dependências para acesso a banco de dados
    -sequelize
    -prisma 
    -fastfy

    Instalação e configuração do prisma
    npm install prisma --save
    npx prsima init
    npm install @prisma/client

*/

//import das dependências
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

//converte a chegada dos dados em formato JSON
const bodyParserJSON = bodyParser.json();

//criando um objeto do tipo express
const app = express();

app.use((request, response, next) =>{

    //configuração de quem poderá acessar a API (IP ou * todos)
    response.header('Access-Control-Allow-Origin', '*');
    //configuração de quais métodos serão aceitos na API
    response.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');

    app.use(cors());
    next();
})

const controllerContatos = require('./controller/controllerContato.js');

//Endpoints: GET para retornar todos os contatos do BD
app.get('/v1/fecaf/contatos', cors(), async function (request, response, next) {
    let dadosContatos = await controllerContatos.getContatos();

    if(dadosContatos){
        response.status(200);
        response.json(dadosContatos);
    }else{
        response.status(404);
    }
})

//Endpoint: GET retornar os contatos filtrando pelo nome
app.get('/v1/fecaf/contato', cors(), async function(request, response, next) {
    //recebe uma variavel via Query
    let nomeContato = request.query.nome;

    let dadosContato = await controllerContatos.getContatosByName(nomeContato);

    if(dadosContato){
        response.status(200);
        response.json(dadosContato);
    }else{
        response.status(404);
        response.json({"message": "Nenhum item encontrado."})
    }
})

//Endpoint: POST inserir novo contato no BD
app.post('/v1/fecaf/contato', cors(), bodyParserJSON, async function (request, response, next) {
    let dados = request.body;
    
    let result = controllerContatos.setNewContato(dados)

    if(result){
        response.status(201);
        response.json('{"message": "Registro inserido com sucesso."}');
    }
    else
        response.status(404);
    
})

//Endpoint: PUT atualizar um conatato
app.put('/v1/fecaf/contato/:id', cors(), bodyParserJSON, async function(request, response, next) {

    //recebe dados do body e o id do registro
     let dados = request.body;
     let id = request.params.id;
    
    let result = controllerContatos.setUpdateContato(dados, id)

    if(result){
        response.status(200);
        response.json({"message": "Registro atualizado com sucesso."});
    }
    else
        response.status(404);
})

//Endpoint: DELETE excluir um contato
app.delete('/v1/fecaf/contato/:id', cors(), async function (request, response, next) {
    let id = request.params.id;
    let result = controllerContatos.setDeleteContato(id);

    if(result){
        response.status(204);
        response.json({"message": "registro excluído com sucesso."});
    }else
        response.status(404); 
})


//É obrigatório para fazer a API ficar aguaradando ou escutando novas requisições
app.listen(8080, function(){
    console.log('API funcionando e aguardando novas requisições')
})