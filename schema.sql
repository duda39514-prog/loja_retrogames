
CREATE DATABASE IF NOT EXISTS db_cerebro_acao;

USE db_cerebro_acao;

CREATE TABLE IF NOT EXISTS agendamentos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    dia_semana VARCHAR(20) NOT NULL,
    horario TIME NOT NULL,
    criado_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

SELECT * FROM agendamentos;

INSERT INTO agendamentos (dia_semana, horario) VALUES
('Segunda', '14:00:00'),
('Quarta', '15:00:00'),
('Sexta', '16:00:00');