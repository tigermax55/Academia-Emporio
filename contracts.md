# Academia Emporio - API Contracts

## Architecture Overview

### Authentication Flow
1. User clicks "Acceder con Google"
2. Redirect to Emergent Auth → Google OAuth
3. User returns with session_id in URL fragment
4. Frontend sends session_id to backend
5. Backend stores session and creates/updates user
6. Session token stored in httpOnly cookie

### Subscription Flow
1. User selects plan (category: 18€, complete: 27€)
2. Backend creates Stripe checkout session
3. User completes payment on Stripe
4. Stripe redirects to success URL with session_id
5. Frontend polls backend for payment status
6. Backend updates user subscription status

---

## API Endpoints

### Auth Endpoints

#### POST /api/auth/session
Store session from Emergent Auth
```json
Request:
{
  "id": "string",
  "email": "string", 
  "name": "string",
  "picture": "string",
  "session_token": "string"
}

Response:
{
  "id": "string",
  "email": "string",
  "name": "string",
  "picture": "string",
  "subscription": {
    "status": "none|active|cancelled",
    "plan": "category|complete|null",
    "category_access": ["trading", "ecommerce"] | "all",
    "expires_at": "datetime"
  }
}
```

#### GET /api/auth/me
Get current user (from cookie)
```json
Response:
{
  "id": "string",
  "email": "string",
  "name": "string",
  "picture": "string",
  "subscription": {...}
}
```

#### POST /api/auth/logout
Clear session

---

### Subscription Endpoints

#### POST /api/subscriptions/checkout
Create Stripe checkout session
```json
Request:
{
  "plan_id": "category|complete",
  "category_id": "trading|ecommerce|..." (only for category plan),
  "origin_url": "string"
}

Response:
{
  "checkout_url": "string",
  "session_id": "string"
}
```

#### GET /api/subscriptions/status/{session_id}
Check payment status after Stripe redirect
```json
Response:
{
  "status": "pending|paid|expired",
  "subscription": {...}
}
```

#### GET /api/subscriptions/plans
Get available subscription plans
```json
Response:
{
  "plans": [
    {
      "id": "category",
      "name": "Plan Categoría",
      "price": 18.00,
      "currency": "eur",
      "description": "...",
      "features": [...]
    },
    {
      "id": "complete", 
      "name": "Plan Completo",
      "price": 27.00,
      "currency": "eur",
      "description": "...",
      "features": [...]
    }
  ]
}
```

---

### Course Endpoints

#### GET /api/courses
Get all courses (with lock status based on user subscription)
```json
Response:
{
  "courses": [
    {
      "id": "string",
      "title": "string",
      "instructor": "string",
      "category": "string",
      "image": "string",
      "value": 997,
      "rating": 4.9,
      "students": 3420,
      "duration": "48h",
      "featured": true,
      "is_locked": true|false
    }
  ]
}
```

#### GET /api/courses/{course_id}
Get single course details
```json
Response:
{
  "id": "string",
  "title": "string",
  "instructor": "string",
  "category": "string",
  "description": "string",
  "modules": [
    {
      "id": "string",
      "title": "string",
      "lessons": [
        {
          "id": "string",
          "title": "string",
          "duration": "10:30",
          "is_locked": true|false
        }
      ]
    }
  ],
  "is_locked": true|false
}
```

#### GET /api/courses/{course_id}/lessons/{lesson_id}/video
Get presigned URL for video (only if user has access)
```json
Response:
{
  "video_url": "string (presigned URL - expires in 2h)",
  "expires_at": "datetime"
}
```

---

### Categories Endpoints

#### GET /api/categories
Get all categories with course counts
```json
Response:
{
  "categories": [
    {
      "id": "trading",
      "name": "Trading",
      "icon": "TrendingUp",
      "course_count": 8
    }
  ]
}
```

---

## MongoDB Collections

### users
```json
{
  "_id": "string (Google ID)",
  "email": "string",
  "name": "string", 
  "picture": "string",
  "subscription": {
    "status": "none|active|cancelled",
    "plan": "category|complete|null",
    "category_access": ["trading"] | "all",
    "stripe_customer_id": "string",
    "stripe_subscription_id": "string",
    "current_period_end": "datetime"
  },
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

### user_sessions
```json
{
  "_id": "ObjectId",
  "user_id": "string",
  "session_token": "string",
  "expires_at": "datetime",
  "created_at": "datetime"
}
```

### payment_transactions
```json
{
  "_id": "ObjectId",
  "user_id": "string",
  "email": "string",
  "stripe_session_id": "string",
  "plan_id": "category|complete",
  "category_id": "string|null",
  "amount": 27.00,
  "currency": "eur",
  "status": "pending|paid|failed|expired",
  "payment_status": "unpaid|paid",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

### courses (future - currently mock)
```json
{
  "_id": "string",
  "title": "string",
  "instructor": "string",
  "category": "string",
  "description": "string",
  "image": "string",
  "value": 997,
  "rating": 4.9,
  "students": 3420,
  "duration": "48h",
  "featured": true,
  "minio_path": "courses/wealthy-traders/",
  "modules": [
    {
      "id": "string",
      "title": "Módulo 1",
      "lessons": [
        {
          "id": "string",
          "title": "Introducción",
          "duration": "10:30",
          "minio_key": "courses/wealthy-traders/mod1/lesson1.mp4"
        }
      ]
    }
  ],
  "created_at": "datetime"
}
```

---

## MinIO Integration (Future)

### Configuration
```python
MINIO_ENDPOINT = os.environ.get('MINIO_ENDPOINT')  # e.g., "192.168.1.100:9000"
MINIO_ACCESS_KEY = os.environ.get('MINIO_ACCESS_KEY')
MINIO_SECRET_KEY = os.environ.get('MINIO_SECRET_KEY')
MINIO_BUCKET = os.environ.get('MINIO_BUCKET', 'academia-emporio')
MINIO_SECURE = os.environ.get('MINIO_SECURE', 'false').lower() == 'true'
```

### Presigned URL Generation
```python
from minio import Minio

def get_presigned_video_url(minio_key: str, expires: int = 7200) -> str:
    """
    Generate presigned URL for video streaming.
    URL expires in 2 hours by default.
    """
    client = Minio(
        MINIO_ENDPOINT,
        access_key=MINIO_ACCESS_KEY,
        secret_key=MINIO_SECRET_KEY,
        secure=MINIO_SECURE
    )
    
    url = client.presigned_get_object(
        MINIO_BUCKET,
        minio_key,
        expires=timedelta(seconds=expires)
    )
    return url
```

### Folder Structure in MinIO
```
academia-emporio/
├── courses/
│   ├── wealthy-traders/
│   │   ├── thumbnail.jpg
│   │   ├── mod1/
│   │   │   ├── lesson1.mp4
│   │   │   ├── lesson2.mp4
│   │   └── mod2/
│   │       └── ...
│   ├── agencia-navigator/
│   │   └── ...
```

---

## Mock Data Location
- Frontend mock: `/app/frontend/src/data/mock.js`
- Backend mock: `/app/backend/data/mock_courses.py`

## Integration Notes
1. Stripe webhook will update subscription status
2. MinIO credentials will be added to .env when ready
3. Courses collection will be populated from MinIO folder structure
