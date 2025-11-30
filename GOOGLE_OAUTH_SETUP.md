# 🔐 Configuración de Google OAuth - Pasos Finales

## ✅ Lo Que Ya Está Hecho:

1. ✅ Backend actualizado con rutas de Google OAuth
2. ✅ Frontend actualizado para usar Google login directo
3. ✅ Dependencias instaladas (authlib, httpx)
4. ✅ Todo el código de Stripe intacto y funcionando
5. ✅ Sistema simplificado - sin Emergent Auth

## 🔧 Lo Que NECESITAS Hacer (5 minutos):

### Paso 1: Obtener Credenciales de Google

1. **Ve a:** https://console.cloud.google.com/apis/credentials

2. **Crea un Proyecto Nuevo** (si no tienes uno):
   - Nombre: "Academia Emporio"
   - Clic en "Crear"

3. **Configura la Pantalla de Consentimiento OAuth:**
   - Ve a "OAuth consent screen" en el menú lateral
   - Tipo: **External**
   - Nombre de la aplicación: **Academia Emporio**
   - Email de soporte: **tu email**
   - Guarda y continúa

4. **Crea Credenciales OAuth 2.0:**
   - Ve a "Credentials" → "Create Credentials" → "OAuth client ID"
   - Tipo de aplicación: **Web application**
   - Nombre: **Academia Emporio Web**
   
   **🚨 IMPORTANTE - URIs Autorizados:**
   
   **JavaScript origins:**
   ```
   https://auth-redirect-fix-9.preview.emergentagent.com
   http://localhost:3000
   ```
   
   **Redirect URIs:**
   ```
   https://auth-redirect-fix-9.preview.emergentagent.com/api/auth/google/callback
   http://localhost:8000/api/auth/google/callback
   ```

5. **Copia las Credenciales:**
   - Te aparecerá un popup con:
     - **Client ID** (empieza con algo como: `123456789-abcdef.apps.googleusercontent.com`)
     - **Client Secret** (algo como: `GOCSPX-abcdef123456`)
   - ⚠️ GUÁRDALAS - las necesitas para el siguiente paso

---

### Paso 2: Configurar las Variables de Entorno

Edita el archivo `/app/backend/.env` y reemplaza estas líneas:

```bash
# ANTES:
GOOGLE_CLIENT_ID="TU_GOOGLE_CLIENT_ID_AQUI"
GOOGLE_CLIENT_SECRET="TU_GOOGLE_CLIENT_SECRET_AQUI"

# DESPUÉS (con tus credenciales reales):
GOOGLE_CLIENT_ID="123456789-abcdef.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="GOCSPX-abcdef123456"
```

---

### Paso 3: Reiniciar el Backend

En la terminal ejecuta:

```bash
sudo supervisorctl restart backend
```

---

## 🎯 Cómo Funciona Ahora:

### Flujo Completo:

```
1. Usuario hace clic en "Acceso Inmediato"
   ↓
2. Frontend llama a: /api/auth/google/login
   ↓
3. Backend redirige a Google OAuth
   ↓
4. Usuario hace login con Google
   ↓
5. Google redirige a: /api/auth/google/callback
   ↓
6. Backend:
   - Obtiene datos del usuario de Google
   - Crea/actualiza usuario en MongoDB
   - Crea sesión con cookie
   - Redirige a: /checkout
   ↓
7. Frontend en /checkout:
   - Detecta usuario autenticado (cookie)
   - Llama a POST /api/subscriptions/checkout
   - Obtiene checkout_url de Stripe
   - Redirige a Stripe
   ↓
8. Usuario completa pago en Stripe
   ↓
9. Webhook de Stripe activa suscripción
   ↓
10. Usuario puede acceder al catálogo
```

---

## ✅ Ventajas de Esta Implementación:

1. **Sin Emergent Auth** - No depende de servicios externos
2. **Google OAuth Nativo** - Más confiable y estándar
3. **Cookie-based** - Más seguro que localStorage
4. **Todo el código de Stripe intacto** - Nada se perdió
5. **Simple y directo** - Sin procesamiento complejo de session_id

---

## 🧪 Para Probar:

1. Configura las credenciales de Google (Paso 1 y 2)
2. Reinicia backend (Paso 3)
3. Abre el preview de la app
4. Haz clic en "Acceso Inmediato"
5. Deberías ver la pantalla de login de Google
6. Después del login → automáticamente a /checkout
7. Luego → Stripe Checkout

---

## 📝 Notas Importantes:

- ⚠️ Las credenciales de Google son para **modo desarrollo**
- Para producción necesitarás verificar la app con Google
- El dominio del preview ya está configurado en FRONTEND_URL
- Las cookies funcionan con `secure=True` y `samesite="none"`

---

## 🆘 Si Algo Falla:

**Error: "redirect_uri_mismatch"**
- Verifica que los Redirect URIs en Google Console coincidan exactamente
- Debe incluir: `https://auth-redirect-fix-9.preview.emergentagent.com/api/auth/google/callback`

**Error: "invalid_client"**
- Verifica que GOOGLE_CLIENT_ID y GOOGLE_CLIENT_SECRET estén correctos en .env
- Reinicia el backend después de cambiar .env

**Usuario no se autentica:**
- Abre la consola del navegador (F12)
- Ve a la pestaña "Network"
- Busca la petición a `/api/auth/me` y verifica si retorna 200 OK

---

## 📞 Próximos Pasos:

Una vez configuradas las credenciales de Google:
1. Prueba el flujo completo
2. Si funciona → ¡Listo para usar!
3. Si falla → Comparte los logs de consola y backend

