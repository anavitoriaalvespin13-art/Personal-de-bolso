# 💪 Personal de Bolso

Aplicativo mobile que funciona como um **personal trainer e nutricionista de bolso**, criado para ajudar quem quer **ganhar massa** (e também perder peso ou manter), principalmente quem tem rotina corrida e não sabe quanto comer, beber ou como treinar.

Projeto desenvolvido para a disciplina de Desenvolvimento de Aplicativo Mobile (AT2-N2), do curso de Análise e Desenvolvimento de Sistemas.

## 🎯 Problema que resolve

Muita gente magra, e que estuda e trabalha, tem dificuldade para ganhar peso porque:

- não sabe quantas calorias precisa comer por dia;
- esquece de beber água;
- não sabe se o lanche que comeu é suficiente;
- tem medo de fazer exercício errado ou inadequado.

O Personal de Bolso reúne alimentação, água e treino em um só lugar.

## ✨ Funcionalidades

- **Início:** calorias do dia, proteínas, água (com botão para registrar copos) e dica do dia
- **Refeições:** lista de refeições com calorias e macros, filtros Hoje, Semana e Mês
- **Foto da refeição:** abre a câmera para fotografar o prato (análise por IA prevista para a próxima versão)
- **Treinos:** sugestão de treino e detalhe do exercício com séries, repetições, descanso e erros comuns
- **Evolução:** gráfico de peso por período e medidas corporais
- **Perfil e Configurações:** dados pessoais, objetivo e lembretes de água e refeição

> Nesta versão, o app usa **dados de exemplo** para demonstrar as telas e a navegação.

## 🛠️ Tecnologias

- React Native
- Expo (Expo Go)
- JavaScript
- React Navigation (abas e pilha de telas)
- Expo Image Picker (câmera e galeria)
- React Native SVG (gráfico de evolução)

## 🚀 Como rodar o projeto

Pré-requisitos: [Node.js](https://nodejs.org) instalado e o app **Expo Go** no celular.

```bash
# 1. Instalar o Expo
npm install expo@latest

# 2. Instalar as dependências
npx expo install react react-native react-native-screens react-native-safe-area-context @react-navigation/native @react-navigation/bottom-tabs @react-navigation/native-stack expo-status-bar expo-image-picker @expo/vector-icons react-native-svg

# 3. Iniciar o app
npx expo start -c
```

Escaneie o QR Code com o Expo Go. Se o celular não conectar, use `npx expo start --tunnel` (exige login com `npx expo login`).

## 📁 Estrutura do projeto

```
PersonalDeBolsoApp/
├── App.js
└── src/
    ├── assets/       # imagens do app
    ├── components/   # botões, cartões, barras de progresso
    ├── navigation/   # navegação (abas e pilha)
    ├── screens/      # telas do aplicativo
    └── theme/        # cores e espaçamentos
```

## 🔮 Próximos passos

- Login e cadastro reais com API (Node.js + Express) e banco de dados MySQL
- Cálculo automático das metas de calorias e água a partir do perfil
- Análise da foto da refeição com inteligência artificial
- Notificações de lembrete de água e refeição

## ⚠️ Aviso

As informações do app são estimativas e **não substituem** o acompanhamento de nutricionista ou médico.

## 👩‍💻 Autora

Desenvolvido por **Ana Vitória** como projeto acadêmico.


**TELAS**

<img width="148" height="327" alt="image" src="https://github.com/user-attachments/assets/0e48fd93-4e7a-4465-9d67-6a2c20863f8f" />
<img width="158" height="337" alt="image" src="https://github.com/user-attachments/assets/2435a180-a3ce-4451-8756-eeed438f36fd" />
