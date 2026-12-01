-- RF-BE-003: cadastro de clientes.
-- Todo cliente pertence à empresa ativa (RN-01, RNF-096); a empresa NUNCA é informada pelo
-- cliente (resolvida no servidor). O documento é único por empresa, considerando clientes
-- ativos E inativos (RN-03).
CREATE TABLE cliente (
    id              UUID            NOT NULL,
    empresa_id      UUID            NOT NULL,
    tipo_pessoa     VARCHAR(10)     NOT NULL,
    nome            VARCHAR(150)    NOT NULL,
    documento       VARCHAR(14)     NOT NULL,
    email           VARCHAR(160)    NULL,
    telefone        VARCHAR(11)     NULL,
    ativo           BOOLEAN         NOT NULL DEFAULT TRUE,
    criado_em       TIMESTAMP(6)    NOT NULL,
    atualizado_em   TIMESTAMP(6)    NOT NULL,
    versao          BIGINT          NOT NULL,
    -- RN-08 / RNF-BE-26: busca por nome sem distinção de maiúsculas e acentos.
    -- Usa TRANSLATE (função imutável nativa do PostgreSQL) em vez de REPLACE aninhados.
    nome_busca      VARCHAR(150)
                    GENERATED ALWAYS AS (
                        LOWER(
                            TRANSLATE(nome,
                                'áàâãéêíóôúüçÁÀÂÃÉÊÍÓÔÚÜÇ',
                                'aaaaeeioouucAAAAEEIOOUUC'
                            )
                        )
                    ) STORED,
    CONSTRAINT pk_cliente PRIMARY KEY (id),
    CONSTRAINT fk_cliente_empresa FOREIGN KEY (empresa_id) REFERENCES empresa (id),
    CONSTRAINT uk_cliente_empresa_documento UNIQUE (empresa_id, documento)
);

-- RN-08 / RNF-BE-26: índices de busca escopados pela empresa (RNF-BE-23/26).
CREATE INDEX idx_cliente_empresa_nome ON cliente (empresa_id, nome);
CREATE INDEX idx_cliente_empresa_ativo ON cliente (empresa_id, ativo);
CREATE INDEX idx_cliente_empresa_nome_busca ON cliente (empresa_id, nome_busca);
