import { useState } from "react";

function Home() {
  const [grupos, setGrupos] = useState([]);
  const [nombre, setNombre] = useState("");
  const [persona, setPersona] = useState("");

  const crearGrupo = () => {
    if (!nombre) return;

    setGrupos([
      ...grupos,
      { nombre: nombre, personas: [] }
    ]);

    setNombre("");
  };

  const agregarPersona = (i) => {
    if (!persona) return;

    const nuevosGrupos = [...grupos];
    nuevosGrupos[i].personas.push(persona);

    setGrupos(nuevosGrupos);
    setPersona("");
  };

  return (
    <div>
      <h1>Gestor de gastos 💸</h1>

      <input
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        placeholder="Nombre del grupo"
      />

      <button onClick={crearGrupo}>Crear grupo</button>

      <ul>
        {grupos.map((g, i) => (
          <li key={i}>
            <strong>{g.nombre}</strong>

            <div>
              <input
                value={persona}
                onChange={(e) => setPersona(e.target.value)}
                placeholder="Agregar persona"
              />
              <button onClick={() => agregarPersona(i)}>
                Añadir
              </button>
            </div>

            <ul>
              {g.personas.map((p, j) => (
                <li key={j}>{p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;