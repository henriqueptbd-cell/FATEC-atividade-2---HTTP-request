# Consulta de CEP - Aplicação Web com HTTP Request

# https://fatec-atividade-2-http-request.onrender.com

## 📋 Descrição do Projeto

Aplicação web desenvolvida para a disciplina de **Desenvolvimento Web I** (Prof. Arley Souza - FATEC) que permite consultar informações de endereço a partir de um CEP (Código de Endereçamento Postal) brasileiro, utilizando a API pública **ViaCEP**.

A aplicação integra um servidor **Node.js** com **Express** no backend, consumindo dados de uma API externa através de requisições HTTP com JavaScript no navegador, demonstrando conceitos fundamentais de desenvolvimento web moderno.

---

## 🎯 Objetivos de Aprendizagem

- ✅ Compreender o funcionamento de requisições HTTP em aplicações web utilizando JavaScript
- ✅ Utilizar a função `fetch()` para consumir APIs públicas e trabalhar com dados em JSON
- ✅ Manipular o DOM (Document Object Model) para atualizar dinamicamente o conteúdo da página
- ✅ Implementar validação básica de dados de entrada antes de realizar requisições
- ✅ Exibir diferentes estados da interface (carregamento, erro e sucesso)
- ✅ Integrar front-end dinâmico com um servidor Node.js e Express
- ✅ Publicar aplicações web em serviços de hospedagem em nuvem

---

## 🛠️ Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript para servidor
- **Express.js** (v5.2.1) - Framework web minimalista
- **dotenv** (v17.3.1) - Gerenciamento de variáveis de ambiente

### Frontend
- **HTML5** - Estrutura semântica
- **CSS3** - Estilização com Flexbox
- **JavaScript (ES6+)** - Lógica da aplicação com `fetch()` API
- **Google Fonts** - Tipografia (Roboto)

### Hosting
- **Render** - Plataforma para deploy em nuvem

---

## 📁 Estrutura do Projeto

```
atividade-2-http-request/
├── .env                      # Variáveis de ambiente
├── .gitignore               # Arquivos ignorados pelo Git
├── server.js                # Arquivo principal do servidor
├── package.json             # Dependências e scripts
├── package-lock.json        # Lock file das dependências
├── readme.md                # Este arquivo
└── public/
    ├── pages/
    │   └── index.html       # Página principal da aplicação
    └── assets/
        ├── css/
        │   └── main.css     # Estilos da aplicação
        └── js/
            └── main.js      # Lógica da aplicação (fetch, DOM, validação)
```

---

## 🚀 Como Executar Localmente

### Pré-requisitos
- **Node.js** (versão 16 ou superior)
- **npm** (gerenciador de pacotes)
- **Git** (opcional)

### Passos de Instalação

1. **Clone ou baixe o repositório:**
   ```bash
   git clone <URL-do-repositorio>
   cd atividade-2-http-request
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente:**
   
   Crie um arquivo `.env` na raiz do projeto:
   ```env
   PORT=3000
   ```

4. **Inicie o servidor:**
   
   Para modo desenvolvimento (com hot reload):
   ```bash
   npm run dev
   ```
   
   Ou para modo produção:
   ```bash
   npm start
   ```

5. **Acesse a aplicação:**
   
   Abra seu navegador e acesse: `http://localhost:3000`

---

## 📖 Como Usar a Aplicação

### Interface da Aplicação

1. **Campo de Entrada**: Digite um CEP válido (8 dígitos) ou no formato `XXXXX-XXX`
2. **Busca Automática**: Pressione `Enter` para consultar o CEP
3. **Resultado**: Os dados do endereço serão exibidos dinamicamente

### Exemplo de Uso

- Digite: `01310100` (Avenida Paulista - São Paulo)
- Pressione: `Enter`
- Resultado esperado: Exibição de logradouro, bairro, cidade, complementos, etc.

### Validação

- ✓ CEPs com 8 dígitos são aceitos
- ✓ Caracteres não numéricos são removidos automaticamente
- ✗ CEPs com menos de 8 dígitos exibem mensagem de erro
- ✗ CEPs não encontrados exibem mensagem apropriada

---

## 🔄 Fluxo da Aplicação

```
Usuário digita CEP
        ↓
[Validação - 8 dígitos?]
        ├── ❌ Não: Mensagem de erro
        └── ✓ Sim: Requisição HTTP
                ↓
        [Requisição para ViaCEP API]
                ↓
        Estado: "Consultando CEP..." (carregamento)
                ↓
        [Resposta recebida?]
        ├── ❌ Erro na requisição: Mensagem de erro
        ├── ❌ CEP não encontrado: Mensagem de erro
        └── ✓ Sucesso: Exibe dados do endereço
```

---

## 📡 API ViaCEP

### Endpoint Utilizado
```
GET https://viacep.com.br/ws/{CEP}/json/
```

### Resposta de Sucesso
```json
{
  "cep": "01310-100",
  "logradouro": "Avenida Paulista",
  "complemento": "lado par",
  "bairro": "Bela Vista",
  "localidade": "São Paulo",
  "uf": "SP",
  "ibge": "3550308",
  "gia": "",
  "ddd": "11",
  "siafi": "7107"
}
```

### Resposta de Erro
```json
{
  "erro": true
}
```

### Documentação Oficial
[ViaCEP - Consultoria em Verificação de Endereço](https://viacep.com.br/)

---

## ⚙️ Configuração de Ambiente

### Arquivo `.env`
```env
# Porto em que o servidor será executado
PORT=3000
```

**Nota**: O arquivo `.env` deve estar na raiz do projeto e não deve ser versionado (adicione ao `.gitignore`)

---

## 🌐 Deploy no Render

### Pré-requisitos
- Conta criada no [Render.com](https://render.com)
- Repositório Git público no GitHub

### Passos para Deploy

1. **Faça push do código para GitHub:**
   ```bash
   git push origin main
   ```

2. **No Render Dashboard:**
   - Clique em `New +` → `Web Service`
   - Conecte seu repositório GitHub
   - Configure as variáveis de ambiente:
     ```
     PORT=3000
     ```
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Clique em `Create Web Service`

3. **Acesse a aplicação:**
   - O Render gerará um URL público
   - Compartilhe esse link para apresentação
   - **Link da aplicação em produção**: https://fatec-atividade-2-http-request.onrender.com

---

## 📋 Requisitos Implementados

| Requisito | Status | Descrição |
|-----------|--------|-----------|
| Servidor Node.js + Express | ✅ | Configurado e funcionando |
| Estrutura de pastas | ✅ | Organizada conforme especificação |
| Página HTML | ✅ | Campo de entrada e área de resultado |
| Estilização CSS | ✅ | Layout com Flexbox e design responsivo |
| Requisição HTTP (fetch) | ✅ | Integração com ViaCEP API |
| Validação de CEP | ✅ | Verificação de 8 dígitos |
| Estados da Interface | ✅ | Carregamento, erro e sucesso |
| Interação do Usuário | ✅ | Enter para buscar, limpeza automática |
| Deploy em Nuvem | ✅ | Publicada no Render |
| Variáveis de Ambiente | ✅ | Configuração via `.env` |

---

## 🐛 Tratamento de Erros

A aplicação implementa tratamento robusto de erros:

1. **CEP Inválido**: Formatos incorretos são rejeitados
2. **CEP Não Encontrado**: API retorna erro explícito
3. **Falha de Requisição**: Problemas de conexão são capturados
4. **Campo Vazio**: Resultado é limpo automaticamente

Todas as mensagens de erro são exibidas de forma clara e amigável ao usuário.

---

## 📸 Estados da Interface

### Estado Carregando
```
Consultando CEP...
```

### Estado Erro
```
CEP inválido. Use 8 números (ex: 12345678 ou 1234-5678).
CEP não encontrado
Falha no serviço
```

### Estado Sucesso
```
CEP: 01310-100
Logradouro: Avenida Paulista
Complemento: lado par
Bairro: Bela Vista
Cidade: São Paulo
UF: SP
[...]
```

---

## 📝 Scripts Disponíveis

No arquivo `package.json`:

```json
"scripts": {
  "start": "node server.js",      // Executa em modo produção
  "dev": "node --watch server.js" // Executa com hot reload
}
```

**Uso:**
```bash
npm start  # Modo produção
npm run dev # Modo desenvolvimento
```

---

## 📚 Referências e Recursos

### Documentação
- [MDN - Fetch API](https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API)
- [MDN - DOM Manipulation](https://developer.mozilla.org/pt-BR/docs/Web/API/Document_Object_Model)
- [Express.js Documentation](https://expressjs.com/)
- [Node.js Documentation](https://nodejs.org/)

### Vídeos de Apoio (Fornecidos pela Disciplina)
- [Criação do servidor e da página index](https://youtu.be/kuG1z1ZtMQU)
- [Codificação da requisição HTTP](https://youtu.be/3UCQiA8GytI)
- [Deploy no Render](https://youtu.be/FTS5TVlBDW0)

---

## 🎓 Disciplina

- **Curso**: Desenvolvimento de Sistemas Multiplataforma (DSM)
- **Instituição**: FATEC (Faculdade de Tecnologia)
- **Disciplina**: Desenvolvimento Web I
- **Professor**: Arley Souza
- **Data de Entrega**: 27/03/2026

---

## 📄 Licença

Este projeto foi desenvolvido como atividade acadêmica para fins educacionais.

---

## 👤 Autor

Henrique Camargo - 1º Semestre DSM
Desenvolvido como atividade individual da disciplina de Desenvolvimento Web I.

---

**Última atualização**: 22 de março de 2026
