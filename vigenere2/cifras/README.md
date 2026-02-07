# 🔐 Criptografia Clássica: César & Vigenère

Uma aplicação web interativa desenvolvida em React para demonstrar o funcionamento das cifras clássicas de criptografia.

## 🚀 Como rodar o projeto localmente

Siga os passos abaixo para baixar, configurar e executar o projeto no seu computador.

### Pré-requisitos
É necessário ter o **Node.js** instalado em sua máquina.
- [Download Node.js](https://nodejs.org/) (Recomendado versão LTS).

### Passo 1: Clonar ou Baixar
Se você baixou o arquivo `.zip`, extraia-o em uma pasta de sua preferência.
Se estiver usando Git, clone o repositório:
```bash
git clone [https://seu-link-do-github-aqui.git](https://seu-link-do-github-aqui.git)
cd nome-da-pasta
````

### Passo 2: Instalar Dependências

Abra o terminal na pasta do projeto e execute o comando abaixo para baixar as bibliotecas necessárias (React, Vite, Tailwind, etc):

```bash
npm install
```

> **Nota sobre o Tailwind:** Este projeto utiliza a versão 3 do Tailwind CSS. Caso tenha problemas de compatibilidade, force a instalação da versão correta com:
> `npm install -D tailwindcss@3.4.17 postcss autoprefixer`

### Passo 3: Executar o Servidor de Desenvolvimento

Para iniciar a aplicação, rode:

```bash
npm run dev
```

Após rodar o comando, o terminal mostrará um link local, geralmente:
👉 `http://localhost:5173/`

Abra este link no seu navegador para usar a aplicação.

-----

## 🧪 Como testar a aplicação

### Testando a Cifra de César

1.  Selecione a aba **César**.
2.  Defina o deslocamento (ex: **3**).
3.  Digite a mensagem: `abc`.
4.  Clique em **Criptografar**. Resultado esperado: `def`.
5.  Clique em **Descriptografar** (com o resultado `def` no input). Resultado esperado: `abc`.

### Testando a Cifra de Vigenère

1.  Selecione a aba **Vigenère**.
2.  Defina a chave: `limao`.
3.  Digite a mensagem: `ataque`.
4.  Clique em **Criptografar**. O sistema gerará o texto cifrado correspondente.
5.  O sistema validará se você digitou números (o que não é permitido nesta implementação clássica) e exibirá um erro se necessário.

## 🛠 Stack Tecnológica

  - React + Vite
  - Tailwind CSS
  - Lucide Icons
