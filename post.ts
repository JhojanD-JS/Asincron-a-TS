const INICIO: number = 10;
const FIN: number = 98;
const URL_BASE: string = "https://jsonplaceholder.typicode.com/posts";

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

async function descargarPosts(): Promise<void> {
  console.log(`Descargando posts desde ${INICIO} hasta ${FIN}`);
  console.time("Tiempo total");

  const ids: number[] = Array.from(
    { length: FIN - INICIO + 1 },
    (_, i) => INICIO + i
  );

  try {
    const promesas: Promise<Post>[] = ids.map((id: number) =>
      fetch(`${URL_BASE}/${id}`)
        .then((res: Response) => {
          if (!res.ok) {
            throw new Error(`Error en post ${id}`);
          }
          return res.json() as Promise<Post>;
        })
    );

    const resultados: Post[] = await Promise.all(promesas);

    // Ordenar por id por seguridad
    resultados.sort((a, b) => a.id - b.id);

    console.timeEnd("Tiempo total");

    console.log(`Total de posts descargados: ${resultados.length}`);
    console.log("Posts descargados:\n");

    console.log(resultados);

  } catch (error) {
    if (error instanceof Error) {
      console.error("Error durante la descarga:", error.message);
    } else {
      console.error("Error desconocido");
    }
  }
}

descargarPosts();
