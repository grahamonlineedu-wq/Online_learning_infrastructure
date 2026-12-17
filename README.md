## Tech Stack
- **Framework**: Next.js 14 + TypeScript
- **Database**: Postgres + Prisma
- **Monorepo**: Turborepo + pnpm
- **Auth**: Clerk
- **UI**: Tailwind + shadcn/ui

## Quick Start
<p align="center">
  <img src="docs/setup-screenshot.png" alt="Setup Commands" width="700" />
</p>

```bash
git clone https://github.com/your-org/online_learning_infrastructure.git
cd online_learning_infrastructure
pnpm install
cp .env.example .env
pnpm db:push
pnpm dev
