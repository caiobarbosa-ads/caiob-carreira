# caiob.com.br

Site de carreira de Caio Barbosa, DevOps & Cloud Engineer. Em português em [caiob.com.br](https://caiob.com.br) e em inglês em [caiob.com.br/en](https://caiob.com.br/en).

*Career website of Caio Barbosa, DevOps & Cloud Engineer. Next.js app shipped as a Docker image, checked by CI on every push, behind Cloudflare and Caddy on an ARM64 cloud VM, with DNS managed by Terraform.*

## Arquitetura

```
Visitante
   │ HTTPS
   ▼
Cloudflare ── DNS gerenciado com Terraform (infra/), proxy e TLS
   │ HTTPS (o IP de origem não é público)
   ▼
VM ARM64 na Oracle Cloud
   └─ Caddy (proxy reverso, certificados automáticos)
        └─ container Docker do site (Next.js standalone, usuário sem root, healthcheck)
```

## Stack

| Camada | Tecnologia |
|---|---|
| Aplicação | Next.js 16 (App Router, páginas estáticas), React 19, TypeScript, Tailwind CSS 4 |
| Contêiner | Docker multi-stage em Alpine, saída `standalone`, roda como usuário `node`, healthcheck em `/health` |
| Borda | Cloudflare (DNS, proxy, TLS) e Caddy |
| Infraestrutura como código | Terraform com o provider oficial do Cloudflare |
| CI | GitHub Actions: varredura de segredos, tipos, lint, build, imagem Docker e Terraform |

## Decisões

- **Bilíngue sem dependências.** Português em `/` e inglês em `/en`, com grupos de rotas do Next.js e um único arquivo de conteúdo tipado (`src/lib/content.ts`). Cada idioma tem o `lang`, o canonical e as alternativas `hreflang` corretas.
- **Tudo estático.** As páginas são geradas no build: nada de banco, API ou variáveis secretas.
- **Cabeçalhos de segurança.** CSP, HSTS, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` e `Permissions-Policy`, definidos em `next.config.ts`.
- **Imagem enxuta.** Build em três estágios; a imagem final leva só a saída `standalone` e os arquivos públicos, roda sem root e funciona em x86_64 e ARM64.
- **Origem protegida.** O proxy do Cloudflare esconde o IP do servidor. Por isso o IP fica fora do repositório: no Terraform, é uma variável lida de um arquivo local ignorado pelo git.
- **DNS como código.** `infra/` descreve os registros do site e do e-mail de contato. Foram importados dos registros existentes, e o `terraform plan` não aponta diferença entre o código e o que está no ar.
- **Deploy com rollback.** A imagem é gerada para o commit publicado e marcada como a versão atual; a anterior continua guardada com outra tag, e voltar é trocar a tag e recriar o container.

## Qualidade

Lighthouse no celular: desempenho 99, acessibilidade 100, boas práticas 100, SEO 100.

## Como rodar

Requer Node.js 24.

```bash
npm ci
npm run dev        # http://localhost:3410
```

Verificações (as mesmas do CI):

```bash
npm run typecheck
npm run lint
npm run build
docker build -t caiob-carreira .
```

### DNS (Terraform)

```bash
cd infra
cp terraform.tfvars.example terraform.tfvars   # preencha o ID da zona e o IP de origem
export CLOUDFLARE_API_TOKEN=...                # token com permissão de DNS na zona
terraform init
terraform plan
```

O estado (`*.tfstate`) e o `terraform.tfvars` ficam fora do git.

## Licença

Código sob a licença MIT. Os textos, o currículo e a marca são de Caio Barbosa e não fazem parte da licença.
