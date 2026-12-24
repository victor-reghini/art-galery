# Nave

Site de estudo da história da arte, da arquitetura e da música, em nove salas: Antiguidade, Bizantino, Românico, Gótico, Renascimento, Barroco, Classicismo, Romantismo e Brutalismo.

Cada sala tem uma galeria comentada (a história da obra, a do artista e detalhes marcados na própria pintura), duas maquetes 3D que giram, abrem em corte e viram planta, e uma playlist com links para playlists mais longas.

## Rodar

Não há build nem dependências para instalar. Sirva a pasta com qualquer servidor estático:

```bash
python3 -m http.server 8000
```

E abra `http://localhost:8000`. Abrir o `index.html` direto do disco não funciona, porque o site usa módulos ES.

Para publicar, envie a pasta inteira a uma hospedagem estática. A pasta `ferramentas/` pode ficar de fora.

## Estrutura

| Pasta | O que tem |
| --- | --- |
| `js/dados/` | Todo o conteúdo: salas, obras, artistas, maquetes, música, créditos de imagem e de som |
| `js/maquetes/modelos/` | As 18 maquetes, uma por arquivo, construídas com `js/maquetes/kit.js` |
| `js/app.js` | Rotas e páginas |
| `js/arcos.js` | As nove portas desenhadas em SVG |
| `js/lupa.js`, `js/palco.js`, `js/tocador.js` | Visor de pintura, palco das maquetes e tocador |
| `img/`, `som/`, `fonts/` | Imagens, gravações e letras |
| `ferramentas/` | Scripts que geram imagens, sons e pôsteres, e o que confere o site |

### Acrescentar uma obra

1. Inclua o registro em `js/dados/obras.js` (e o artista em `js/dados/artistas.js`, se for novo).
2. Coloque a imagem em `img/obras/<id>.webp` e a miniatura em `img/obras/<id>-p.webp`.
3. Registre tamanho, autor, licença e fonte em `js/dados/imagens.js`.

Os detalhes de `repare` aceitam `x` e `y` em porcentagem da imagem e o `zoom` da aproximação.

### Conferir

```bash
node ferramentas/confere.cjs
```

Abre todas as páginas em três larguras e aponta erros, imagens quebradas e conteúdo que estoura a tela. Precisa do Playwright.

## Licenças

- **Pinturas:** domínio público. **Fotografias** de esculturas, vitrais e edifícios: domínio público ou Creative Commons.
- **Gravações:** domínio público, Creative Commons ou EFF Open Audio License.
- **Letras:** SIL Open Font License. **three.js:** MIT.

O autor, a licença e a página de origem de cada arquivo estão em `js/dados/imagens.js`, em `js/dados/sons.js` e na página Créditos do site. As fotos e gravações CC BY-SA pedem a mesma licença em versões modificadas; aqui as imagens foram só reduzidas e aparadas, e os sons, convertidos para MP3 com volume igualado.

### Música

Das 73 faixas, 43 têm gravação livre. As que estão em `som/` tocam do próprio site; as outras tocam direto do Wikimedia Commons, menos no visualizador de artefatos do claude.ai, que bloqueia mídia externa e mostra o link "Ouvir". Para guardar mais uma no site, baixe o original da página indicada em `ferramentas/sons.json`, salve com o nome do campo `arq` numa pasta e rode:

```bash
node ferramentas/sons.cjs ferramentas/sons.json pasta-dos-originais
```

As obras do século XX da sala do Brutalismo ainda têm direitos autorais, por isso não tocam no site: há links para ouvi-las em outros serviços.
