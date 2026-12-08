# Metalúrgica Digital

Projeto desenvolvido para a unidade curricular de Codificação para Front-End, do curso Técnico em Informática para Internet do SESI SENAI.

O Metalúrgica Digital é uma aplicação web criada para facilitar o acompanhamento de equipamentos industriais, permitindo consultar informações das máquinas, verificar seus estados de funcionamento, registrar ordens de serviço e compartilhar comunicados entre os setores.

## 1. Como abrir o projeto

O sistema funciona diretamente no navegador, sem precisar instalar banco de dados ou configurar um servidor.

1. Extraia os arquivos do projeto.
2. Abra a pasta `Metalúrgica Digital`.
3. Localize o arquivo `index.html`.
4. Clique duas vezes nele para abrir no navegador.

## 2. Tecnologias utilizadas

- **HTML5:** estrutura e organização das páginas.
- **CSS3:** cores, estilos e adaptação para diferentes telas.
- **JavaScript:** funcionalidades, filtros, formulários e atualização das informações.
- **LocalStorage:** armazenamento de ordens de serviço, comunicados e rascunhos no próprio navegador.
- **Git:** controle das alterações realizadas durante o desenvolvimento.

## 3. Organização dos arquivos

O projeto está dividido em quatro arquivos principais:

- `index.html`: contém a estrutura das telas e os elementos do sistema.
- `style.css`: responsável pela aparência e organização visual.
- `script.js`: reúne os dados dos equipamentos e as funções do sistema.
- `README.md`: apresenta informações sobre o projeto e seu funcionamento.

## 4. Funcionalidades

O sistema possui quatro áreas principais:

**Monitoramento**

Apresenta os equipamentos cadastrados e seus estados de funcionamento, identificados como OK, Atenção ou Falha. Também permite pesquisar máquinas pelo nome ou código e utilizar filtros por setor e situação.

**Detalhes dos equipamentos**

Exibe informações individuais de cada máquina, incluindo temperatura, corrente, ciclos, vibração, características técnicas e histórico de eventos. Também permite acessar a abertura de uma ordem de serviço.

**Ordens de serviço**

Permite registrar solicitações de manutenção, selecionar o equipamento, definir a prioridade e preencher os dados do solicitante. As ordens emitidas ficam disponíveis para consulta.

**Comunicados**

Possui um mural para publicação de avisos entre os setores, com categorias para Engenharia, Segurança NR-12 e Passagem de Turno.

## 5. Armazenamento dos dados

Os equipamentos são cadastrados diretamente no JavaScript, utilizando uma estrutura de dados com informações de cada máquina.

As ordens de serviço e os comunicados são armazenados no LocalStorage do navegador. O formulário de ordem de serviço também permite salvar um rascunho e recuperar os dados posteriormente.

Como o projeto funciona sem back-end, as informações ficam armazenadas apenas no navegador utilizado e não são compartilhadas entre diferentes dispositivos.

Os dados dos equipamentos são demonstrativos e não representam leituras de máquinas reais.

## 6. Adaptação para diferentes telas

A interface foi organizada para funcionar em computadores, tablets e celulares.

A disposição dos elementos, dos painéis e dos menus se adapta conforme o tamanho da tela, facilitando a utilização em diferentes dispositivos.

Também foram utilizados botões com áreas de toque ampliadas e uma organização visual que ajuda a localizar as informações.

## 7. Acessibilidade

Durante o desenvolvimento, foram considerados alguns cuidados para facilitar a utilização do sistema:

- Organização dos conteúdos com elementos semânticos do HTML5.
- Identificação dos campos dos formulários.
- Contraste entre textos e fundos.
- Destaque visual dos elementos selecionados.
- Identificação dos estados dos equipamentos por texto e cores.
- Adaptação da interface para diferentes tamanhos de tela.
- Uso de botões e campos que permitem interação por teclado.

Essas decisões consideram orientações da WCAG 2.1, que apresenta recomendações para melhorar a acessibilidade de aplicações web.

## 8. Segurança

Os dados preenchidos nos formulários são tratados antes de serem apresentados na interface. Para exibir textos inseridos pelos usuários, é utilizado `textContent`, evitando que conteúdos sejam interpretados diretamente como código HTML.

O projeto não utiliza credenciais ou dados de acesso externos.

## 9. Controle de versão

O Git foi utilizado para acompanhar as etapas de desenvolvimento e registrar as alterações feitas nos arquivos.

Os commits permitem identificar as mudanças realizadas ao longo da construção do sistema, desde a estrutura inicial até os ajustes de funcionamento e aparência.

## 10. Considerações finais

O Metalúrgica Digital reúne, em uma única interface, recursos para acompanhar equipamentos, consultar informações técnicas, organizar solicitações de manutenção e compartilhar comunicados.

A proposta é facilitar o acesso às informações e contribuir para a organização das atividades entre os setores de produção e manutenção.