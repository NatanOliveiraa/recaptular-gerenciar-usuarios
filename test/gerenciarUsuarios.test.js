const {retornarUsuarios, adicionarNovousuario} = require('../src/gerenciarUsuarios');
const {expect} = require('chai');

describe('Testar as funções de gestão de usuarios', ()=>  {
    it('Validar que posso adicionar um novo nome de usuario na lista', ()=>{
        // 1 - adicionar um novo nome na lista de usuario
            adicionarNovousuario(
    {
        nome:'Natan',
        email:'natan@email.com'
    }
                                 );

        // 2- retornar a lista de usuarios na caixa lista de usuarios
            const listaDeUsuarios = retornarUsuarios();
        // 3- Verificar se o novo nome da lista está na última posição da lista
            expect(listaDeUsuarios.at(-1).nome).to.equal ('Natan');
            expect(listaDeUsuarios.at(-1).email).to.equal('natan@email.com');


    });
});