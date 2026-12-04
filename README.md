# Buquê 3D em ASCII — Amor Digital

Um buquê de flores 3D giratório, renderizado em arte ASCII no canvas, feito com HTML, CSS e JavaScript puro.

## Como executar

Abra o arquivo `buque_3d.html` em um navegador moderno.

## Controles

- **Espaço**: pausar/retomar o giro
- **+ / -**: aumentar/diminuir a velocidade
- **I**: inverter o sentido do giro
- **M**: trocar para a próxima mensagem
- **Zoom + / -**: aproximar/afastar
- **Arrastar**: girar manualmente
- **Scroll**: zoom

> Em telas mobile, os botões de controle ficam ocultos e apenas a mensagem é exibida.

## Estrutura do projeto

- `buque_3d.html` — página principal
- `css/buque_3d.css` — estilos e layout
- `js/buque_3d.js` — modelo 3D do buquê, renderização ASCII e animação

## Personalização

- **Dedicatória (topo):** edite o texto em `.top-caption` no `buque_3d.html`.
- **Mensagens:** edite o array `MENSAJES` em `js/buque_3d.js`.
- **Flores (tipos, cores, quantidade e posição):** ajuste `FLOWER_TYPES` e `flowerLayout` em `js/buque_3d.js`.
- **Papel/caule/folhas:** ajuste a função `buildBouquetModel()` em `js/buque_3d.js`.
