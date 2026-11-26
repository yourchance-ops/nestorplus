# syntax=docker/dockerfile:1

FROM --platform=$BUILDPLATFORM mcr.microsoft.com/dotnet/sdk:10.0-noble AS publish
ARG TARGETARCH
ARG BUILD_CONFIGURATION=Release
WORKDIR /src/nestor
COPY Nestor.csproj ./
RUN dotnet restore Nestor.csproj -a "$TARGETARCH"
COPY . .
RUN dotnet publish Nestor.csproj --no-restore -a "$TARGETARCH" \
    -c "$BUILD_CONFIGURATION" -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:10.0-noble-chiseled-extra AS final
WORKDIR /app
COPY --from=publish /app/publish/ ./
EXPOSE 8080
ENTRYPOINT ["./Nestor"]
