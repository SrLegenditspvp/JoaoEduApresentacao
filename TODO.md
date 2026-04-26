# TODO - Correções Portfólio

## Concluído
- [x] Corrigir HTML quebrado (divs não fechadas) que deslocam o avatar
- [x] Corrigir estrutura do modal (adicionar botões GitHub/Docs e fechar tags)
- [x] Deixar imagem do avatar redonda (CSS)
- [x] Remover botões GitHub e Documentação do modal
- [x] Testar visualização no navegador

## Detalhes das correções no index.html
1. Hero: fechar `hero-content` antes de `hero-visual` (tornar irmãos)
2. Sobre: fechar `about-cards`, `about-grid`, `section-container`
3. Tech: fechar `bento-grid`, `section-container`
4. Projetos: fechar `projects-grid`, `section-container`
5. Contato: fechar `contact-grid`, `section-container`
6. Modal: fechar `modal-section`, `modal-body`, `modal-content`, `modal-overlay`; adicionar `.modal-buttons` com links GitHub e Docs

