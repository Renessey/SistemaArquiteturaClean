# Language: pt-BR
Funcionalidade: Gerenciamento de Produtos no Estoque
  Como um gerenciador de estoque
  Quero gerenciar os produtos
  Para manter o controle do inventário

  Cenário: Criar um novo produto
    Dado que tenho um formulário de criação de produto
    Quando preencherei o nome "Notebook", preço 2500 e quantidade 10
    Então o produto deve ser criado com sucesso
    E o produto deve ter um ID único

  Cenário: Validar nome obrigatório
    Dado que tenho um formulário de criação de produto
    Quando preencherei o nome vazio, preço 2500 e quantidade 10
    Então devo receber um erro "Nome do produto é obrigatório"

  Cenário: Validar preço positivo
    Dado que tenho um formulário de criação de produto
    Quando preencherei o nome "Notebook", preço -100 e quantidade 10
    Então devo receber um erro "Preço deve ser maior que zero"

  Cenário: Aumentar estoque de produto
    Dado que existe um produto "Notebook" com quantidade 10
    Quando aumentar o estoque em 5 unidades
    Então a quantidade deve ser 15

  Cenário: Diminuir estoque de produto
    Dado que existe um produto "Notebook" com quantidade 10
    Quando diminuir o estoque em 3 unidades
    Então a quantidade deve ser 7

  Cenário: Validar insuficiência de estoque
    Dado que existe um produto "Notebook" com quantidade 10
    Quando diminuir o estoque em 15 unidades
    Então devo receber um erro "Quantidade insuficiente em estoque"

  Cenário: Listar todos os produtos
    Dado que existem 3 produtos no estoque
    Quando solicitar a listagem de produtos
    Então devo receber uma lista com 3 produtos

  Cenário: Obter detalhes do produto
    Dado que existe um produto "Notebook" com ID único
    Quando solicitar os detalhes deste produto
    Então devo receber os dados do produto corretos

  Cenário: Atualizar produto
    Dado que existe um produto "Notebook" com preço 2500
    Quando atualizar o preço para 2800
    Então o produto deve ter o novo preço 2800

  Cenário: Deletar produto
    Dado que existe um produto "Notebook" no estoque
    Quando deletar este produto
    Então o produto não deve mais existir
