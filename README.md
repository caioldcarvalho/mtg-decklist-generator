# MTG Decklist Generator

Gerador de decklist para Magic: The Gathering com design inspirado no estilo Avatar: The Last Airbender Jumpstart.

## Recursos

- Escolha qualquer carta como plano de fundo
- Adicione cartas à sua decklist com busca integrada à API do Scryfall
- Preview das cartas ao passar o mouse
- Importação de decklist via Ctrl+V (cole uma lista de cartas)
- Exportação da decklist em formato texto
- Design escuro inspirado nas páginas oficiais da Wizards

## Como Usar

### 1. Iniciar o Servidor Local

```bash
cd /data/data/com.termux/files/home/mtg-decklist-generator
python -m http.server 8000
```

Depois abra seu navegador em: `http://localhost:8000`

### 2. Escolher Carta de Fundo

1. Digite o nome de uma carta no campo "Carta de Fundo"
2. Clique em "Buscar"
3. Selecione a carta desejada dos resultados

### 3. Adicionar Cartas à Decklist

**Método 1: Busca Manual**
1. Digite o nome da carta no campo "Adicionar Carta à Decklist"
2. Escolha a quantidade (padrão: 1)
3. Clique em "Buscar"
4. Selecione a carta dos resultados

**Método 2: Importação com Ctrl+V**
1. Copie uma lista de cartas no formato:
   ```
   4 Lightning Bolt
   2 Counterspell
   1x Black Lotus
   ```
2. Em qualquer lugar da página, pressione Ctrl+V (ou Cmd+V no Mac)
3. Confirme a importação
4. Aguarde enquanto as cartas são buscadas automaticamente

### 4. Preview de Cartas

- Passe o mouse sobre qualquer carta na decklist para ver um preview ampliado no centro da tela

### 5. Exportar Decklist

- Clique no botão "Exportar Decklist (Texto)" para baixar sua lista em formato .txt

### 6. Limpar Decklist

- Clique em "Limpar Decklist" para remover todas as cartas

## Formato de Importação

O sistema aceita os seguintes formatos ao colar (Ctrl+V):

```
4 Lightning Bolt
2x Counterspell
1 Black Lotus
3 x Island
```

Qualquer linha que comece com um número seguido do nome da carta será reconhecida.

## Tecnologias Utilizadas

- HTML5
- CSS3 (Open Sans font, design inspirado em Avatar Jumpstart)
- JavaScript vanilla (ES6+)
- Scryfall API

## Estrutura do Projeto

```
mtg-decklist-generator/
├── index.html      # Estrutura HTML
├── style.css       # Estilos (tema Avatar Jumpstart)
├── script.js       # Lógica e integração com Scryfall API
└── README.md       # Este arquivo
```

## API Scryfall

Este projeto usa a API gratuita do Scryfall (https://scryfall.com/docs/api) para buscar informações e imagens das cartas.

## Design

O design segue o estilo da página oficial do Magic: The Gathering para Avatar: The Last Airbender Jumpstart:
- Tema escuro com fundo preto (#000)
- Cores de destaque: vermelho (#ea3601) e laranja (#ff6000)
- Tipografia: Open Sans
- Bordas sem arredondamento (border-radius: 0)
- Efeitos de brilho (drop-shadow) nos elementos interativos
- Backdrop filters sutis (blur: 2px)
