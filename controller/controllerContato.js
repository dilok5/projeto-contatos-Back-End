//Objetivo: arquivo responsável pela manipulação do BD

const contatoDAO = require('../model/DAO/contato.DAO.js')

//retorna todos os contatos do banco de dados
const getContatos = async function(){
    //cria um objeto do tipo JSON
    let jsonContatos = {};
    //solicita os dados do banco de dados na model
    let dadosContatos = await contatoDAO.selectAllContatos();
    //valida o retorno dos dados
    if(dadosContatos){
        jsonContatos.count = dadosContatos.length;
        jsonContatos.contatos = dadosContatos;
        return jsonContatos
    }else{
        return false;
    }
}

const getContatosByName = async function(nomeContato){
    //cria um objeto do tipo JSON
    let jsonContatos = {};
    //solicita os dados do banco de dados na model
    let dadosContatos = await contatoDAO.selectByNameContato(nomeContato);
    //valida o retorno dos dados
    if(dadosContatos){
        jsonContatos.count = dadosContatos.length;
        jsonContatos.contatos = dadosContatos;
        return jsonContatos
    }else{
        return false;
    }
}

//inserir um novo contato no BD
const setNewContato = async function(contato){
    if  (   contato.nome == '' || contato.nome == undefined ||
            contato.cpf == ''  || contato.cpf == undefined ||
            contato.email =='' || contato.email == undefined
        )
        return false;
    else{
        //encaminha os dados para inserção no BD
        let result = contatoDAO.insertContato(contato);
        if(result)
            return true;
        else
            return false;
    }    
}

//atualizar um contato no BD
const setUpdateContato = async function(contato, idContato){
    if  (   contato.nome == ''  || contato.nome == undefined ||
            contato.cpf == ''   || contato.cpf == undefined ||
            contato.email == '' || contato.email == undefined ||
            idContato == ''     || idContato == undefined
        )
        return false;
    else{
        //adiociona o id no JSON de contato
        contato.id = idContato;

        //encaminha os dados para atualização no BD
        let result = contatoDAO.updateContato(contato);
        if(result)
            return true;
        else
            return false;
    }    
}

//excluir contato
const setDeleteContato = async function(id){
    if (id == '' || id == undefined)
        return false;
    else{
        let result = contatoDAO.deleteContato(id);
        if(result)
            return true;
        else
            return false;
    }
}

module.exports = {
    getContatos,
    setNewContato,
    setUpdateContato,
    setDeleteContato,
    getContatosByName
}