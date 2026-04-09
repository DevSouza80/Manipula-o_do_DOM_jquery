$(function(){

    // append() - adiciona conteúdo no final
    // $('.box').eq(0).append('<h3>Elemento adicionado dinamicamente</h3>');

    // appendTo()
    // var el = $('<h3>Meu Conteúdo</h3>').appendTo($('.box')).css('color', 'red');

    // prepend() - adiciona no início
    // $('.box').prepend('<h3>Olá mundo</h3>');

    // prependTo()
    // var el = $('<h3>Meu Conteúdo</h3>').prependTo($('.box')).css('color', 'red');

    // Conteúdo antes e depois
    var t = '<p>Meu conteúdo após a div box</p>';

    // $('.box').after(t);
    // $('.box').before(t);

    // insertAfter() e insertBefore()
    // $(t).insertAfter($('.box')).css('color', 'red');
    // $(t).insertBefore($('.box')).css('color', 'red');

    // Remover elemento após 3 segundos
    setTimeout(function(){
        $('.box').eq(1).remove();
    }, 3000);

});
