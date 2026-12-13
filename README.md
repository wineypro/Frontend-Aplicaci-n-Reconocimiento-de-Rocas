# GeoDex Mobile

Aplicación móvil educativa desarrollada con React Native y Expo para la identificación, catalogación y aprendizaje de rocas y minerales. Se integra con el backend REST de reconocimiento de rocas (Node.js, Express, Sequelize y SQLite) y la API externa de GeoDex.

## Stack tecnológico

* React Native y Expo
* React Navigation (Native Stack)
* AsyncStorage (persistencia de sesión JWT y sesión temporal de invitado)
* Expo Image Picker (cámara y galería)
* Vector Icons (`@expo/vector-icons/Feather`)
* Safe Area Context (`react-native-safe-area-context`)

## Requisitos previos

* Node.js (versión LTS recomendada)
* npm
* Backend de reconocimiento de rocas en ejecución
* Android Studio, Xcode o la app Expo Go en un dispositivo físico

## Instalación y configuración del backend

1. Clona el repositorio e instala dependencias:

```bash
git clone <url-del-repositorio>
cd Frontend-Aplicaci-n-Reconocimiento-de-Rocas
npm install
```

2. Crea un archivo `.env` en la raíz del proyecto a partir de `.env.example`:

```env
EXPO_PUBLIC_API_URL=http://localhost:8080/api
```

Notas importantes para la conexión:

* En **Web** o **simulador iOS**, `http://localhost:8080/api` funciona directamente.
* En **emulador Android**, usa `http://10.0.2.2:8080/api`.
* En **dispositivo físico con Expo Go**, reemplaza `localhost` por la dirección IP local de tu equipo en la misma red Wi-Fi (por ejemplo, `http://192.168.1.50:8080/api`).

3. Ejecuta la aplicación:

```bash
npx expo start
```

Para abrir directamente en una plataforma:

```bash
npm run android
npm run ios
npm run web
```

## Estructura de carpetas

```text
.
├── App.js
├── app.json
├── index.js
├── package.json
├── .env.example
├── README.md
├── assets/
│   └── blocks/
├── docs/
│   └── screenshots/
└── src/
    ├── api/
    │   ├── apiClient.js
    │   └── services.js
    ├── components/
    │   └── UI.js
    ├── context/
    │   └── AuthContext.js
    ├── navigation/
    │   └── AppNavigator.js
    ├── screens/
    │   ├── SplashScreen.js
    │   ├── HomeDashboardScreen.js
    │   ├── admin/
    │   │   ├── AdminScreen.js
    │   │   ├── AdminStatsTab.js
    │   │   ├── AdminUsersTab.js
    │   │   ├── AdminCatalogTab.js
    │   │   ├── AdminAchievementsTab.js
    │   │   └── adminStyles.js
    │   ├── auth/
    │   │   ├── WelcomeScreen.js
    │   │   ├── LoginScreen.js
    │   │   └── RegisterScreen.js
    │   ├── catalog/
    │   │   ├── CatalogScreen.js
    │   │   └── RockDetailScreen.js
    │   ├── collection/
    │   │   └── CollectionScreen.js
    │   ├── progress/
    │   │   └── ProgressScreen.js
    │   └── recognition/
    │       └── RecognitionScreen.js
    ├── theme/
    │   └── theme.js
    └── utils/
        └── rockImages.js
```

## Flujos de navegación y roles

* **Anónimo (`Welcome` -> `Login` / `Register`):** pantalla inicial con acceso a inicio de sesión, registro o creación de sesión temporal de invitado.
* **Invitado (`Dashboard`):** acceso al catálogo, escáner con límite de 10 reconocimientos por sesión (`X-Guest-Token`), hallazgos temporales y progreso temporal con banner para migrar datos a una cuenta registrada (`GuestUpgrade`).
* **Usuario autenticado (`Dashboard`):** acceso ilimitado al escáner, catálogo con filtros, colección personal con laboratorio de fusión, progreso persistente, logros automáticos y formulario de retroalimentación (crear y editar feedback propio).
* **Docente / Maestro (`roleId: 2`):** mismos accesos que un usuario autenticado más edición directa de la ficha pedagógica en `RockDetailScreen`.
* **Administrador (`roleId: 3`):** acceso al módulo `AdminScreen` con cuatro pestañas modularizadas: Supervisión, Usuarios, Catálogo (rocas, tipos y categorías) y Logros.

## Habilitación de roles y cuentas de prueba

Por seguridad, no se incluyen contraseñas reales en este repositorio:

* **Administrador:** se inicializa automáticamente mediante el seeder del backend (`src/database/seedAdmin.js`) utilizando las variables definidas en el `.env` del servidor backend.
* **Estudiante:** puede registrarse directamente desde la pantalla `Crear Cuenta` de la app.
* **Docente:** un administrador puede promover cualquier cuenta registrada al rol Docente desde `Panel de Administración -> Usuarios`.

## Funcionalidades implementadas

* **Autenticación y sesión:** registro, inicio de sesión, restauración automática de sesión, cierre de sesión con confirmación y migración de progreso desde invitado.
* **Catálogo de rocas:** listado en grilla, búsqueda por texto, filtros combinables por tipo, categoría y rango de dureza de Mohs, vista previa inferior y ficha geológica completa con galería acumulativa de capturas.
* **Reconocimiento por imagen:** captura desde cámara o selección desde galería, previsualización, envío `multipart/form-data` al backend, manejo de límite de invitado y reintento ante errores de red.
* **Colección y fusión:** visualización de rocas descubiertas con fecha de primer hallazgo y contador de reconocimientos, además de mesa de fusión geológica para usuarios autenticados.
* **Progreso, logros y feedback:** indicadores de avance, barra de porcentaje del catálogo, listado diferenciado de logros desbloqueados/bloqueados e historial con creación y edición de retroalimentación.
* **Administración:** supervisión de métricas, gestión de usuarios/roles/estados, CRUD de rocas, tipos, categorías y logros con confirmaciones en acciones destructivas.

## Decisiones de UX/UI y accesibilidad

* **Objetivos táctiles accesibles:** botones, campos de texto, pestañas y selectores utilizan una altura mínima de `48 px` (`MIN_TOUCH_SIZE`) definida en `src/theme/theme.js`.
* **Compatibilidad con lectores de pantalla:** uso de `accessibilityRole`, `accessibilityLabel`, `accessibilityState` y `accessibilityViewIsModal` en controles interactivos, alertas y modales.
* **No dependencia exclusiva del color:** los estados de logros, validaciones y errores combinan color, texto explícito e íconos vectoriales (`Feather`).
* **Adaptación móvil y teclado:** uso de `SafeAreaView`, `useSafeAreaInsets` para áreas seguras y `KeyboardAvoidingView` con `keyboardShouldPersistTaps="handled"` en todas las pantallas y modales con formularios.
* **Prevención y recuperación de errores:** `LoadingState`, `EmptyState`, `ErrorState` con acción de reintento y `ConfirmModal` antes de acciones destructivas o cierre de sesión.

## Capturas de pantalla

### Pantalla de bienvenida y acceso
![Pantalla de bienvenida](./docs/screenshots/01-welcome.png)

### Panel principal
![Panel principal](./docs/screenshots/02-dashboard.png)

### Catálogo y filtros
![Catálogo y filtros](./docs/screenshots/03-catalog.png)

### Reconocimiento por imagen
![Reconocimiento por imagen](./docs/screenshots/04-recognition.png)

### Colección y progreso
![Colección y progreso](./docs/screenshots/05-collection-progress.png)

### Panel de administración
![Panel de administración](./docs/screenshots/06-admin.png)

## Limitaciones conocidas de integración

* El reconocimiento automático depende de la disponibilidad de la API externa de GeoDex configurada en el backend; si el servicio externo no responde, la app muestra un estado de error con opción de reintento.
* El acceso a la cámara requiere ejecutar la aplicación en un dispositivo físico o en un emulador con cámara configurada; en entorno Web se utiliza la selección de archivos desde galería.

## Autor

Adriano Soca