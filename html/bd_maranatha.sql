CREATE DATABASE maranatha_aragua;
CREATE TABLE contactos_nuevos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_apellido VARCHAR(255) NOT NULL,
    edad INT NOT NULL,
    direccion VARCHAR(255),
    telefono VARCHAR(20) NOT NULL,
    peticion_oracion VARCHAR(50) NOT NULL,
    peticion_texto TEXT,
    como_enteraste VARCHAR(50) NOT NULL,
    como_enteraste_otro VARCHAR(255),
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE contactos_miembros (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_apellido VARCHAR(255) NOT NULL,
    edad INT NOT NULL,
    telefono VARCHAR(12) NOT NULL, 
    area_servicio VARCHAR(50) NOT NULL,
    direccion VARCHAR(255),
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);