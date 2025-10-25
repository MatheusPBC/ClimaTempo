# Previsão do Tempo

Um site moderno e interativo para consulta de previsão do tempo, construído com React no frontend e Python (FastAPI) no backend.

## Funcionalidades

- **Clima Atual e Previsão de 5 Dias:** Veja a temperatura atual, descrição do tempo e a previsão para os próximos 5 dias para qualquer cidade.
- **Busca com Autocomplete:** Um campo de busca inteligente que sugere cidades enquanto você digita, utilizando a API do Geoapify.
- **Capitais pelo Mundo:** Uma seção que exibe o clima atual em 3 capitais mundiais selecionadas aleatoriamente a cada visita.
- **Carrossel de Dicas:** Um carrossel informativo com dicas e fatos importantes sobre o clima e sustentabilidade.

## Tecnologias Utilizadas

### Frontend
- **React:** Biblioteca principal para a construção da interface de usuário.
- **TypeScript:** Para adicionar tipagem estática e segurança ao código JavaScript.
- **Bootstrap:** Framework CSS para estilização e criação de componentes responsivos.
- **Axios:** Para fazer as requisições HTTP para o backend.
- **Geoapify Geocoder Autocomplete:** Componente React para a funcionalidade de autocomplete na busca de cidades.

### Backend
- **Python:** Linguagem de programação principal do servidor.
- **FastAPI:** Framework web moderno e de alta performance para criar a API.
- **Uvicorn:** Servidor ASGI para executar a aplicação FastAPI.
- **Requests:** Biblioteca para fazer as chamadas para as APIs externas de clima e geocodificação.

### APIs Externas
- **Open-Meteo:** Fornece os dados de previsão do tempo.
- **Nominatim (OpenStreetMap):** Utilizada para converter o nome das cidades em coordenadas (latitude e longitude).
- **Geoapify:** Utilizada para a funcionalidade de autocomplete na busca.

## Como Baixar e Executar o Projeto

Siga os passos abaixo para configurar e executar o projeto em sua máquina local.

### Pré-requisitos

- Node.js e npm (ou Yarn)
- Python e pip

### 1. Clone o Repositório

```bash
git clone <URL_DO_REPOSITORIO>
cd <NOME_DA_PASTA_DO_PROJETO>
```

### 2. Configure o Backend

```bash
# Navegue até a pasta do backend
cd backend

# Crie um ambiente virtual
python -m venv venv

# Ative o ambiente virtual
# No Windows:
.\venv\Scripts\activate
# No macOS/Linux:
source venv/bin/activate

# Instale as dependências
pip install -r requirements.txt

# Inicie o servidor do backend
uvicorn main:app --reload
```
O backend estará rodando em `http://127.0.0.1:8000`.

### 3. Configure o Frontend

Abra um **novo terminal** para executar os seguintes comandos.

```bash
# Navegue até a pasta do frontend
cd frontend

# Instale as dependências
npm install
```

Antes de iniciar, você precisa de uma chave de API do Geoapify para a busca de cidades funcionar.

1.  **Crie um arquivo `.env`** na pasta `frontend`.
2.  Dentro do arquivo `.env`, adicione a seguinte linha, substituindo `<SUA_CHAVE_DE_API>` pela chave que você obteve no site do Geoapify:

    ```
    REACT_APP_GEOAPIFY_API_KEY=<SUA_CHAVE_DE_API>
    ```

3.  Agora, inicie o servidor de desenvolvimento do frontend:

    ```bash
    npm start
    ```

A aplicação web abrirá automaticamente no seu navegador em `http://localhost:3000`.
