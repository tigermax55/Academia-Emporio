# 🔍 Instrucciones de Debugging - Login Redirect

## Problema Actual
Después de hacer login con Google, no redirige a ningún sitio y vuelve a la página de login.

## Para Debug - Necesito Ver Los Logs

### Paso 1: Abrir Consola del Navegador
1. Presiona `F12` o `Ctrl+Shift+I` (Windows/Linux) o `Cmd+Option+I` (Mac)
2. Ve a la pestaña **Console**

### Paso 2: Limpiar Consola
1. Haz clic derecho en la consola → "Clear console"
2. O presiona `Ctrl+L`

### Paso 3: Reproducir el Problema
1. Haz clic en "Acceso Inmediato" o cualquier botón de suscripción
2. Completa el login con Google en Emergent Auth
3. **NO CIERRES LA VENTANA** después de que termine

### Paso 4: Copiar TODOS los Logs
1. En la consola, verás muchos mensajes que empiezan con `===`, `✅`, `🔐`, etc.
2. Haz clic derecho en la consola → "Save as..."
3. O selecciona TODO el texto y cópialo

### Logs Importantes a Buscar:

```
=== App.js - Checking session on mount ===
Current URL: ...
Current hash: ...
Session ID from hash: ...
```

## Lo Que Estoy Buscando:

1. **¿Emergent Auth está regresando a tu app?**
   - Mira si el "Current URL" después del login incluye tu dominio

2. **¿Hay un session_id en la URL?**
   - Busca líneas que digan "Session ID from hash: Found" o "Not found"

3. **¿Se está procesando el login?**
   - Busca líneas con 🔐 "Processing new Google login"

4. **¿Se está creando el usuario?**
   - Busca líneas con ✅ "Authentication completed successfully"

## Posibles Causas del Problema:

### A) Emergent Auth no está redirigiendo
**Síntoma:** Después del login, sigues en `auth.emergentagent.com`
**Solución:** Problema con la configuración de Emergent Auth

### B) Redirige pero sin session_id
**Síntoma:** URL regresa a tu app pero los logs muestran "Session ID: Not found"
**Solución:** Problema con cómo Emergent Auth envía el session_id

### C) Session_id existe pero no se procesa
**Síntoma:** Logs muestran "Session ID: Found" pero no hay usuario
**Solución:** Problema con la API de Emergent Auth o nuestro backend

---

## Test Manual Alternativo

Si no funciona el flujo normal, prueba esto:

### Verificar que el Backend Funciona:

```bash
# En tu terminal o en Postman:
curl -X POST http://localhost:8001/api/auth/session \
  -H "Content-Type: application/json" \
  -d '{
    "id": "test-123",
    "email": "test@test.com",
    "name": "Test",
    "picture": "https://via.placeholder.com/150",
    "session_token": "test-token-123"
  }'
```

Si esto responde con un usuario, el backend funciona.

### Verificar que puede crear Stripe Checkout:

```bash
curl -X POST http://localhost:8001/api/subscriptions/checkout \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer test-token-123" \
  -d '{
    "plan_id": "complete",
    "origin_url": "https://auth-redirect-fix-9.preview.emergentagent.com"
  }'
```

Si esto responde con una `checkout_url` de Stripe, el flujo de pago funciona.

---

## Comparte Conmigo:

1. ✅ Los logs completos de la consola del navegador
2. ✅ La URL a la que llegas después del login (copia la URL completa de la barra de direcciones)
3. ✅ Cualquier error en rojo que aparezca en la consola
