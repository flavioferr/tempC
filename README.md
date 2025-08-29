TempC – Aplicativo de Clima

Este é um projeto em React que utiliza a WeatherAPI
para buscar e exibir informações meteorológicas em tempo real.
O usuário pode pesquisar pelo nome de uma cidade, visualizar os dados atuais e ter o último local salvo automaticamente no LocalStorage.


Tecnologias Utilizadas

React

TailwindCSS

Lucide-React
 (ícones)

Sonner
 (notificações)

WeatherAPI
 (dados meteorológicos)



 Instalação

Clone o repositório:

git clone https://github.com/seu-usuario/tempC.git
cd tempC


Instale as dependências:

npm install

Configuração da API

Crie um arquivo .env na raiz do projeto e adicione sua chave da WeatherAPI:

VITE_KEY_API=SUA_CHAVE_AQUI


Você pode gerar sua chave gratuita em: WeatherAPI
.

Executando o Projeto
npm run dev


O projeto será iniciado em:
 http://localhost:5173


 Estrutura do Projeto
src/
├── App.jsx        # Componente principal
├── Dados.jsx      # Componente para exibir informações do clima
├── assets/        # Logo e imagens

