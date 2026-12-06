
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

ARG NEXT_PUBLIC_SUPABASE_URL
ARG NEXT_PUBLIC_SUPABASE_ANON_KEY
ENV NEXT_PUBLIC_SUPABASE_URL=$NEXT_PUBLIC_SUPABASE_URL
ENV NEXT_PUBLIC_SUPABASE_ANON_KEY=$NEXT_PUBLIC_SUPABASE_ANON_KEY

ENV NEXT_TELEMETRY_DISABLED=1
ENV HOSTNAME=0.0.0.0
ENV PORT=3000

# Diagnostic: verify Next.js application files are present
RUN echo "===== PROJECT ROOT =====" && ls -la \
    && echo "===== SRC DIRECTORY =====" && ls -la src \
    && echo "===== SRC/APP DIRECTORY =====" && ls -la src/app \
    && test -f src/app/page.tsx \
    && test -f src/app/layout.tsx

RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "start"]
