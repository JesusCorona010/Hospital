-- HOSPITALIA - Módulo de Citas
-- Autor: Carlos Fernando Martínez Hernández (Base de Datos)
-- Motor: PostgreSQL

CREATE TABLE pacientes (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(120) NOT NULL,
    fecha_nacimiento DATE,
    telefono VARCHAR(20),
    email VARCHAR(120)
);

CREATE TABLE medicos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(120) NOT NULL,
    especialidad VARCHAR(80)
);

CREATE TABLE citas (
    id SERIAL PRIMARY KEY,
    paciente_id INTEGER NOT NULL REFERENCES pacientes(id),
    medico_id INTEGER NOT NULL REFERENCES medicos(id),
    fecha_hora TIMESTAMP NOT NULL,
    estado VARCHAR(20) DEFAULT 'pendiente', -- pendiente, confirmada, cancelada
    notas JSONB, -- campo flexible para observaciones clínicas (ver justificación PostgreSQL en Producto 1)
    creado_en TIMESTAMP DEFAULT NOW()
);

-- =========================================================
-- VERSIÓN ESTANDARIZADA (commit de corrección)
-- Mismas filas que el INSERT "sucio" anterior, en el mismo orden
-- =========================================================

INSERT INTO pacientes (nombre, fecha_nacimiento, telefono, email) VALUES
('María Fernández',            '1990-05-14', '2221234567', 'maria.fernandez@mail.com'),
('José García',                '1990-05-14', '2227654321', 'jose_garcia@mail.com'),          -- se corrigió doble @
('Juan Carlos Torres',         '1990-05-14', '2221234567', 'juan.torres@mail.com'),
('Rosa Jiménez',               '1990-05-14', '2221234567', 'rosa.jimenez@mail.com'),          -- se agregó @ faltante, se quitó lada país
('Pedro Sánchez',               '1990-05-14', '2221234567', 'pedro.sanchez@mail.com'),        -- espacio en email -> punto
(NULL,                          '1990-05-14', '2221234567', 'sinnombre@mail.com'),            -- nombre vacío: no se puede inventar
('Laura Ruiz',                  NULL,          '2221234567', 'laura.ruiz@mail.com'),          -- 32/13/1990 es fecha inválida, no se puede corregir con certeza
('Carlos Núñez',                NULL,          '2221234567', 'carlos.nunez@mail.com'),        -- fecha nula original, se mantiene
('Andrea Ortiz',                '1990-05-14', NULL,          'andrea.ortiz@mail.com'),        -- "no tiene" -> NULL, no se inventa número
('Miguel Ángel De la Cruz',     '1990-05-14', '2221234567', NULL),                             -- email nulo original, se mantiene
('Sofía Castañeda',             '1990-05-14', '2221234567', 'sofia.castaneda@mail.com'),       -- se quitó extensión y ñ del email
('Fernando Gómez',              '1990-05-14', NULL,          NULL),                            -- "123" en nombre eliminado; tel (5 dígitos) y email (dominio incompleto) inválidos -> NULL
(NULL,                          '1990-05-14', '2221234567', 'espacios@mail.com'),             -- nombre solo espacios: no se puede inventar
('Verónica Reyes',              '1990-05-14', '2221234567', 'veronica.reyes@mail.com'),       -- año 2 dígitos asumido 1990, doble punto corregido
('Ricardo Flores',              '1990-05-14', '2221234567', 'ricardo.flores@mail.com');       -- se quitó apodo entre comillas

INSERT INTO medicos (nombre, especialidad) VALUES
('Dra. González',        'Medicina General'),
('Dr. Ramos',             'Cardiología'),
('Dra. Salazar',          'Pediatría'),
('Dr. Ángel Vázquez',     'Ginecología/Obstetricia'),
('Dr. Torres',            NULL),                        -- especialidad no proporcionada originalmente
(NULL,                    'Traumatología'),              -- nombre vacío: no se puede inventar
('Dr. J. Hernández',      'Medicina Interna'),
('Dra. Lucía Méndez',     'Pediatría/Neonatología'),
('Dr. Pérez Jr.',         'Medicina General'),
('Dra. Contreras',        NULL);                         -- especialidad solo espacios -> NULL