const usuarios =
[ 
    {
        nome:'Natan',
        email:'natan@email.com'
    },
    {
        nome:'Fran', 
        email:'fran@email.com'
    },
    {
        nome:'Livia', 
        email:'livia@email.com'
    },
    {
        nome:'Pedro',
        email:'pedro@email.com'
    }
];
function retornarUsuarios(){
    return usuarios;
}

function adicionarNovousuario(nome){
    usuarios.push(nome);
}

module.exports = {
    retornarUsuarios,
    adicionarNovousuario
}