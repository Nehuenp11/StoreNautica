# Store Náutica

Store Náutica es una tienda y sitio institucional de experiencias náuticas desarrollado como una aplicación web full-stack. La interfaz presenta embarcaciones, motores y equipamiento, junto con un carrusel destacado, secciones informativas y enlaces de contacto.

El repositorio contiene dos aplicaciones independientes:

- **Frontend:** Angular 22 con renderizado del lado del servidor (SSR).
- **Backend:** Java con Maven y un servidor HTTP basado en `HttpServer`.

## Funcionalidades actuales

- Carrusel principal con tres destacados y controles de navegación.
- Secciones de embarcaciones, motores y equipamiento.
- Presentación institucional y llamada a la acción.
- Reproducción de contenido multimedia.
- Diseño adaptable a dispositivos móviles y escritorio.
- Endpoints HTTP básicos en el backend.

## Tecnologías

### Frontend

- Angular 22.3
- Angular SSR
- TypeScript 6
- RxJS
- Tailwind CSS 4
- Express 5
- Vitest

### Backend

- Java
- Maven Wrapper
- Spring Boot Maven plugin 4.2.1
- `com.sun.net.httpserver.HttpServer`

## Requisitos

- Java compatible con la versión configurada en `Backend/pom.xml`.
- Maven opcional: se puede utilizar el wrapper incluido.
- Node.js 20 o superior.
- npm 11 o superior.

## Instalación

Clonar el repositorio y entrar al directorio raíz:

```bash
git clone https://github.com/Nehuenp11/StoreNautica.git
cd StoreNautica
```

Instalar las dependencias del frontend:

```bash
cd Frontend/StoreNautica
npm install
```

## Ejecutar el proyecto

### Frontend

Desde `Frontend/StoreNautica`:

```bash
npm start
```

La aplicación estará disponible en `http://localhost:4200/`.

Para compilar el frontend junto con SSR:

```bash
npm run build
```

Los artefactos se generan en `dist/StoreNautica`.

Para ejecutar el servidor SSR construido:

```bash
npm run serve:ssr:StoreNautica
```

Por defecto, Express escucha en `http://localhost:4000/`.

### Backend

Desde `Backend`:

```bash
./mvnw spring-boot:run
```

En Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

El servidor HTTP se inicia en el puerto `8080`.

Endpoint disponible:

| Método | Ruta | Parámetro | Ejemplo | Respuesta |
| --- | --- | --- | --- | --- |
| `GET` | `/hello` | `name` opcional | `http://localhost:8080/hello?name=Nautica` | `Hello Nautica!` |

Sin el parámetro `name`, el endpoint responde `Hello World!`.

## Pruebas

### Frontend

Desde `Frontend/StoreNautica`:

```bash
npm test -- --watch=false
```

### Backend

Desde `Backend`:

```bash
./mvnw test
```

En Windows:

```powershell
.\mvnw.cmd test
```

## Estado actual

El proyecto es una base funcional en desarrollo. El frontend compila y genera la aplicación SSR correctamente.

Al momento de redactar este README:

- La prueba del frontend relacionada con el título original está desactualizada: espera `Hello, StoreNautica`, pero la interfaz muestra `Tu próxima aventuraestá en el agua.`.
- La prueba de contexto del backend necesita una configuración Spring Boot válida mediante `@SpringBootConfiguration` o una clase de configuración explícita.
- La aplicación backend utiliza `HttpServer` y todavía no expone controladores REST con Spring MVC.
- El proyecto no tiene configurada una base de datos ni una integración completa frontend-backend.
- Las imágenes y el video del frontend se cargan desde servicios externos y requieren conexión a internet.
# StoreNautica
