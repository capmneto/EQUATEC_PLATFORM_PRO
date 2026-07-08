# EQUATEC Platform Pro — Estado Atual (08/07/2026)

## Stack
Next.js 16.2.6 + NextAuth v4 + Prisma 6 + MySQL 8.4 + Docker + Traefik
VPS: 2.24.106.138 | Produção: https://novo.equatec-eng.com.br
GitHub: github.com/capmneto/EQUATEC_PLATFORM_PRO

## REGRA CRÍTICA PARA AGENTES
- NUNCA usar $executeRawUnsafe ou $queryRawUnsafe para tabelas novas
- SEMPRE criar model no prisma/schema.prisma e rodar prisma migrate
- NUNCA fazer deploy direto em main — sempre branch + PR
- NUNCA alterar: Dockerfile, docker-compose.yml, lib/auth.ts, lib/prisma.ts

## Banco de dados — situação real
### Models no Prisma (schema.prisma):
BidProject, BidQuestion, BidAssumption, BidRisk, BidOutput,
BidDisclaimerAcceptance, User, AuditLog, VisitorSession, PageView,
TrackingEvent, Lead

### Tabelas raw SQL (FORA do Prisma — problema a resolver):
construction_projects, construction_diaries, construction_checklists,
construction_documents, construction_payments (lib/obras/*-db.ts)

### Tabelas inexistentes (precisam ser criadas):
- financeiro_contratos_jobs
- financeiro_contratos_processar
- document_ai_documents
- rag_documents, rag_embeddings
- facilmart_orders

## Módulos e estado
- BID AI: COMPLETO
- Obras: API funciona via raw SQL, precisa migrar para Prisma
- Financeiro-Contratos: API parcial, rota /processar não existe
- Document AI: extractor existe, sem persistência
- RAG/Memory: API existe, sem banco
- Facilmart SAC: route stub, sem banco
- Financeiro Pessoal, Cursos, CogniGuard: visual only

## Prioridade de desenvolvimento
1. Consolidação Prisma (obras + financeiro + document-ai + rag)
2. Financeiro-Contratos — Provisão Mensal completa
3. Obras — CRUD e dashboard completo
