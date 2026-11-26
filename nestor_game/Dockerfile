# syntax=docker/dockerfile:1

FROM --platform=$BUILDPLATFORM node:24-bookworm-slim AS frontend
WORKDIR /fe
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci --legacy-peer-deps
COPY frontend/ ./
RUN npm run build -- --outDir dist --emptyOutDir

FROM mcr.microsoft.com/dotnet/sdk:10.0-noble AS sdk
ARG TARGETPLATFORM
RUN test "$TARGETPLATFORM" = linux/amd64
WORKDIR /src
COPY Yourchance.Game.API/Yourchance.Game.API.csproj Yourchance.Game.API/

FROM sdk AS publish
ARG PUBLISH_READY_TO_RUN=true
RUN dotnet restore Yourchance.Game.API/Yourchance.Game.API.csproj \
    -r linux-x64 -p:PublishReadyToRun=$PUBLISH_READY_TO_RUN
COPY Yourchance.Game.API/ Yourchance.Game.API/
COPY --from=frontend /fe/dist/ Yourchance.Game.API/wwwroot/
RUN dotnet publish Yourchance.Game.API/Yourchance.Game.API.csproj --no-restore \
    -c Release -r linux-x64 --no-self-contained -o /app/publish \
    -p:UseAppHost=false -p:PublishReadyToRun=$PUBLISH_READY_TO_RUN

FROM sdk AS migrations
RUN dotnet tool install --tool-path /tools dotnet-ef --version 10.0.9
RUN dotnet restore Yourchance.Game.API/Yourchance.Game.API.csproj
COPY Yourchance.Game.API/ Yourchance.Game.API/
RUN /tools/dotnet-ef migrations script --idempotent \
    --project Yourchance.Game.API/Yourchance.Game.API.csproj \
    -o /app/migrate.sql

FROM mcr.microsoft.com/dotnet/aspnet:10.0-noble-chiseled-extra AS cloud-run
WORKDIR /app
COPY --from=publish /app/publish/ ./
EXPOSE 8080
ENTRYPOINT ["dotnet", "Yourchance.Game.API.dll"]

FROM mcr.microsoft.com/dotnet/aspnet:10.0-noble AS db-init
WORKDIR /app
RUN apt-get update \
 && apt-get install -y --no-install-recommends postgresql-client \
 && rm -rf /var/lib/apt/lists/*
COPY --from=migrations /app/migrate.sql ./
COPY seed.sql seed-if-empty.sql ./
COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN sed -i 's/\r$//' /usr/local/bin/docker-entrypoint.sh \
 && chmod +x /usr/local/bin/docker-entrypoint.sh
ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]
CMD ["db-init"]

# Keep the standalone image compatible with the existing Compose deployments.
FROM db-init AS final
COPY --from=publish /app/publish/ ./
EXPOSE 8080
CMD ["serve"]
