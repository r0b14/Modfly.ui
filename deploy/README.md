# Deploy na VPS

O Caddy do sistema recebe o tráfego HTTPS e repassa para dois containers acessíveis apenas em localhost.

| Serviço   | Domínio                   | Porta local | Container                |
| --------- | ------------------------- | ----------- | ------------------------ |
| Site      | `modfly.design`           | 12310       | Next.js standalone       |
| Storybook | `storybook.modfly.design` | 12311       | nginx, arquivos estáticos |

## Subir ou atualizar

Na raiz do repositório, com o commit desejado em checkout:

```bash
pnpm vps:up
docker compose -f deploy/compose.yml ps
curl -I http://127.0.0.1:12310/
curl -I http://127.0.0.1:12311/
```

O endereço público entra no build: `NEXT_PUBLIC_SITE_URL=https://seu-dominio pnpm vps:up`.

Logs: `docker compose -f deploy/compose.yml logs -f`. Parar: `pnpm vps:down`.

Para voltar a uma versão anterior, faça checkout do commit e rode `pnpm vps:up` novamente.

## Migrar da Vercel

1. Suba os containers e confira as duas portas locais.
2. No DNS, crie registros A (e AAAA, se a VPS tiver IPv6) de `modfly.design`, `www` e `storybook` para o IP da VPS.
3. Quando os nomes resolverem, acrescente [modfly.caddy](modfly.caddy) a `/etc/caddy/routes/robson.caddy`, valide com `caddy validate --config /etc/caddy/Caddyfile` e recarregue o Caddy. O certificado é emitido automaticamente.
4. Confira os domínios sem login e só então desative os projetos na Vercel e remova os arquivos `vercel.json`.
