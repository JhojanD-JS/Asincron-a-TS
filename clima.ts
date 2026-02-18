const LAT: number = 4.5339;
const LON: number = -75.6811;

// 🔹 Tipo para el resultado final
interface ResultadoClima {
  fuente: string;
  temp: number;
}

async function fuentePrimaria(): Promise<ResultadoClima> {
  const response = await fetch(
    "https://wttr.in/Armenia,Colombia?format=j1"
  );

  if (!response.ok) {
    throw new Error("Falló Wttr");
  }

  const data: any = await response.json();

  return {
    fuente: "Wttr.in (Estación Real)",
    temp: parseFloat(data.current_condition[0].temp_C),
  };
}

async function fuenteRespaldo(): Promise<ResultadoClima> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current_weather=true&timezone=auto`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Falló Open-Meteo");
  }

  const data: any = await response.json();

  return {
    fuente: "Open-Meteo (Modelo Matemático)",
    temp: data.current_weather.temperature,
  };
}

async function obtenerClimaReal(): Promise<void> {
  console.log("Buscando datos de precisión...\n");

  try {
    const resultado = await fuentePrimaria();
    console.log("Éxito con prioridad alta.");
    mostrarResultado(resultado);
  } catch (errorPrimario) {
    console.warn("La fuente primaria falló. Usando respaldo...\n");

    try {
      const respaldo = await fuenteRespaldo();
      mostrarResultado(respaldo);
    } catch (errorSecundario) {
      console.error("Todo falló. No hay conexión.");
    }
  }
}


function mostrarResultado(dato: ResultadoClima): void {
  console.log("=============================");
  console.log("Clima actual en Armenia");
  console.log(`Temperatura: ${dato.temp}°C`);
  console.log(`Proveedor:   ${dato.fuente}`);
  console.log("=============================\n");
}

// Ejecutar
obtenerClimaReal();
