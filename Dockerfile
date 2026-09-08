FROM node:20-alpine

LABEL org.opencontainers.image.source=https://github.com/gstar-byte/geokit-cli
LABEL org.opencontainers.image.description="Official Docker Image for GEOKit CLI - Generative Engine Optimization (GEO) & AI SEO Audits"
LABEL org.opencontainers.image.licenses=MIT
LABEL org.opencontainers.image.url=https://geokit.site

WORKDIR /app

COPY package.json ./
COPY bin ./bin
RUN npm install -g .

ENTRYPOINT ["geokit"]
CMD ["--help"]
