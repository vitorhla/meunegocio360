-- Corrige colunas CHAR → VARCHAR no PostgreSQL
-- O PostgreSQL converte CHAR internamente para bpchar, mas o Hibernate espera VARCHAR.
-- Migrations V4 original usava CHAR; esta migration corrige o tipo.

ALTER TABLE empresa
    ALTER COLUMN cnpj TYPE VARCHAR(14),
    ALTER COLUMN moeda TYPE VARCHAR(3);
