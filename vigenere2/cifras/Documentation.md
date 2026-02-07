## 🛠 Tecnologias Utilizadas
- **React.js**: Biblioteca para construção da interface.
- **Vite**: Build tool para desenvolvimento rápido.
- **Tailwind CSS**: Framework de estilização utilitária.
- **Lucide React**: Biblioteca de ícones.

---

## 🧮 1. Lógica Matemática (Core)

O coração da aplicação reside nas funções puras de manipulação de strings e aritmética modular.

### 1.1. Função Modular (`mod`)
No JavaScript, o operador `%` retorna o resto da divisão, o que pode gerar números negativos (ex: `-3 % 26 = -3`). Na criptografia, precisamos que o resultado "dê a volta" no alfabeto (ex: `-3` deve virar `23`).

**Solução implementada:**
```javascript
const mod = (n, m) => ((n % m) + m) % m;
````

Esta fórmula garante que o índice do array `alphabet` seja sempre positivo (entre 0 e 25).

### 1.2. Cifra de Vigenère (`vigenereCipher`)

Esta função itera sobre cada letra do texto e aplica um deslocamento baseado na letra correspondente da palavra-chave.

  - **Fluxo:**
    1.  Recebe `text` (mensagem), `key` (chave) e `decrypt` (booleano).
    2.  Itera letra por letra.
    3.  Calcula o índice da letra no alfabeto ($P$) e o índice da letra da chave ($K$).
    4.  **Criptografar:** $C = (P + K) \pmod{26}$.
    5.  **Descriptografar:** $P = (P - K) \pmod{26}$.
    6.  Mantém um contador (`keyIndex`) separado para a chave, garantindo que caracteres não-alfabéticos no texto não "pulem" a sequência da chave.

### 1.3. Cifra de César (`caesarCipher`)

Esta função aplica um deslocamento fixo a todas as letras.

  - **Fluxo:**
    1.  Recebe `shift` (número inteiro).
    2.  Se `decrypt` for verdadeiro, inverte o sinal do deslocamento ($shift = -shift$).
    3.  Aplica a fórmula: $Resultado = (IndiceOriginal + Deslocamento) \pmod{26}$.

-----

## 💻 2. Componentes da Interface

A aplicação é dividida em componentes funcionais para melhor organização.

### 2.1. `VigenereMode`

Gerencia o estado e a UI da cifra de Vigenère.

  - **Validação:** Utiliza Regex (`/^[a-zA-Z]+$/`) para impedir entrada de números ou símbolos na chave e texto, garantindo a integridade matemática da cifra.
  - **Tratamento:** Converte tudo para minúsculo (`toLowerCase`) antes de processar.

### 2.2. `CaesarMode`

Gerencia o estado e a UI da cifra de César.

  - **UX (Experiência do Usuário):** O input numérico aceita apenas valores positivos (`Math.abs`), delegando a lógica de "voltar casas" (subtração) exclusivamente ao botão "Descriptografar". Isso evita a confusão de "dupla negativa" (descriptografar um número negativo).

### 2.3. `CryptoApp` (Main)

Componente pai que gerencia qual modo está ativo (`vigenere` ou `caesar`) através de um *state* simples e renderização condicional.

-----

## 🎨 3. Estilização e Design

O projeto utiliza **Tailwind CSS** para responsividade e design.

  - **Cores Semânticas:**
      - 🔵 Azul: Identidade visual da cifra de Vigenère e ação de Criptografar.
      - 🟣 Roxo: Identidade visual da cifra de César.
      - 🟢/⚫ Cinza/Verde: Ação de Descriptografar.
      - 🔴 Vermelho: Mensagens de erro e validação.

