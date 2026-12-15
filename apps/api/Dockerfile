FROM node:22-alpine

WORKDIR /app

<<<<<<< HEAD
<<<<<<< HEAD
COPY package*.json ./
RUN npm install

COPY prisma ./prisma
RUN npx prisma generate

COPY nest-cli.json tsconfig*.json ./
COPY src ./src
RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "start:prod"]
=======
=======
>>>>>>> d85076634c1b512cfbebc445691ca43ac5848928
RUN corepack enable && corepack prepare pnpm@10.0.0 --activate

COPY package.json pnpm-workspace.yaml pnpm-lock.yaml* turbo.json ./
COPY apps/api/package.json ./apps/api/package.json
COPY packages ./packages
RUN pnpm install --frozen-lockfile || pnpm install

COPY apps/api ./apps/api
RUN pnpm --filter @tableturn/api exec prisma generate
RUN pnpm --filter @tableturn/api build

EXPOSE 3000

CMD ["pnpm", "--filter", "@tableturn/api", "start:prod"]
<<<<<<< HEAD
>>>>>>> d85076634c1b512cfbebc445691ca43ac5848928
=======
>>>>>>> d85076634c1b512cfbebc445691ca43ac5848928
