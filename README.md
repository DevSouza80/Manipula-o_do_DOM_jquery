# 📚 Estudo de jQuery - Manipulação do DOM

Este repositório tem como objetivo demonstrar, na prática, como utilizar métodos do **jQuery** para manipulação de elementos no DOM.

---

## 🚀 O que você vai aprender

Neste projeto você verá exemplos de:

* Adicionar elementos ao DOM
* Inserir conteúdo antes e depois de elementos
* Manipular estilos dinamicamente
* Remover elementos da página
* Trabalhar com seletores e índices (`eq()`)

---

## 📁 Estrutura do Projeto

```
📦 jquery-dom-study
 ┣ 📜 index.html
 ┗ 📜 functions.js
```

---

## 🧠 Conceitos Utilizados

### 🔹 append()

Adiciona conteúdo **no final** do elemento selecionado.

### 🔹 prepend()

Adiciona conteúdo **no início** do elemento.

### 🔹 before() e after()

Insere conteúdo **antes ou depois** do elemento.

### 🔹 insertBefore() / insertAfter()

Versão inversa dos métodos acima.

### 🔹 remove()

Remove elementos do DOM.

### 🔹 eq()

Seleciona um elemento específico pelo índice.

---

## 💻 Código do Projeto

### 📄 index.html

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Estudo jQuery</title>

    <!-- jQuery CDN -->
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>

    <style>
        body {
            font-family: Arial, sans-serif;
            padding: 20px;
        }

        .box {
            background: #eee;
            padding: 20px;
            margin: 10px 0;
            border-radius: 5px;
        }
    </style>
</head>
<body>

    <h1>Estudo de Manipulação DOM com jQuery</h1>

    <div class="box">Box 1</div>
    <div class="box">Box 2</div>
    <div class="box">Box 3</div>

    <script src="functions.js"></script>
</body>
</html>
```

---

### 📄 functions.js

```javascript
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
```

---

## ▶️ Como executar

1. Baixe ou clone o repositório:

```
git clone https://github.com/seu-usuario/jquery-dom-study.git
```

2. Abra o arquivo `index.html` no navegador

3. Observe o comportamento dos elementos na tela

---

## 💡 Dica de Estudo

Descomente os trechos no `functions.js` um por vez para entender o comportamento de cada método.

---

## 📌 Conclusão

Este projeto é ideal para quem está começando com jQuery e quer entender como manipular elementos de forma dinâmica.

---

## ✍️ Autor

Pedro Souza
