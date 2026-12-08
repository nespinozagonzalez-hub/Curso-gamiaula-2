# Desata tu creatividad lúdica

Curso práctico de GamiAula Academia. GitHub Pages publica la rama `main` desde `/docs`.

## Incrustar en Moodle

Pega la bienvenida y la aventura en sendas áreas de texto y medios. Para el programa, usa un recurso Página y pega el bloque del programa en el contenido. Así se puede consultar dentro de Moodle y descargar el PDF.

### Bienvenida

```html
<div style="position:relative;width:100%;padding-top:33.333%;overflow:hidden;border-radius:14px;background:#0a192d">
  <iframe
    src="https://nespinozagonzalez-hub.github.io/Curso-gamiaula-2/bienvenida-moodle.html?v=bioformas"
    title="Bienvenida · Desata tu creatividad lúdica"
    style="position:absolute;top:0;left:0;width:100%;height:100%;border:0">
  </iframe>
</div>
```

### Programa formativo

```html
<iframe
  src="https://nespinozagonzalez-hub.github.io/Curso-gamiaula-2/programa.html?moodle=1"
  title="Programa formativo · Consulta y descarga del PDF"
  width="100%" height="900"
  style="display:block;width:100%;height:900px;border:0;border-radius:16px">
</iframe>
```

### Ingreso a la aventura

```html
<h3>Ingreso a la aventura</h3>
<iframe
  src="https://nespinozagonzalez-hub.github.io/Curso-gamiaula-2/aventura/"
  title="Ingreso a AulaDex · Forja, BioDex y cuatro gimnasios"
  width="100%" height="850"
  style="display:block;width:100%;height:87vh;min-height:620px;max-height:900px;border:0;border-radius:16px"
  loading="lazy" allow="fullscreen" allowfullscreen>
</iframe>
```

El iframe contiene la forja, el tutorial de captura, la colección, las diapositivas y los combates en una consola de altura fija. El contenido largo se desplaza dentro de la consola. El navegador guarda la partida y permite exportar e importar una copia. La pantalla completa depende del navegador y del permiso del iframe. Cuando no está disponible, el botón activa la vista ampliada dentro del bloque.

## Enlaces directos

| Recurso | Ruta |
| --- | --- |
| Bienvenida web | `/` |
| Programa formativo | `/programa.html` |
| Aventura | `/aventura/` |
| Clase 1 · Archivo de las Pistas | `/aventura/#gimnasio-1` |
| Clase 2 · Estación de Preguntas | `/aventura/#gimnasio-2` |
| Clase 3 · Taller de las Series | `/aventura/#gimnasio-3` |
| Clase 4 · Faro Interactivo | `/aventura/#gimnasio-4` |

Las claves se entregan en clase. La asistencia, el quiz y el certificado se gestionan en Moodle.

La aventura reutiliza el motor y el arte de [AulaDex · La Liga Invertida](https://github.com/nespinozagonzalez-hub/AulaDex-La-Liga-Invertida/tree/7fb4fea), con su propia forja, colección y guardado.
