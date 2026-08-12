# Solar Sampa — Landing Page

Site institucional da **Solar Sampa Energia LTDA** (Ferraz de Vasconcelos/SP).

## Arquivos

| Arquivo        | Função                          |
|----------------|---------------------------------|
| `index.html`   | Página principal                |
| `styles.css`   | Estilos                         |
| `script.js`    | Menu, formulário, interações    |
| `vercel.json`  | Configuração de deploy (Vercel) |

## Rodar localmente

Abra o `index.html` no navegador ou use um servidor simples:

```bash
# Python
python -m http.server 3000

# Node (se tiver npx)
npx serve .
```

Acesse: http://localhost:3000

## Subir no GitHub

```bash
# 1) Já está com git iniciado e commit inicial.
# 2) Crie um repositório vazio no GitHub (sem README).
# 3) Conecte e envie:

git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
git branch -M main
git push -u origin main
```

## Conectar na Vercel

1. Acesse [vercel.com](https://vercel.com) e entre com a conta GitHub.
2. **Add New Project** → importe o repositório.
3. Framework Preset: **Other** (site estático).
4. Build Command: *deixe vazio*.
5. Output Directory: *deixe vazio* (raiz do projeto).
6. **Deploy**.

A cada `git push` na branch `main`, a Vercel publica de novo automaticamente.

### Domínio próprio (opcional)

Em **Project → Settings → Domains**, adicione seu domínio e siga as instruções de DNS.

## Contato (site)

- **WhatsApp:** (11) 96566-1313  
- **E-mail comercial:** Ajuda@energiasolarsamp.com  
- **Endereço:** Rua São Paulo, 163 — Tanquinho, Ferraz de Vasconcelos/SP · CEP 08532-550  
- **CNPJ:** 60.589.593/0001-03  

## Licença

Uso interno / comercial da Solar Sampa Energia LTDA.
