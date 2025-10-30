<?php
// Conexión a BD
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "maranatha_aragua";

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    header("Location: contacto.html?status=db_error");
    exit();
}

// Obtener tipo de formulario
$tipo = $_POST['tipo_formulario'] ?? '';

if ($tipo === 'nuevos') {
    // Procesar formulario de nuevos usuarios
    $nombre_apellido = trim($_POST['nombreApellido']);
    $edad = (int)$_POST['edad'];
    $direccion = trim($_POST['direccion']);
    $prefijo = trim($_POST['prefijoPais']);
    $telefono = trim($_POST['telefono']);
    $telefono_completo = $prefijo . $telefono;
    $peticion_oracion = trim($_POST['peticionOracion']);
    $peticion_texto = isset($_POST['peticionTexto']) ? trim($_POST['peticionTexto']) : '';
    $como_enteraste = trim($_POST['comoEnteraste']);
    $como_enteraste_otro = isset($_POST['comoEnterasteOtro']) ? trim($_POST['comoEnterasteOtro']) : '';

    // Validaciones
    if (empty($nombre_apellido) || $edad < 1 || $edad > 120 || empty($telefono_completo) || empty($peticion_oracion) || empty($como_enteraste)) {
        header("Location: contacto.html?status=validation_error");
        exit();
    }

    // Insertar en tabla contactos_nuevos
    $stmt = $conn->prepare("INSERT INTO contactos_nuevos (nombre_apellido, edad, direccion, telefono, peticion_oracion, peticion_texto, como_enteraste, como_enteraste_otro) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("sissssss", $nombre_apellido, $edad, $direccion, $telefono_completo, $peticion_oracion, $peticion_texto, $como_enteraste, $como_enteraste_otro);
    if ($stmt->execute()) {
        header("Location: contacto.html?status=success_nuevos");
    } else {
        header("Location: contacto.html?status=insert_error");
    }
    $stmt->close();

} elseif ($tipo === 'miembros') {
    // Procesar formulario de miembros activos
    $nombre_apellido = trim($_POST['nombreApellido']);
    $edad = (int)$_POST['edad'];
    $telefono = trim($_POST['telefono']);
    $area_servicio = trim($_POST['areaServicio']);
    $direccion = trim($_POST['direccion']);

    // Validaciones
    if (empty($nombre_apellido) || $edad < 1 || $edad > 120 || empty($telefono) || empty($area_servicio)) {
        header("Location: contacto.html?status=validation_error");
        exit();
    }

    // Insertar en tabla contactos_miembros
    $stmt = $conn->prepare("INSERT INTO contactos_miembros (nombre_apellido, edad, telefono, area_servicio, direccion) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("sisss", $nombre_apellido, $edad, $telefono, $area_servicio, $direccion);
    if ($stmt->execute()) {
        header("Location: contacto.html?status=success_miembros");
    } else {
        header("Location: contacto.html?status=insert_error");
    }
    $stmt->close();

} else {
    // Tipo inválido
    header("Location: contacto.html?status=invalid_type");
}

$conn->close();
?>