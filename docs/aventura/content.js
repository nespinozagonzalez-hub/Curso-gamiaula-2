export const STARTER = {name:'Chispa', element:'Luz', lore:'Una pequeña luz que se enciende cuando una idea pasa del cuaderno al aula.'};

export const SOURCES = {
 review:{short:'Revisión de gamificación educativa (2026)',title:'On Gamification in the Context of Education: A Systematic Review and Evaluation Framework',url:'https://doi.org/10.1002/cae.70193'},
 gimkit:{short:'Crear un kit en Gimkit',title:'Ayuda oficial de Gimkit',url:'https://help.gimkit.com/en/article/create-a-kit-from-scratch-ig828l/'},
 forms:{short:'Crear un cuestionario en Google Forms',title:'Ayuda oficial de Google',url:'https://support.google.com/docs/answer/7032287?hl=es'},
 canva:{short:'Crear diseños en lote',title:'Centro de ayuda de Canva',url:'https://www.canva.com/es_es/help/bulk-create/'},
 genially:{short:'Preguntas interactivas en Genially',title:'Centro de ayuda de Genially',url:'https://help.genially.com/es/preguntas-interactivas-en-genially-H1_tCj1en'},
 geniallyIA:{short:'Bancos de preguntas con IA',title:'Centro de ayuda de Genially',url:'https://help.genially.com/es/como-crear-bancos-de-preguntas-interactivas-en-genially-H1FKaWxNZg'}
};

const slide = (chapter,title,story,text,prompt,source) => ({chapter,title,story,text,prompt,source});
const q = (text,options,answer,explain,hint) => ({text,options,answer,explain,hint});

export const GYMS = [
 {
  id:1, name:'Archivo de las Pistas', region:'Bosque de los Códigos', theme:'diseñar cartas y enigmas con IA', trainer:'Lía', title:'Guardiana de las pistas',
  color:'#287858', creature:'Folira', species:'Bioforma de las pistas', element:'Brote', badge:'Clave', glyph:'◇',
  lore:'Folira encuentra caminos ocultos entre las raíces. Su brújula se enciende cuando una pista tiene sentido.',
  opening:'Lía encontró tres cartas en el archivo. Juntas abren una puerta, pero una de ellas confunde a todos los exploradores. Ayúdala a reparar la secuencia.',
  slides:[
   slide('Consigna','Tres cartas y una clave','Lía te entrega tres cartas numeradas.',
    'Ejemplo para Ciencias: cada carta pide identificar un proceso del ciclo del agua en una escena. Un glosario asigna 7 a evaporación, 2 a condensación y 4 a precipitación. Al resolver las escenas en ese orden, se obtiene 724.',
    'Elige un objetivo de tu asignatura. Escribe tres pistas y decide qué respuesta o evidencia produce cada una.'),
   slide('Construcción','Pídele a la IA un borrador','Una pista llega incompleta. Lía compara su solución con el objetivo.',
    'Prompt de trabajo: «Diseña tres cartas para [curso] cuyo objetivo es [objetivo]. Entrega para cada carta una consigna, solución, justificación y pista gradual. Asigna un dígito a cada solución válida. Marca posibles ambigüedades y usa información ficticia».',
    'Genera un borrador. Resuelve cada carta sin mirar la clave y corrige cualquier doble interpretación.'),
   slide('Prueba','Imprime y prepara un acceso digital','El equipo prueba la misma misión con sobres y pantallas.',
    'En papel, usa sobres numerados y una tarjeta de validación. En digital, publica las mismas pistas en una secuencia navegable y agrega un punto de validación de la clave. Registra cuál pista exigió ayuda y qué respondió el equipo.',
    'Pide a otra persona que pruebe la ruta. Ajusta una pista a partir de lo que observaste.','review')
  ],
  questions:[
   q('Tu meta es que el curso explique un proceso. El borrador permite deducir los dígitos mirando símbolos, aunque se pueden leer las cartas. ¿Qué ajuste harías?',
    ["Mantener los dígitos visibles y pedir un resumen al terminar las cartas.", "Entregar cada dígito cuando el equipo justifique el proceso con la pista.", "Ocultar los dígitos y pedir que el equipo ordene las cartas primero.", "Dar los dígitos al leer las cartas y guardar las justificaciones aparte."],1,'Vincular cada dígito a una decisión disciplinar hace que avanzar requiera usar el contenido.','Identifica qué debe hacer el equipo para ganar cada dígito.'),
   q('Dos equipos justifican respuestas distintas para una misma carta. Ambas son plausibles con la información entregada. ¿Qué cambio conserva el desafío?',
    ["Agregar un dato que distinga las respuestas y pedir que lo justifiquen.", "Aceptar las dos interpretaciones y discutir sus diferencias al final del recorrido.", "Comparar las interpretaciones y usar la respuesta más votada por los equipos.", "Mostrar un ejemplo resuelto y dar el mismo dígito a ambas respuestas."],0,'Un dato discriminante vuelve resoluble la pista y mantiene el razonamiento.','Busca información que permita descartar una de las alternativas.'),
   q('Quieres trasladar una misión con sobres a una modalidad digital y conservar la misma práctica. ¿Qué probarías antes de publicar?',
    ["Que ambas versiones conserven el estilo visual y orden de las cartas.", "Que ambas versiones tengan la misma cantidad de interacciones y pantallas equivalentes.", "Que coincidan las decisiones, las pistas y la validación de la clave.", "Que ambas versiones duren igual y usen el mismo tipo de pantalla."],2,'La equivalencia se revisa por la tarea, la ayuda y la evidencia que produce.','Piensa en qué hace y demuestra quien juega.'),
   q('La IA entrega doce pistas y su solucionario. Solo tienes cinco minutos antes de elegir qué imprimir. ¿Qué revisión priorizas?',
    ["Ordenar las pistas por extensión y elegir las que cumplan el tiempo.", "Resolver las pistas elegidas y verificar el dígito que justifica cada solución.", "Generar otra versión de las pistas y revisar cuáles se repiten más.", "Leer el solucionario y seleccionar las pistas con más variedad de respuestas."],1,'Una prueba independiente permite descubrir errores y ambigüedades en las pistas que realmente usarás.','Haz una prueba del material tal como lo recibiría un equipo.')
  ],
  reflection:'¿Qué carta debes ajustar después de probar tu misión y qué evidencia te llevó a ese cambio?'
 },
 {
  id:2, name:'Estación de Preguntas', region:'Cascadas de Tinta', theme:'diseñar quizzes para evaluación formativa', trainer:'Teo', title:'Custodio del laboratorio',
  color:'#376caa', creature:'Noxira', species:'Bioforma de la evidencia', element:'Cristal', badge:'Evidencia', glyph:'◈',
  lore:'Noxira reconoce patrones entre mil destellos. Sus alas se iluminan cuando una respuesta ayuda a decidir qué enseñar después.',
  opening:'Teo recibió un marcador lleno de puntos. Para reparar la Estación, necesita descubrir qué aprendió cada equipo.',
  slides:[
   slide('Banco','Un quiz de decisiones','Teo observa tres errores distintos detrás de un mismo puntaje.',
    'Escribe cinco preguntas sobre un solo objetivo. En cada una, usa alternativas que representen errores reales. Ejemplo: una respuesta confunde masa con peso, otra usa unidades inadecuadas y otra interpreta correctamente el problema.',
    'Escribe una pregunta que revele una confusión común y una retroalimentación breve para esa confusión.','gimkit'),
   slide('Traslado','Un banco, tres formatos','La señal se interrumpe. El equipo sigue jugando con tarjetas.',
    'Monta el banco en Gimkit para la sesión en vivo. Reutiliza preguntas y puntaje en un cuestionario de Google Forms para práctica individual. En papel, cada persona elige A, B o C y justifica brevemente antes de revelar la respuesta.',
    'Prueba un mismo ítem en los tres formatos. Identifica qué evidencia podrás conservar en cada uno.','forms'),
   slide('Feedback','Elige qué hacer con las respuestas','Teo separa el marcador de las decisiones del grupo.',
    'Si se repite una confusión, muestra un caso breve que permita contrastar las alternativas y aplica un segundo ítem equivalente. Compara respuestas por concepto para decidir el siguiente paso.',
    'Define qué harías si buena parte del grupo elige el mismo distractor.')
  ],
  questions:[
   q('Gimkit deja a dos equipos arriba del ranking, pero el ítem clave divide al curso. ¿Qué dato usas para decidir el siguiente ejemplo?',
    ["Qué equipos completaron rondas y cómo variaron sus posiciones durante el juego.", "Qué equipos mejoraron su puntaje final en relación con el quiz anterior.", "Qué distractores eligieron en ese ítem clave y cómo justificaron sus elecciones.", "Qué ítems respondieron más rápido y cuáles dejaron a los equipos empatados."],2,'Las respuestas y razones muestran qué distinción necesita un nuevo ejemplo.','El siguiente ejemplo debe responder a una dificultad concreta.'),
   q('En la versión con tarjetas algunos estudiantes copian la respuesta del grupo. ¿Qué cambio mejora la evidencia individual?',
    ["Registrar la opción individual y pedir que revelen todas las tarjetas simultáneamente.", "Registrar una respuesta por fila y pedir al portavoz que la justifique.", "Pedir que respondan primero quienes llevan menos puntos y rotar los turnos.", "Solicitar una respuesta de equipo y alternar a quien muestra la tarjeta."],0,'El registro individual y la revelación simultánea reducen la influencia de respuestas ajenas.','Separa el momento de decidir del momento de revelar.'),
   q('Una pregunta busca distinguir dos conceptos, pero la respuesta correcta es siempre la alternativa más larga. ¿Qué revisión es más pertinente?',
    ["Igualar el número de palabras y mantener la redacción de cada alternativa.", "Equilibrar la extensión y redactar distractores que representen errores plausibles del curso.", "Rotar la ubicación del acierto y mantener el resto de la pregunta.", "Acortar la respuesta correcta y añadir el detalle original como retroalimentación final."],1,'Un formato equilibrado y distractores plausibles hacen que el grupo tenga que aplicar el concepto.','Busca qué pista permitiría acertar sin comprender el contenido.'),
   q('Forms muestra que muchos eligieron cualquier fórmula con los mismos números del enunciado. ¿Qué retroalimentación permitiría comprobar un cambio?',
    ["Mostrar la solución paso a paso y pedir que repitan el mismo cálculo.", "Revisar las fórmulas más usadas y pedir que las organicen por su dificultad.", "Contrastar fórmulas con datos iguales y pedir que elijan en un caso nuevo.", "Entregar una tabla de fórmulas y pedir que expliquen sus distintas unidades físicas."],2,'El contraste hace visible el criterio y el caso nuevo comprueba su transferencia.','Cambia el caso y observa el criterio de selección.')
  ],
  reflection:'¿Qué decisión docente tomarías si el mismo distractor aparece en la versión digital y en la de papel?'
 },
 {
  id:3, name:'Taller de las Series', region:'Cumbres de Ámbar', theme:'producir materiales reutilizables en Canva', trainer:'Ada', title:'Maestra de las plantillas',
  color:'#b67929', creature:'Ignar', species:'Bioforma de la producción', element:'Brasa', badge:'Plantilla', glyph:'✧',
  lore:'Ignar transforma una chispa en una serie de piezas. Su fuego permanece estable cuando cada pieza tiene una función.',
  opening:'Ada tiene doce desafíos y una sola plantilla. La primera prueba es lograr que el diseño aguante los textos más largos.',
  slides:[
   slide('Diseño','Una plantilla de carta','Ada separa el marco fijo de las instrucciones que cambian.',
    'Define un formato y reserva zonas para título, consigna, pista y nivel. Usa distintos cuadros de texto para los campos variables. Mantén iconos, jerarquía y reglas que se repiten como parte fija.',
    'Dibuja una carta y completa primero los dos ejemplos de texto más largo.'),
   slide('Datos','Una fila por carta','La lista de desafíos llega como una tabla.',
    'En una hoja crea las columnas título, consigna, pista y nivel. Cada fila da origen a una carta. En Crear en lote, conecta cada columna con su cuadro, genera una muestra y verifica las correspondencias. Si tu cuenta carece de la función, duplica la plantilla y rellena las mismas filas manualmente.',
    'Prepara tres filas y genera un lote pequeño antes de crear tu mazo.','canva'),
   slide('Salida','Prueba impresa y móvil','Ada examina una carta con texto muy largo y otra con una pista casi invisible.',
    'Revisa textos cortados, contraste y consistencia de etiquetas. Haz una impresión de prueba a tamaño real y abre el archivo digital en el teléfono. Corrige la plantilla antes de exportar el lote completo.',
    'Elige un criterio para revisar en papel y otro para revisar en pantalla.')
  ],
  questions:[
   q('Tienes dos versiones del mismo diseño para cursos diferentes. Cambian reto, pista y nivel, mientras el marco visual se mantiene. ¿Qué estructura simplifica el lote?',
    ["Una fila por carta y una columna separada para cada campo variable.", "Una fila por curso y una columna que contenga todos sus retos.", "Una pestaña por nivel y una celda con la información por curso.", "Una columna por carta y una fila que agrupe todos sus textos."],0,'Así cada fila genera una variante y cada campo conserva su ubicación y estilo.','Distingue una pieza completa de las partes que cambian en ella.'),
   q('Al generar doce cartas, dos consignas se cortan y las demás quedan claras. ¿Qué acción protege la legibilidad de todo el mazo?',
    ["Reducir la letra de toda la plantilla hasta que entren las dos consignas.", "Mover la pista de esas dos cartas a una segunda página del diseño.", "Ajustar las consignas largas, probar esas cartas y volver a generar el lote.", "Exportar el lote completo y ampliar solo esas dos cartas antes de imprimirlas."],2,'Resolver los casos extremos primero evita degradar todo el mazo para compensar dos registros.','Prueba el caso que pone a tensión el diseño.'),
   q('Las etiquetas «inicio» y «avanzado» se distinguen solo por color. Las cartas también se imprimirán en gris. ¿Qué solución conserva la indicación?',
    ["Aumentar la diferencia de color entre los niveles y exportar con mayor resolución.", "Añadir una etiqueta visible a cada nivel y revisar la impresión en gris.", "Poner una leyenda de los colores en la portada de todo el mazo.", "Añadir un fondo de color para cada nivel y conservar la tipografía original."],1,'Una etiqueta textual o un icono reconocible conserva la información en escala de grises.','El nivel debe entenderse aunque todos los colores parezcan iguales.'),
   q('Un colega usa una cuenta donde Crear en lote no aparece y necesita compartir una prueba hoy. ¿Qué le permite avanzar y reutilizar el trabajo?',
    ["Reconstruir cada carta por separado y unificar sus márgenes cuando estén todas listas.", "Compartir la tabla de retos y pedir que cada persona elija un título.", "Duplicar la carta maestra y completar una muestra con la tabla de datos.", "Exportar la carta maestra y enviar la tabla para leer ambas por separado."],2,'Conservar plantilla y datos facilita producir una muestra y automatizar luego si la función está disponible.','Mantén una estructura que pueda seguir usándose.')
  ],
  reflection:'¿Qué campo conviene controlar antes de crear tu lote y cómo comprobarás que quedó bien?'
 },
 {
  id:4, name:'Faro Interactivo', region:'Costa del Retorno', theme:'construir juegos interactivos en Genially', trainer:'Orion', title:'Guardián de las rutas',
  color:'#8053a7', creature:'Asterion', species:'Bioforma de los caminos', element:'Estrella', badge:'Interacción', glyph:'✦',
  lore:'Asterion reconoce caminos posibles. Cada una de sus estrellas marca una decisión y su consecuencia.',
  opening:'El faro tiene luces y botones, pero una ruta termina en una pantalla vacía. Orion necesita a alguien que siga ambas ramas.',
  slides:[
   slide('Mapa','Dibuja las rutas antes de diseñar','Orion dibuja dos caminos desde una sola puerta.',
    'Usa cuatro pantallas: inicio, decisión, pista con reintento y cierre. Una respuesta fundamentada abre el cierre. Una alternativa plausible abre una pista que permite volver a decidir.',
    'Esboza ambas rutas y escribe qué aprendizaje debe hacerse visible al final.'),
   slide('Construcción','Configura la interacción','El faro cobra vida cuando el jugador toma una decisión.',
    'En Genially conecta páginas con botones y agrega una pregunta con retroalimentación. Puedes usar IA para sugerir preguntas si tu cuenta dispone de créditos. Revisa alternativas, respuesta y ayuda, y edita o crea la pregunta manualmente cuando haga falta.',
    'Agrega una pista que ayude a pensar. Escribe cómo probarás el camino alternativo.','geniallyIA'),
   slide('Prueba','Recorre la versión publicada','El equipo abre el juego con el enlace que recibirán los participantes.',
    'Prueba acierto, error, regreso y cierre con el enlace publicado y en móvil. Verifica que el destinatario tenga acceso y que comprenda cómo seguir al tocar cada botón.',
    'Pide a alguien que complete una ruta sin instrucciones externas y registra dónde se detiene.','genially')
  ],
  questions:[
   q('Una decisión lleva a una pista que entrega la respuesta completa. Quieres que el reintento siga exigiendo interpretación. ¿Qué ajuste harías?',
    ["Dar un dato relevante que oriente y habilitar el regreso a la decisión.", "Mostrar la solución con una breve explicación y permitir que vuelvan a decidir.", "Añadir otra pregunta más compleja de práctica y continuar desde esa segunda pantalla.", "Mostrar las dos respuestas posibles y destacar la opción incorrecta del primer intento."],0,'La pista entrega información para razonar y el regreso permite aplicar ese apoyo.','Revisa cuánto pensamiento conserva el segundo intento.'),
   q('En tu editor ambas rutas funcionan, pero una persona externa no puede abrir el enlace. ¿Qué verificas primero?',
    ["El tamaño y el contraste del botón de inicio desde la primera pantalla.", "La copia que quedó abierta en el editor de la cuenta del autor.", "Los permisos del enlace publicado usando la misma vista que la persona externa.", "El orden de las páginas del juego en una vista previa del editor."],2,'La prueba como destinatario revela si el enlace o sus permisos impiden entrar.','El problema ocurre antes de que la persona llegue al primer botón.'),
   q('La IA genera una pregunta con dos opciones defendibles y solo una marcada como válida. ¿Qué cambio favorece una decisión fundamentada?',
    ["Cambiar el ítem por una pregunta de recuerdo conservando el tipo de interacción.", "Añadir un criterio que distinga las opciones y revisar la retroalimentación del ítem.", "Conservar las dos opciones y justificar en el cierre la respuesta marcada originalmente.", "Aceptar ambas respuestas y aplicar el mismo mensaje de retroalimentación a cada una."],1,'Una condición explícita permite justificar la alternativa correcta con un criterio transparente.','Pregúntate qué información falta para que comparar sea viable.'),
   q('Un grupo probó solo el camino correcto y quiere publicar el juego. ¿Qué secuencia aporta una verificación más completa?',
    ["Revisar el diseño y el orden de las pantallas desde el editor.", "Pedir a dos personas que recorran el camino correcto desde un computador.", "Probar en móvil acierto, error, pista, reintento y cierre del enlace publicado.", "Abrir el enlace en dos dispositivos y comprobar que aparece la portada."],2,'Probar ramificaciones completas con el enlace compartido detecta callejones, fallas táctiles y problemas de acceso.','Incluye la ruta que todavía nadie ha recorrido.')
  ],
  reflection:'¿Cómo cambiarías una interacción para que haga visible una decisión de aprendizaje?'
 }
];
