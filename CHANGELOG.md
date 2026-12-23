# Changelog

## [Sin publicar] (1.5.0)

### Agregado
- Tanda 3A-2 de DEVA-235 (DEVA-934), botones, globitos y avisos:
  - `Button` suma el estilo con borde (`outline`), los tonos `action`, `neutral`, `warn` e `inherit` (para usarlo sobre un fondo de color), tres tamaños (`sm`, `md`, `lg`), ícono al inicio o al final, y `buttonClasses()` para que un link se vea igual que un botón. Mientras carga ya no cambia de ancho; al apretarlo se achica apenas; deshabilitado o cargando no reacciona al mouse.
  - `IconButton` (nuevo): botón redondo de un solo ícono, con nombre obligatorio, globito, estado encendido y estado de carga.
  - `Tooltip` (nuevo): globito de ayuda con mouse o teclado. Con el dedo no aparece.
  - `Alert` suma el tono `info`, las variantes con borde y llena, título, botón de acción, cruz para cerrar e ícono según el tono.
  - 17 íconos nuevos.
  - 163 pruebas nuevas; la verificación por mutación (190 roturas) las detecta todas.
- Tanda 3B de DEVA-235 (DEVA-936), campos, números y opciones:
  - Todos los campos (texto, contraseña, área de texto, lista, fecha y autocompletes) tienen un alto bajo de 40 píxeles (`size="sm"`) que ahora deja la etiqueta a la vista, `hideLabel` para ocultarla, `required` con asterisco, y `helperText` y `error` con el mismo nombre en todos.
  - `NumberField` y `MoneyField` (nuevos): coma decimal y punto de miles; no dejan escribir lo que no es un número, la rueda del mouse no cambia el valor y avisan fuera de rango al salir.
  - `parseLocaleNumber` y `formatLocaleNumber` (nuevos): una sola forma de leer y escribir números para todas las aplicaciones («1.785» es mil setecientos ochenta y cinco; «785.16» tiene decimales).
  - `RadioGroup` (una opción entre varias, también como tarjetas), `FieldGroup` (título para un grupo de campos), `ToggleGroup` (varias opciones a la vez) y `ToggleButton` (botón de encendido y apagado), nuevos.
  - `SegmentedControl` suma íconos, opciones deshabilitadas, un alto de 44 píxeles, ancho completo, ayuda y error.
- Tanda 5B de DEVA-235 (DEVA-940), el kit de las pantallas de lista:
  - `PageHeader` (nuevo): la cabecera de una pantalla, con volver, una insignia al lado del título y una versión con menos margen.
  - `Section` (nuevo): el recuadro de un formulario o de un bloque de trabajo, con título, explicación y botones.
  - `FilterToolbar` ahora funciona sin buscador, admite botones propios («Buscar») y la app puede recordar si los filtros estaban abiertos.
  - `FilterBar` (nuevo): la barra donde los filtros son la consulta (Estadísticas, Facturación). Con Enter en cualquier campo se consulta, y un error debajo de un campo no mueve a los demás.
  - `ErrorState` (nuevo): «no se pudo cargar», con «Reintentar».
  - `DetailDrawer`, `DetailHeader`, `DetailSection` y `DetailList` (nuevos): la ficha lateral. Puede quedar abierta mientras se sigue usando la lista, pasar a la ficha anterior o siguiente y cerrarse con Escape volviendo a la fila.
  - `Pagination` suma «Primera» y «Última página», elegir cuántas filas se ven, el caso en que no se sabe el total («1–25 de más de 25») y la versión simple de las tablas. Sin resultados dice «Sin resultados».
  - `Tabs` suma íconos y contadores (el cero no se muestra) y puede usarse sin contenido propio.
  - En la tabla: los números sueltos ya no salen más grandes que el resto, la casilla y los estados con ícono quedan centrados, la barra de selección dice «Selección: 3» (o lo que la app quiera, por ejemplo «3 pacientes»), la app puede recordar cuántas filas se eligieron y la fila ya no crece al editar una celda.
  - Dos íconos nuevos (primera y última página).
  - 123 pruebas nuevas; se rompió el código a propósito de 221 formas y las pruebas las detectan todas.
- Tanda 5A de DEVA-235 (DEVA-939), la tabla:
  - `DataTable` ahora puede reemplazar las grillas y las tablas de DEVA: se ordena por columna (en español, sin importar acentos, con los vacíos al final), se marcan filas (también un tramo con Mayús) con una barra de acciones, pagina sola, muestra totales al pie, filas que se abren, fila resaltada y con fondo de aviso, renglones de carga, error con «Reintentar», cabecera fija cuando tiene un alto máximo y una sombra cuando hay más hacia un costado.
  - La fila se abre con clic o Enter, pero ya no cuando se toca un botón, un link o un campo de adentro, ni cuando se está seleccionando texto para copiarlo. Con el teclado la tabla es una sola parada de Tab y las filas se recorren con las flechas.
  - `RowActions` (nuevo): los botones de la derecha de cada fila.
  - `EditableCell` (nuevo): editar un valor en la misma celda. Si al guardar falla, vuelve al valor anterior y dice por qué.
  - 155 pruebas nuevas; se rompió el código a propósito de 304 formas y las pruebas las detectan todas.
- Tanda 4A de DEVA-235 (DEVA-935), piezas chicas de presentación y la ventanita:
  - `Divider` (nuevo): línea divisoria, sola, parada o con un texto en el medio; también hace de título de sección de un formulario.
  - `ProgressBar` (nuevo): barra de avance con o sin porcentaje conocido.
  - `CounterBadge` (nuevo): el numerito de pendientes sobre un botón o suelto («99+» de tope).
  - `Avatar` (nuevo): foto o iniciales de una persona, con un color fijo según el nombre. Ya no falla si falta el apellido.
  - `Kbd` (nuevo): la tecla de un atajo dentro de un botón o de un texto.
  - `DevaLoader` (nuevo): el indicador de carga de DEVA (logo y tres puntos), y `LoadingOverlay` (nuevo) para ponerlo sobre una parte de la pantalla o sobre toda la ventana sin que se pueda tocar lo de abajo.
  - `Popover` (nuevo): ventanita que se abre desde un botón, como la de la campanita de comunicados. Se cierra con Escape, con un clic afuera o al salir con la tecla Tab.
  - Un ícono nuevo (campanita).
  - 197 pruebas nuevas; se rompió el código a propósito de 270 formas y las pruebas detectaron 268 (las otras dos no cambian nada que se pueda observar).
- Tanda 4B de DEVA-235 (DEVA-938), menús, indicadores, listas y avisos:
  - `Menu` suma títulos de grupo, una segunda línea en cada acción (por ejemplo, por qué está apagada), el atajo de teclado, la opción elegida con tilde, colores de advertencia y de confirmación, una cabecera fija («Orden 245» y el paciente), abrirse desde un botón propio y ancho a medida. El menú de una orden entra entero en una pantalla de 1366×768.
  - `ContextMenu` (nuevo): el mismo menú con clic derecho, la tecla Menú o Mayús+F10.
  - `SplitButton` (nuevo): el botón partido de «Guardar»: la flecha elige la forma de guardar y el botón grande la ejecuta.
  - `StatCard`, `Variation` y `StatGrid` (nuevos): tarjetas con un número, cuánto subió o bajó, y la grilla que las acomoda.
  - `SettingsCard` (nuevo): la tarjeta de Configuraciones. Al editar, el cursor queda en el primer campo (antes se perdía).
  - `List`, `ListItem` y `ListGroup` (nuevos): listas para leer, elegir o marcar, con botones al final.
  - `Accordion` y `AccordionGroup` (nuevos): bloques que se pliegan.
  - `Stepper` (nuevo): en qué paso se está; en pantalla angosta queda «Paso 2 de 4».
  - `Banner` (nuevo): avisos de toda la aplicación (licencia vencida, descarga de una actualización), siempre por debajo de las ventanas de diálogo.
  - 161 pruebas nuevas; se rompió el código a propósito de 361 formas y las pruebas las detectaron todas.
- Tanda 6 de DEVA-235 (DEVA-941), el marco de las aplicaciones (menús, barras y secciones):
  - `SideNav` (nuevo): el menú lateral de DEVA y de Nexus. Se despliega al pasar el mouse y ahora también al entrar con la tecla Tab (Escape lo cierra), se puede fijar, tiene grupos, avisos, menú de clic derecho y marca la pantalla en la que se está.
  - `TopBar` y `TopBarButton` (nuevos): la barra azul de arriba. `UserBadge` (nuevo): quién está usando la computadora, con su menú.
  - `MobileNav` (nuevo): el mismo menú en el celular. `NavTabs` (nuevo): las secciones en fila, como la segunda barra del portal; en el celular pueden quedar sólo los íconos sin perder el nombre.
  - `AppShell` (nuevo): arma la pantalla entera, con «Saltar al contenido» para quien usa el teclado.
  - `Tabs` suma el aspecto con recuadro de Configuraciones y Facturación (`variant="boxed"`), con ícono y contador.
  - Dos íconos nuevos.
  - 112 pruebas nuevas; se rompió el código a propósito de 190 formas y las pruebas las detectaron todas.
- Tanda 3C de DEVA-235 (DEVA-937), fechas, horas y meses:
  - El selector de fecha admite fecha mínima y máxima, días que no se pueden elegir, feriados (un punto en el día y la lista del mes), pegar la fecha entera, copiarla con Ctrl+C y un botón para borrarla. Una fecha fuera de rango se marca, con su motivo, recién al salir del campo. También se marca si quedó incompleta o no existe (31 de febrero), igual que la hora y el mes.
  - `DateRangeField` (nuevo): «Desde» y «Hasta», con el período sombreado en el calendario, un solo mensaje de error y atajos opcionales («Hoy», «Este mes»).
  - `TimeField` y `TimeRangeField` (nuevos): hora de 24 horas que se escribe o se elige en un reloj, turnos que cruzan la medianoche y cuánto duran.
  - `MonthField` y `MonthRangeField` (nuevos): el mes a la vista con su nombre, escrito o elegido entre los doce.
  - En el celular, un toque en cualquier parte de un campo de fecha, hora o mes abre su ventanita (el teclado del teléfono no aparece en estos campos).
  - `dateError`, `dateRangeError`, `timeError`, `timeRangeInfo`, `monthError` y `monthRangeError` (nuevos): las mismas reglas y textos para que el formulario valide.
- Tanda 7A de DEVA-235 (DEVA-942), calendario:
  - `EventCalendar` (nuevo): calendario de mes o semana para guardias, vacaciones, licencias, feriados y reuniones. Se recorre entero con el teclado, en pantallas angostas muestra puntos de color y la cantidad, lo que falta aprobar se ve rayado y la leyenda sirve para elegir qué mostrar.
  - `EventList` (nuevo): lo que hay en un día, agrupado por tipo, con botones en cada renglón.
  - Seis colores propios para tipos y gráficos, distintos de los de «bien», «atención» y «error», que también se distinguen con daltonismo.
- Tanda 7B de DEVA-235 (DEVA-942), gráficos:
  - `ChartCard` (nuevo): la tarjeta de un gráfico, con título, leyenda que apaga y prende series (las que quedan no cambian de color), «Ver como tabla» sin que cambie el alto, carga, error con «Reintentar» y vacío.
  - `BarList` (nuevo): un ranking en renglones (nombre, barra y número), con «Ver los restantes».
  - `LineChart` y `BarChart` (nuevos), en una entrada aparte, `deva-components/charts`: el dato se lee con el mouse o con las flechas del teclado, el mes en curso va punteado y los números van como se escriben en Argentina. Para usarlos, la aplicación tiene que tener instalado `recharts` 3; quien no los usa no instala nada.

### Cambiado
- El alto por defecto de `Button` pasa de 48 a 44 píxeles, que es el alto real de los botones de DEVA. El botón del ingreso sigue en 48. Ninguna app usa `Button` todavía.
- `Alert` ahora muestra un ícono (también el error del formulario de ingreso).
- `Menu` se ubica igual que las ventanitas: si no entra ni arriba ni abajo del botón, se abre a su costado, sin taparlo (y si tampoco entra ahí, se corre hasta entrar entero) en lugar de quedar recortado con scroll. El segundo clic de un doble clic no ejecuta ninguna acción. Sus acciones son un poco más bajas (32 píxeles).
- `compact` en los campos queda obsoleto (es `size="sm" hideLabel`). En los autocompletes, `size="sm"` pasa a mostrar la etiqueta.
- `PasswordInput` se ve como los demás campos (borde visible, 40 píxeles sin etiqueta) y ahora admite etiqueta flotante.
- En el calendario, los días que no se pueden elegir ahora reciben el foco (siguen sin poder elegirse).
- El día, el mes y el año de una fecha quedan parejos respecto de sus guiones.

### Corregido
- La etiqueta de los campos (texto, área de texto, lista, fecha y selección múltiple) ya no deja un rectángulo blanco al subir al borde, ni sobre el fondo de la página ni sobre una tarjeta (DEVA-934).
- Un campo deshabilitado se ve apagado entero, etiqueta incluida, también cuando se deshabilita todo un bloque del formulario. El texto de ayuda se sigue leyendo normal.
- La etiqueta de estado «sólo contorno» ahora muestra su borde, y la última línea de los esqueletos de carga se ve más corta.
- El fondo de los diálogos ya no se desenfoca: es el mismo que el del panel lateral y pesa menos en computadoras viejas.
- El ancho que la aplicación le pide a una lista (`Select`) ahora se respeta; antes se ignoraba. Lo mismo el ancho de un buscador, el de la selección múltiple y el tamaño del indicador de carga.
- Una casilla con error tiene el borde rojo, marcada o no, y los lectores de pantalla avisan el error aunque no haya texto de ayuda.
- La etiqueta de una lista (`Select`) se pone azul al elegirla o abrirla, como la de los demás campos.
- El área de texto que crece sola ya no muestra la manija para agrandarla.
- En el calendario, el año elegido se sigue leyendo al pasarle el mouse.
- La etiqueta de estado gris «sólo contorno» tiene un borde que se ve.
- El círculo gris claro de `Avatar` lleva borde: en modo oscuro casi no se distinguía de la tarjeta (DEVA-938).
- Un campo con error tiene la etiqueta gris también al escribir en él, y el texto del error se anuncia a los lectores de pantalla (DEVA-936).
- La selección múltiple deja aire entre la etiqueta y las opciones elegidas, ya no encima el texto de ejemplo con la etiqueta y, dentro de un bloque deshabilitado, no muestra la cruz para quitar.
- Las casillas e interruptores dentro de un bloque deshabilitado se ven apagados.
- En el calendario, pasar de mes con el teclado desde un 31 va al último día del mes vecino; antes saltaba de mes o se quedaba en el mismo (DEVA-937).
- En un mes con todos los días apagados ya no se pierde el foco: las flechas y Escape siguen andando.
- Al elegir un año de la lista el foco vuelve al calendario, y la lista se recorre con las flechas en vez de con 200 pulsaciones de Tab.
- Dentro de un bloque deshabilitado, las partes de una fecha ya no aceptan teclado.
- Al elegir otra opción en `SegmentedControl`, los botones ya no se corren.
- Las ventanas y los paneles sin botones abajo ya no se ven cortados: dejan aire al final (DEVA-235).
- Un doble clic en el botón que abre una ventana, un panel o una ficha lateral ya no la cierra en el momento.
- Al usar «Limpiar filtros», el cursor queda en el primer filtro en lugar de perderse.
- En «Filtros», el número de dos o tres cifras ya no toca la palabra.
- El texto de un interruptor queda a la misma altura que el interruptor.
- El botón de sesión (`UserBadge`) con menú ahora entrega su referencia a la aplicación.
- Retoques finales: 33 pruebas nuevas; se rompió el código a propósito de 40 formas y las pruebas las detectan todas.

### Interno
- Las pruebas fallan solas si dos estilos se pisan en el mismo elemento. Se quitaron los que sobraban sin cambiar cómo se ve cada pieza.
- El catálogo usa la tipografía Inter, como las aplicaciones.
- 114 pruebas nuevas; se rompió el código a propósito de 119 formas y las pruebas detectaron 118 (la restante no cambia nada que se pueda observar con los estilos actuales).
- Tanda 3B: 249 pruebas nuevas; se rompió el código a propósito de 248 formas y las pruebas detectaron 246 (las otras dos no cambian nada que se pueda observar).
- Tanda 3C: 255 pruebas nuevas; se rompió el código a propósito de 317 formas y las pruebas detectaron 316 (la restante no cambiaba nada que se pueda observar).
- Tanda 7A: 81 pruebas nuevas; se rompió el código a propósito de 125 formas y las pruebas detectaron 125.
- Tanda 7B: 141 pruebas nuevas; se rompió el código a propósito de 180 formas y las pruebas detectaron 178 (las otras dos no cambian nada que se pueda observar).
- El paquete compilado sale ahora repartido en más archivos: lo que comparten las distintas entradas va una sola vez.

## [1.2.0] - 2026-12-02

### Agregado
- Tanda 1 de DEVA-235 (DEVA-776), elegida por uso real en DEVA, Nexus, portal y lab: `Dialog` (foco que entra y no se escapa y vuelve al cerrar, Escape y clic en el fondo piden cerrar con el motivo, scroll de la página trabado, apilados: responde sólo el de arriba, `dismissible` para cuando guarda), `ConfirmDialog` (el del portal: foco en «Volver», no se cierra mientras procesa), `Switch` y `Checkbox` (controles nativos: Espacio, formularios, `indeterminate`), `Textarea` (etiqueta flotante, contador, `autoGrow` hasta `maxRows`). `Button` suma `tone="danger"`. 59 pruebas nuevas; la verificación por mutación (40 roturas) las detecta todas.
- Tanda 2A de DEVA-235, piezas de presentación: `Badge` (etiqueta de estado en cinco tonos y tres variantes, con punto e ícono; con `onRemove` hace de Chip, con botón «quitar» accesible), `Card` con `CardHeader`, `CardContent` y `CardFooter` (estática, o botón con foco, Enter y Espacio si tiene `onClick`), `EmptyState` (ícono, título como encabezado, explicación y acción; no se anuncia solo) y `Skeleton`, `SkeletonText` y `SkeletonGroup` (esqueletos de carga que pulsan salvo que la persona pidió menos movimiento; el grupo anuncia «Cargando…» una vez). 46 pruebas nuevas; la verificación por mutación (71 roturas) las detecta todas.
- Tanda 2B de DEVA-235 (DEVA-794), piezas interactivas: `Select` (campo con etiqueta flotante y lista que ninguna tabla ni diálogo recorta; el valor es el id de la opción; placeholder u opción vacía «Todos», error, ayuda, versión baja y campo oculto para formularios; Enter, Espacio y flechas abren, flechas, Inicio/Fin y RePág/AvPág mueven saltando las deshabilitadas, escribir una letra busca, Escape cierra sin cerrar el diálogo de afuera), `Tabs` y `TabPanel` (pestañas accesibles con una sola pestaña en el orden del Tab, flechas que saltean las deshabilitadas, insignias, orientación vertical y activación manual), `Menu` (menú de acciones con separadores, acciones peligrosas y deshabilitadas, el foco entra a la lista y vuelve al botón al cerrar) y `Pagination` (números con «…» como MUI, anterior y siguiente, y el resumen «1–25 de 130»). Las listas comparten la navegación con teclado y la posición fija. 246 pruebas nuevas; la verificación por mutación (233 roturas) las detecta todas.
- Tanda 2C de DEVA-235 (DEVA-796), avisos y paneles: `ToastProvider` y `useToast()` (avisos informativos, de éxito, de advertencia y de error: se anuncian a lectores de pantalla sin robar el foco, se cierran solos a los 5 segundos o a mano, se pausan mientras se los mira con el mouse o se los recorre con el teclado, con una acción opcional como «Deshacer», el mismo `id` actualiza en vez de duplicar, se ven 4 a lo sumo y Escape no los cierra) y `Sheet` (panel lateral a la derecha, a la izquierda o abajo, con el mismo contrato que `Dialog`). `Dialog` y `Sheet` comparten ahora un mismo núcleo (`useModalBehavior`) para el foco, el scroll, Escape y la pila de ventanas; el comportamiento de `Dialog` no cambia. 126 pruebas nuevas; la verificación por mutación (197 roturas entre `Toast`, `Sheet` y el núcleo compartido) las detecta todas.

## [1.1.1] - 2026-11-20

### Corregido
- `deva-components/ui` ya no lleva `react-dom` adentro: lo pone la app (`peerDependency` `react-dom >= 18`). Empaquetado, hacía `require("react")` y en DEVA (webpack, build ESM) la app no arrancaba: «Dynamic require of "react" is not supported». `ui.mjs` baja de 1,27 MB a 105 KB. Un test verifica el build (DEVA-663).

## [1.1.0] - 2026-11-09

### Agregado
- Catálogo de componentes con Storybook 10 (`npm run storybook`): una página por hook de búsqueda (médico, estudio, diagnóstico, obra social, paciente con escaneo de DNI, bioquímico, planilla), modo claro/oscuro y revisión de accesibilidad. Estilos con Tailwind 4 y los tokens de `deva-design`. No cambia el paquete publicado (DEVA-233).
- Subpath `deva-components/ui` con los primeros componentes visuales compartidos: `BrandLockup`, `ColorModeSwitch`, `Tip` y `PasswordInput`. Tailwind 4 y tokens de `deva-design`, sin MUI ni íconos externos, React 18 y 19 (DEVA-234). Tests con las dos versiones (`npm run test:react19`) y una página por componente en el catálogo.
- Catálogo ordenado en **Primitivos** (`Alert`, `Button`, `ColorModeSwitch`, `PasswordInput`, `Spinner`, `TextField` con etiqueta flotante, `Tip`) y **Componentes** (`BrandLockup`, `PasswordField` con ojo y aviso de Bloq Mayús, plantilla de login `AuthLayout` + `LoginForm`). La plantilla no sabe de autenticación: cada app le pasa su marca, su selector de modo y qué hacer al enviar. `BrandLockup` ahora acepta no tener nombre de producto (DEVA de escritorio). Fuentes en `src/ui/primitives` y `src/ui/components`; la API pública de `deva-components/ui` no cambia.
- Plantilla de lista, probada primero en Pacientes de DEVA (DEVA-412): primitivos `SearchField`, `SegmentedControl`, `StatusDot` y `FileDropzone`; componentes `ListPage` (sin banner, a todo el ancho), `FilterToolbar` (buscador y estado a la vista, el resto de los filtros plegado con el número de los que están en uso) y `DataTable` (superficie única, celdas de dos líneas con `Cell`, fila navegable con Enter, estado vacío y carga sin mover la tabla). Íconos nuevos: búsqueda, cerrar, flechas, filtros, subir archivo y aviso.
- Autocompletes y selector de fecha, con el mismo comportamiento que en DEVA (DEVA-542): base `Combobox` (el valor es el id, no cambia mientras se tipea, al salir vuelve la etiqueta de lo elegido, teclado completo y lista fija que ninguna tabla recorta) y un autocomplete por tipo: `DoctorAutocomplete`, `DiagnosisAutocomplete`, `InsuranceAutocomplete`, `PatientDniAutocomplete` (texto libre y escaneo de DNI), `BiochemistAutocomplete`, `WorksheetAutocomplete` y `StudyAutocomplete` (perfiles y Enter por code). Enter o Tab con un código exacto elige esa opción. `findExactCodeMatch` y `createExactCodeKeyDown` pasan al núcleo y se exportan desde el paquete. `DatePicker` `DD-MM-AAAA`: se escribe por partes (dígitos, flechas, Retroceso) o se elige en un calendario en español desde el lunes; sólo avisa fechas completas y que existen. `TextField` suma `compact` (versión baja) y `endSize`. Se portaron las 59 pruebas de las pieles de DEVA.
- Documentos de la épica DEVA-229 en `docs/`: inventario, criterio de qué se comparte y decisión de tecnología.

## [1.0.2] - 2026-10-08

### Corregido
- `useInsuranceSearch`: `isSuspended` se lee por ref. Pasada como función inline ya no invalida el cache de opciones en cada render.

## [1.0.1] - 2026-10-08

### Corregido
- `useInsuranceSearch`: `getOptionById` y `options` devuelven el mismo objeto entre renders. Antes armaban uno nuevo cada vez, y en la piel MUI de DEVA eso pisaba con la etiqueta lo que se estaba tipeando.

## [1.0.0] - 2026-10-07

### Agregado
- Motor de búsqueda sin estilo (`useSearch`, `useLocalSearch`, `useRemoteSearch`): lista local o servidor inyectado, debounce, cancelación con `AbortSignal`, descarte de respuestas viejas, `loading` / `error` / `empty`, `excludeIds`, `getOptionById` y modo controlado.
- Normalización (`normalizeText`, `splitTerms`, `matchesAllTerms`…): sin acentos, sin puntos, minúsculas y varios términos en cualquier orden.
- Un hook por entidad, con su `toOption` por defecto para las formas de DEVA y del portal: `useStudySearch`, `useDoctorSearch`, `useDiagnosisSearch`, `useInsuranceSearch`, `usePatientSearch`, `useBiochemistSearch`, `useWorksheetSearch`.
- Estudio: `isCompoundSubItemCode` con la regex real de DEVA (`^151\d{3,}` sobre el code como texto), exclusión de sub-ítems salvo `includeSubItems`, perfiles por atajo y Enter por code exacto (`findByExactCode`, `resolveExact`).
- Paciente: escaneo del DNI con `'!'` (`parseDniScan`, `parseDniData`, `isDniScan`), copia de la lógica de DEVA sin date-fns.
- Diagnóstico: code ignorando puntos y `findByCode`. Médico: apellido, nombre y matrícula multi-término (en servidor manda el término más largo y filtra el resto). Obra social: suspendidas marcadas. Planilla: `findByCode`.
- Salidas ESM (`.mjs`), CJS (`.cjs`) y tipos (`.d.ts`).
