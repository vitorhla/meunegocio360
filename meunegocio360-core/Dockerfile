# =============================================================================
# MeuNegocio360 Core — Dockerfile para implantação no Render
# =============================================================================
# Estágio 1: build com Maven Wrapper e JDK 17
# =============================================================================
FROM eclipse-temurin:17-jdk AS build

WORKDIR /app

# Primeiro copia apenas os arquivos de build para aproveitar cache de camadas
COPY .mvn .mvn
COPY mvnw pom.xml ./
RUN chmod +x mvnw && ./mvnw -q dependency:go-offline

# Agora copia o código-fonte e compila (pula testes para evitar dependência
# de banco durante o build; os testes já foram executados antes do push)
COPY src src
RUN ./mvnw -q package -DskipTests

# =============================================================================
# Estágio 2: runtime com JRE 17 (imagem final enxuta)
# =============================================================================
FROM eclipse-temurin:17-jre

WORKDIR /app

# Cria usuário não-root (segurança — RNF-022)
RUN groupadd --system --gid 1001 app && \
    useradd --system --gid app --uid 1001 --no-create-home app

COPY --from=build --chown=app:app /app/target/*.jar app.jar

USER 1001

# Metadados (opcionais, visíveis no painel do Render)
LABEL org.opencontainers.image.title="MeuNegocio360 Core" \
      org.opencontainers.image.description="Microsserviço Núcleo — gestão de clientes, serviços e suprimentos" \
      org.opencontainers.image.version="0.0.1-SNAPSHOT"

# O Render injeta a porta pela variável PORT. O application.yaml
# já usa ${PORT:8080} como fallback.
EXPOSE 8080

# Otimizações JVM para ambientes conteinerizados:
#   -XX:+UseContainerSupport       (ativo por padrão no JDK 17, mas explícito)
#   -XX:+ExitOnOutOfMemoryError    (reinicia o container se estourar memória)
#   -Djava.security.egd=file:/dev/./urandom  (acelera inicialização)
ENTRYPOINT ["java", \
            "-XX:+UseContainerSupport", \
            "-XX:+ExitOnOutOfMemoryError", \
            "-Djava.security.egd=file:/dev/./urandom", \
            "-jar", "app.jar"]
