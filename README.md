# Medication App

Aplicación móvil para gestionar medicamentos, planes de toma y recordatorios.

> Estado: proyecto en fase inicial. La primera versión funciona de forma local y sin cuenta de usuario.

## Tecnologías

- React Native
- Expo
- TypeScript
- Expo Router
- npm

La aplicación móvil no se ejecuta dentro de Docker. Expo, Metro, el emulador y los dispositivos físicos se utilizan directamente desde el equipo de desarrollo. Docker se incorporará más adelante para el backend FastAPI y PostgreSQL.

## Requisitos previos

- Git.
- Node.js en una versión LTS compatible.
- npm, incluido con Node.js.
- Un editor como Visual Studio Code.
- Para probar en móvil:
  - un dispositivo físico compatible, o
  - Android Studio y un emulador Android, o
  - macOS y Xcode para el simulador de iOS.

Comprueba la instalación:

```bash
git --version
node --version
npm --version
```

## Crear el proyecto por primera vez

Este apartado solo debe ejecutarlo la persona que inicialice el repositorio.

Desde la raíz del repositorio:

```bash
mkdir apps
npx create-expo-app@latest apps/mobile --template default@sdk-57
```

La plantilla `default` incluye TypeScript y Expo Router. El SDK queda fijado inicialmente a la versión 57 para que todos trabajemos sobre la misma base.

Después de verificar el proyecto, deben subirse al repositorio `package.json` y `package-lock.json`. No debe subirse `node_modules`.

## Instalar el proyecto existente

Clona el repositorio y entra en la aplicación móvil:

```bash
git clone <URL_DEL_REPOSITORIO>
cd <NOMBRE_DEL_REPOSITORIO>/apps/mobile
npm ci
```

Se utiliza `npm ci` porque instala exactamente las versiones registradas en `package-lock.json`.

## Ejecutar la aplicación

Desde `apps/mobile`:

```bash
npm start
```

También puede utilizarse:

```bash
npm run android
npm run ios
npm run web
```

Notas:

- El simulador de iOS necesita macOS y Xcode.
- En Windows puede utilizarse Android, web o un dispositivo iOS físico mediante las herramientas de Expo.
- El ordenador y el dispositivo deben estar normalmente en la misma red.
- Si la conexión local falla, puede iniciarse un túnel:

```bash
npx expo start --tunnel
```

## Comprobaciones técnicas

Ejecuta estas comprobaciones antes de crear un pull request:

```bash
npx tsc --noEmit
npx expo-doctor
```

Cuando se configuren lint y pruebas, se añadirán también:

```bash
npm run lint
npm test
```

## Estructura inicial

```text
.
├── README.md
├── apps/
│   └── mobile/          # Aplicación React Native con Expo
├── docs/                # Decisiones y documentación
└── .github/
    └── workflows/       # Integración continua
```

Estructura futura, todavía no necesaria para ejecutar el móvil:

```text
services/api/            # FastAPI
packages/api-client/     # Cliente TypeScript generado desde OpenAPI
infra/                   # Docker Compose y despliegue
```

## Expo Go y development builds

Expo Go puede utilizarse para una comprobación rápida o para aprendizaje. Para el desarrollo real del producto se configurará un development build de Expo, necesario cuando se incorporen dependencias nativas o configuraciones que Expo Go no incluya.

La configuración de EAS y del development build se realizará en una tarea independiente; no es necesaria para crear por primera vez el proyecto TypeScript.

## Docker

Docker no es un requisito para instalar o ejecutar la aplicación móvil.

Cuando exista backend, se añadirá un archivo `compose.yaml` para levantar servicios como:

- FastAPI.
- PostgreSQL.
- Servicios auxiliares de desarrollo, si fueran necesarios.

Esto permitirá ejecutar el backend con un comando independiente, sin introducir el emulador, Expo ni Metro dentro de contenedores.

## Solución de problemas

Limpiar la caché de Expo:

```bash
npx expo start --clear
```

Reinstalar limpiamente las dependencias según `package-lock.json`:

```bash
npm ci
```

No compartas datos médicos reales, credenciales ni archivos `.env` mediante el repositorio, incidencias, capturas de pantalla o logs.

## Flujo de trabajo

1. Crear una rama desde `main`.
2. Implementar una tarea pequeña.
3. Ejecutar las comprobaciones locales.
4. Crear un pull request vinculado a su issue.
5. Solicitar revisión y validación QA.
6. Integrar el cambio cuando cumpla los criterios de aceptación.
