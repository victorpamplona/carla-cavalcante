# Clínica Carla Cavalcante

Landing page estática em português com atendimento estético e formação profissional.

## Arquivos

- `conteudo.mjs` concentra catálogo, cursos, rede social, localização e WhatsApp.
- `build.mjs` gera o HTML estático e os metadados.
- `dist/estilo.css` e `dist/interacoes.js` controlam a interface responsiva, a navegação e o movimento.
- `dist/assets/` contém arquivos locais. As fotografias e a marca vieram do site atual da clínica. Zodiak e General Sans são fontes Fontshare (ITF Free Font License).
- `vercel.json` configura a publicação estática na Vercel.

O formulário monta uma mensagem com nome, procedimento e observação opcional no navegador. Os dados são encaminhados ao WhatsApp para revisão e envio, sem armazenamento no site.

## Rodar e publicar

1. Execute `node build.mjs` (Node.js 18+).
2. Abra `dist/index.html` ou sirva a pasta `dist` por HTTP.
3. Na Vercel, importe o repositório. A configuração do projeto executa `node build.mjs` e publica `dist`. Para hospedar sem build, envie o conteúdo de `dist`.
4. O canonical e os metadados de compartilhamento apontam para o domínio oficial. Publique esses arquivos no domínio definitivo quando o site for aprovado.

## Conteúdo pendente para a versão definitiva

- Atualize `clinic.visit.address`, `clinic.visit.hours` e, quando houver, `clinic.visit.mapEmbed` em `conteudo.mjs`. O mapa aceita a URL de incorporação fornecida pela opção Compartilhar do Google Maps.
- Confirme a ficha do Google, a nota e o total de avaliações. A prévia usa a captura do briefing. Após a conferência, atualize `clinic.reviews` e ajuste `preview` para `false`. Inclua depoimentos somente com o texto autorizado.
- Confirme o perfil de Instagram, as informações profissionais e comerciais e as fotos definitivas para os cursos.

