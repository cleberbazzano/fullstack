Projeto Full Stack Sênior - Gestão de Artistas e Álbuns

Candidato: Cleber Benedito Bazzano Moraes
Vaga: Engenheiro de Computação - Senior
Processo Seletivo: Edital Nº 001/2026/SEPLAG

Sobre o Projeto
Este projeto consiste em uma solução Full Stack para gerenciamento de discografia musical. A aplicação permite o cadastro de artistas e álbuns, upload de capas de discos e integração com sistemas externos. A solução foi containerizada para garantir portabilidade e facilidade de execução.

Tecnologias Utilizadas
Back End:
Linguagem: Java 17
Framework: Spring Boot 3
Banco de Dados: PostgreSQL 15
Migrations: Flyway
Storage (Arquivos): MinIO (Compatível com AWS S3)
Segurança: Spring Security + JWT (JSON Web Token)
Documentação: OpenAPI 3.0 (Swagger)
Front End:
Framework: React.js
Estilização: Tailwind CSS
Gerenciamento de Estado: Context API / Hooks (BehaviorSubject Pattern)
Build Tool: Vite
Infraestrutura:
Containerização: Docker & Docker Compose

Arquitetura da Solução
A aplicação foi desenhada seguindo o padrão de Arquitetura em Camadas (Layered Architecture) e princípios de REST, visando desacoplamento e manutenibilidade.
Camada de Apresentação (Frontend): SPA (Single Page Application) em React que consome a API REST. Implementa o padrão Facade para abstrair a complexidade das chamadas HTTP.
Camada de Controle (Controllers): Exposição dos endpoints REST, versionamento (/v1) e validação de entrada.
Camada de Serviço (Services): Contém toda a regra de negócio, incluindo a lógica de sincronização de regionais e tratamento de arquivos.
Camada de Persistência (Repositories): Acesso ao banco de dados PostgreSQL via Spring Data JPA.
Integração (External): Módulo responsável pela comunicação com APIs externas (Regionais) e Storage (MinIO).

Estrutura de Dados (Banco de Dados)
O esquema do banco foi versionado via Flyway (/db/migration).
Usuario: Gestão de acesso (login/senha).
Artista: Entidade pai, contendo dados básicos do artista.
Album: Entidade filha, vinculada a um artista (N:1), contendo a referência da imagem (URL).
Regional: Tabela de cache local para a integração externa, contendo flag ativo.

Decisões Técnicas
MinIO para Uploads:
Motivo: Simular um ambiente real de Cloud (S3) localmente.
Implementação: As imagens não são salvas no banco (BLOB), mas sim no MinIO. O banco armazena apenas a URL. Para segurança, utilizou-se Presigned URLs com expiração de 30 minutos, evitando exposição pública direta do bucket.
Sincronização de Regionais (Requisito Sênior):
Estratégia: Foi implementado um Scheduled Task que roda periodicamente.
Algoritmo: Para atender ao requisito de "menor complexidade algorítmica", utilizou-se a estrutura de Map (HashMap) para comparação em memória (complexidade próxima a O(n)), evitando consultas aninhadas ao banco (O(n²)).
Registro novo na API -> Insert.
Registro ausente na API -> Update (ativo=false).
Registro alterado -> Update (ativo=false) + Insert (novo).
Autenticação JWT:
Escolhida para manter a API Stateless (sem sessão no servidor), facilitando escalabilidade horizontal se necessário.

Como Executar o Projeto
A aplicação está totalmente dockerizada. Não é necessário instalar Java ou Node.js localmente para rodar, apenas o Docker.

Pré-requisitos
Docker Desktop instalado e rodando.

Git.
Passo a Passo
Clone o repositório:

git clone https://github.com/cleberbazzano/fullstack.git
cd fullstack

Suba os containers:
Na raiz do projeto (onde está o docker-compose.yml), execute:
docker-compose up --build

Aguarde alguns minutos. O Maven irá baixar as dependências do Java e o Node irá baixar as do React.
Acesse a Aplicação:
Frontend (Aplicação): http://localhost:5173
Login: admin
Senha: admin123 (ou a que foi configurada na migration)

Backend (Swagger/Documentação): http://localhost:8080/swagger-ui.html
Utilize o endpoint /auth/login para pegar o token e use o botão "Authorize" no Swagger.
MinIO Console (Arquivos): http://localhost:9001
User: minioadmin
Pass: minioadmin

Status de Implementação
<!-- COMENTÁRIO: Permanecem pendentes a implementação de testes unitários automatizados, visando cobertura mínima e validação isolada das regras de negócio, bem como a camada de comunicação WebSocket, prevista para eventos em tempo real. Tais pendências não afetam a execução atual das funcionalidades implementadas, porém são necessárias para atendimento integral aos critérios de qualidade, manutenibilidade e extensibilidade do sistema. -->
Backend
[x] CRUD de Artistas e Álbuns
[x] Paginação e Ordenação
[x] Upload de Imagens (MinIO)
[x] Segurança (JWT e CORS)
[x] Documentação Swagger
[x] Flyway Migrations
[x] Integração Regionais (Sync Service)
[x] Health Checks (Actuator)
[ ] Testes Unitários <!-- Pendente -->
[ ] WebSocket <!-- Pendente -->

Frontend
[x] Login e Autenticação
[x] Listagem de Artistas (Cards)
[x] Detalhes do Artista e Álbuns
[x] Cadastro e Edição
[x] Upload de Capa

Justificativa de Priorização
<!-- COMENTÁRIO: Devido à complexidade e ao prazo, priorizei a entrega de uma arquitetura sólida (Docker, Segurança, Integração S3 e Sincronização de Regionais), garantindo que o núcleo da aplicação ("Core Business") funcionasse perfeitamente. Recursos como WebSocket e cobertura total de testes unitários foram despriorizados em favor da estabilidade da integração externa e da qualidade do código entregue. -->