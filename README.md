# Barber Numbers · Southside Barber Studio

Aplicación web progresiva (PWA) en español para registrar ingresos en efectivo/tarjeta, gastos, comisiones y resúmenes diarios, semanales y mensuales. Los datos se sincronizan entre dispositivos mediante Supabase.

El neto registrado se calcula como **ingresos en efectivo + ingresos en tarjeta − gastos del negocio − comisiones**. Las comisiones ya están incluidas en las salidas totales y no se descuentan de nuevo. Es un resultado de los movimientos registrados, no el efectivo disponible ni el beneficio contable: no se registran el saldo inicial, el medio de pago de los gastos, las liquidaciones de tarjeta, impuestos ni otras salidas. El cierre diario muestra los cobros separados por efectivo y tarjeta, sin duplicarlos; no concilia el efectivo físico ni admite retiros o depósitos.

Cada gasto se puede clasificar como fijo, variable o mixto (base fija más una parte ligada a la actividad). Los gastos históricos y las categorías desconocidas se conservan en el total y aparecen como «Sin clasificar» hasta que se elija una categoría; la clasificación no cambia el importe ni el neto.

La pestaña «Día» presenta el resumen de la fecha elegida y accesos a «Gastos» y «Empleados». La pestaña «Gastos» muestra todos los gastos del mes seleccionado en paneles plegables con un resumen de fecha, concepto, tipo e importe; conserva la fecha de cada registro y permite añadir un gasto indicando su fecha. No migra ni duplica los datos diarios existentes.

## Activación necesaria de Supabase

La interfaz ya apunta al proyecto Supabase indicado por el propietario y contiene una clave **publishable** (pública, no es una contraseña). Para completar la puesta en marcha:

1. Entra al proyecto Supabase `krwwytmgxidvhbfstnzc` → **SQL Editor** → crea una consulta, pega `supabase-setup.sql` y ejecútala. Esto crea la tabla y activa políticas RLS para que cada usuario solo acceda a sus propios registros.
2. En **Authentication → Providers → Email**, deja habilitado el proveedor Email. Para probar, pulsa **Crear cuenta** en la app y confirma el correo si Supabase lo solicita. Usa el mismo correo y contraseña en el PC y en el iPhone.
3. En **Authentication → URL Configuration**, añade la URL HTTPS publicada como **Site URL** y como redirect URL permitido.
4. Publica el sitio por HTTPS. En GitHub, habilita **Settings → Pages** y elige la rama `main`, carpeta `/ (root)`. Este repositorio es privado: la disponibilidad/visibilidad de GitHub Pages depende del plan y ajustes de la cuenta. La página puede ser accesible públicamente; el inicio de sesión y RLS protegen los datos, no la URL de la web.

## Instalar

- **iPhone/iPad:** abre la URL publicada en Safari → Compartir → **Añadir a pantalla de inicio**.
- **PC:** abre la URL con Chrome o Edge → icono **Instalar** en la barra de direcciones o menú del navegador.

La PWA guarda el shell para poder abrir la interfaz sin conexión; editar y sincronizar requiere conexión a internet. Exportación mensual disponible en CSV.

## Datos existentes

Al iniciar sesión por primera vez, la app intenta importar automáticamente los datos antiguos guardados en el mismo navegador bajo las claves `barberia2-*`, siempre que ese documento no exista ya en la nube. El dispositivo debe tener acceso al mismo origen/navegador donde se usaba el HTML previo. Conserva una copia de seguridad antes de la migración.

## Seguridad y usuarios

La clave publishable del frontend no es secreta. La seguridad depende de ejecutar el SQL de configuración, mantener RLS activado y compartir el inicio de sesión solo con personas autorizadas. Nunca añadas una clave `service_role` al HTML. Para invitar a la familia/empleados, crea cuentas y configura una política de equipo explícita; por defecto, cada cuenta ve solo sus propios datos.

## Archivos

- `index.html`: aplicación y autenticación.
- `manifest.webmanifest`, `service-worker.js`, `icons/icon.svg`: PWA.
- `supabase-setup.sql`: tabla, permisos y realtime.
