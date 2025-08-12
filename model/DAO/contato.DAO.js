//Objetivo: Arquivo resposável pela manipulação do BD

//import do prisma client
const { PrismaClient } = require("@prisma/client");

//instancia do objeto
const prisma = new PrismaClient();

const selectAllContatos = async function(){
    let sql = 'SELECT * FROM tbl_contatos';

    //$queryRawUnsafe()
    //$queryRaw

    //executa no BD o script SQL de select
    let rsContatos = await prisma.$queryRawUnsafe(sql);
    if(rsContatos.length > 0)
        return rsContatos
    else
        return false;
}

const selectByNameContato = async function(nomeContato){
    let sql = `SELECT * FROM tbl_contatos where nome like '%${nomeContato}%'`;

    //$queryRawUnsafe()
    //$queryRaw
    //executa no BD o script SQL de select
    let rsContatos = await prisma.$queryRawUnsafe(sql);
    if(rsContatos.length > 0)
        return rsContatos
    else
        return false;
};

const insertContato = async function(contato){
    let sql = `insert into tbl_contatos (nome, cpf, email) values ('${contato.nome}', '${contato.cpf}', '${contato.email}')`;

    //$executeRaw()
    //$executeRawUnsafe()
    let result = await prisma.$executeRawUnsafe(sql);

    if(result)
        return true;
    else
        return false;

}

const updateContato = async function(contato){
    let sql = `update tbl_contatos set nome= '${contato.nome}', cpf='${contato.cpf}', email= '${contato.email}'
    where id= ${contato.id}`;

    //$executeRaw()
    //$executeRawUnsafe()
    let result = await prisma.$executeRawUnsafe(sql);

    if(result)
        return true;
    else
        return false;
}

const deleteContato = async function(id){
    let sql = `delete from tbl_contatos where id= ${id}`;

    //$executeRaw()
    //$executeRawUnsafe()
    let result = await prisma.$executeRawUnsafe(sql);

    if(result)
        return true;
    else
        return false;

}

module.exports = {
    selectAllContatos,
    insertContato,
    updateContato,
    deleteContato,
    selectByNameContato
};