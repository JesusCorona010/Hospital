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

-- Datos de prueba SIN estandarizar (para practicar limpieza / ETL)

INSERT INTO pacientes (nombre, fecha_nacimiento, telefono, email) VALUES
-- Fechas en formatos distintos (algunos motores de BD las rechazarán si la columna es DATE estricta)
('  MARÍA fernández ', '14/05/1990', '222-123-4567', 'MARIA.FERNANDEZ@MAIL.COM'),
('Jose Garcia', '1990.05.14', '(222) 765 4321', 'jose_garcia@@mail.com'),
('juan CARLOS Torres', '05-14-1990', '2221234567 ', ' juan.torres@mail.com'),
('Rosa Jiménez', '14 de mayo de 1990', '52-222-123-4567', 'rosa.jimenezmail.com'), -- falta @
('Pedro   Sánchez', '1990/05/14', '222.123.4567', 'pedro sanchez@mail.com'), -- espacio en email
('', '1990-05-14', '2221234567', 'sinnombre@mail.com'), -- nombre vacío
('Laura Ruiz', '32/13/1990', '2221234567', 'laura.ruiz@mail.com'), -- fecha inválida (día/mes fuera de rango)
('Carlos Núñez', NULL, '2221234567', 'carlos.nunez@mail.com'), -- fecha nula
('Andrea Ortiz', '1990-05-14', 'no tiene', 'andrea.ortiz@mail.com'), -- teléfono como texto
('Miguel Ángel De la Cruz', '1990-05-14', '2221234567', NULL), -- email nulo
('Sofía Castañeda', '1990-05-14', '+52 222 123 4567 ext. 12', 'sofia.castañeda@mail.com'), -- ñ en email
('Fernando123 Gómez', '1990-05-14', '12345', 'fernando@mail'), -- número en nombre, tel corto, dominio incompleto
('  ', '1990-05-14', '2221234567', 'espacios@mail.com'), -- nombre solo espacios
('Verónica Reyes', '14-05-90', '222 1234567', 'veronica.reyes@mail..com'), -- año de 2 dígitos, doble punto en email
('Ricardo "El Rayo" Flores', '1990-05-14', '2221234567', 'ricardo.flores@mail.com'); -- comillas/apodo en nombre

INSERT INTO medicos (nombre, especialidad) VALUES
('dra.  gonzalez', 'medicina general'), -- minúsculas, doble espacio
('DR RAMOS', 'CARDIOLOGIA'), -- sin punto, mayúsculas
('Dra. Salazar,', 'Pediatria '), -- coma extra, espacio final
('Dr. Ángel Vázquez', 'Ginecología/Obstetricia'), -- diagonal, acentos
('doctor Torres', NULL), -- especialidad nula
('', 'Traumatología'), -- nombre vacío
('Dr. J. Hernández', 'medicina  interna'), -- doble espacio
('DRA. LUCIA MENDEZ', 'PEDIATRIA/NEONATOLOGIA'),
('Dr Perez Jr.', 'Medicina General'),
('Dra. Contreras', '   '); -- especialidad solo espacios