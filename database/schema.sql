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

-- Datos de prueba
INSERT INTO pacientes (nombre, fecha_nacimiento, telefono, email) VALUES
('Ana López', '1990-05-14', '2221234567', 'ana.lopez@mail.com'),
('Luis Pérez', '1985-11-02', '2227654321', 'luis.perez@mail.com');

INSERT INTO medicos (nombre, especialidad) VALUES
('Dra. Martínez', 'Medicina General'),
('Dr. Ramírez', 'Pediatría');
