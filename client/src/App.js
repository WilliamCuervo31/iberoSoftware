import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState(0);
  const [pais, setPais] = useState("");
  const [cargo, setCargo] = useState("");
  const [anios, setAnios] = useState(0);
  const [cedula, setCedula] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [profesion, setProfesion] = useState("");
  const [registros, setRegistros] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    const cargarEmpleados = async () => {
      try {
        const response = await fetch('http://localhost:3001/empleados');
        const data = await response.json();
        setRegistros(data);
      } catch (error) {
        alert('Error al cargar los empleados');
      }
    };

    cargarEmpleados();
  }, []);

  const registrarDatos = async (e) => {
    e.preventDefault();

    if (editIndex !== null) {
      try {
        const empleado = registros[editIndex];
        
        if (!empleado.id) {
          alert('Error: No se encontró el ID del empleado');
          return;
        }

        const response = await fetch(`http://localhost:3001/empleados/${empleado.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nombre, edad, pais, cargo, anios, cedula, ciudad, profesion })
        });

        if (response.ok) {
          const nuevosRegistros = [...registros];
          nuevosRegistros[editIndex] = { ...empleado, nombre, edad, pais, cargo, anios, cedula, ciudad, profesion};
          setRegistros(nuevosRegistros);
          setEditIndex(null);
          alert('Empleado actualizado correctamente');
        } else {
          alert('Error al actualizar el empleado');
        }
      } catch (error) {
        alert('Error de conexion al actualizar: ' + error.message);
      }
    } else {
      try {
        const response = await fetch('http://localhost:3001/empleados', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nombre, edad, pais, cargo, anios, cedula, ciudad, profesion })
        });
        const data = await response.json();
        if (response.ok) {
          setRegistros([...registros, data]);
          alert('Empleado guardado correctamente');
        } else {
          alert('Error al guardar el empleado');
        }
      } catch (error) {
        alert('Error de conexion al guardar');
      }
    }

    setNombre("");
    setEdad(0);
    setPais("");
    setCargo("");
    setAnios(0);
    setCedula("");
    setCiudad("");
    setProfesion("");
  };

  const eliminarRegistro = async (idx) => {
    const empleado = registros[idx];
    
    if (!empleado.id) {
      alert('Error: No se encontró el ID del empleado');
      return;
    }

    try {
      const response = await fetch(`http://localhost:3001/empleados/${empleado.id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setRegistros(registros.filter((_, i) => i !== idx));
        if (editIndex === idx) {
          setEditIndex(null);
          setNombre("");
          setEdad(0);
          setPais("");
          setCargo("");
          setAnios(0);
          setCedula("");
          setCiudad("");
          setProfesion("");
        }
        alert('Empleado eliminado correctamente');
      } else {
        alert('Error al eliminar el empleado');
      }
    } catch (error) {
      alert('Error de conexion al eliminar: ' + error.message);
    }
  };

  const editarRegistro = (idx) => {
    const reg = registros[idx];
    setNombre(reg.nombre);
    setEdad(reg.edad);
    setPais(reg.pais);
    setCargo(reg.cargo);
    setAnios(reg.anios);
    setCedula(reg.cedula);
    setCiudad(reg.ciudad);
    setProfesion(reg.profesion);
    setEditIndex(idx);
  };

  return (
    <div className="App">
      {/* Formulario para ingresar los datos */}
      <div className="datos">
        <label>
          Nombre:
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej: Juan Pérez"
          />
        </label>
        <label>
          Edad:
          <input
            type="number"
            value={edad}
            onChange={(e) => setEdad(Number(e.target.value))}
            placeholder="Ej: 30"
          />
        </label>
        <label>
          País:
          <input
            type="text"
            value={pais}
            onChange={(e) => setPais(e.target.value)}
            placeholder="Ej: Colombia"
          />
        </label>
        <label>
          Cargo:
          <input
            type="text"
            value={cargo}
            onChange={(e) => setCargo(e.target.value)}
            placeholder="Ej: Desarrollador"
          />
        </label>
        <label>
          Años:
          <input
            type="number"
            value={anios}
            onChange={(e) => setAnios(Number(e.target.value))}
            placeholder="Ej: 5"
          />
        </label>
        <label>
          Cédula:
          <input
            type="text"
            value={cedula}
            onChange={(e) => setCedula(e.target.value)}
            placeholder="Ej: 1234567890"
          />
        </label>
        <label>
          Ciudad:
          <input
            type="text"
            value={ciudad}
            onChange={(e) => setCiudad(e.target.value)}
            placeholder="Ej: Bogotá"
          />
        </label>
        <label>
          Profesión:
          <input
            type="text"
            value={profesion}
            onChange={(e) => setProfesion(e.target.value)}
            placeholder="Ej: Ingeniero"
          />
        </label>

        <button onClick={registrarDatos}>
          {editIndex !== null ? 'Actualizar' : 'Registrar'}
        </button>
      </div>

      {/* Tabla con los empleados registrados */}
      {registros.length > 0 && (
        <div className="tabla-container">
          <table className="tabla-registros">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Edad</th>
                <th>País</th>
                <th>Cargo</th>
                <th>Años</th>
                <th>Cedula</th>
                <th>Ciudad</th>
                <th>Profesion</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {registros.map((reg, idx) => (
                <tr key={idx}>
                  <td>{reg.nombre}</td>
                  <td>{reg.edad}</td>
                  <td>{reg.pais}</td>
                  <td>{reg.cargo}</td>
                  <td>{reg.anios}</td>
                  <td>{reg.cedula}</td>
                  <td>{reg.ciudad}</td>
                  <td>{reg.profesion}</td>
                  <td>
                    <button
                      className="btn-editar"
                      onClick={() => editarRegistro(idx)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn-eliminar"
                      onClick={() => eliminarRegistro(idx)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;