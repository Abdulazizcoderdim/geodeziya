## Thunder Client / Postman Collection

### 1. Create Survey

POST http://localhost:5000/api/surveys
Content-Type: application/json

{
"projectName": "Yangi yo'l qurish loyihasi",
"projectNumber": "YQL-2024-001",
"surveyor": "Sardor Toshmatov",
"location": "Toshkent, Chilonzor tumani",
"description": "Asosiy yo'l profili o'lchovlari",
"points": [
{ "x": 0, "z": 100.000, "offset": 0, "designZ": 100.000 },
{ "x": 10, "z": 100.500, "offset": 0.200, "designZ": 100.700 },
{ "x": 20, "z": 101.200, "offset": -0.150, "designZ": 101.050 },
{ "x": 30, "z": 101.800, "offset": 0.300, "designZ": 102.100 },
{ "x": 40, "z": 102.500, "offset": -0.200, "designZ": 102.300 },
{ "x": 50, "z": 103.000, "offset": 0.150, "designZ": 103.150 }
]
}

### 2. Get All Surveys

GET http://localhost:5000/api/surveys

### 3. Get Single Survey

GET http://localhost:5000/api/surveys/{surveyId}

### 4. Update Survey

PUT http://localhost:5000/api/surveys/{surveyId}
Content-Type: application/json

{
"projectName": "Yangilangan loyiha nomi",
"points": [...]
}

### 5. Delete Survey

DELETE http://localhost:5000/api/surveys/{surveyId}

### 6. Export PDF

GET http://localhost:5000/api/export/pdf/{surveyId}

### 7. Export CSV

GET http://localhost:5000/api/export/csv/{surveyId}

### 8. Export DXF

GET http://localhost:5000/api/export/dxf/{surveyId}
\*/

# 📊 Professional Survey Backend API

Geodeziya o'lchovlari uchun professional backend tizimi - grafik generatsiya va export imkoniyatlari bilan.

## 🚀 Xususiyatlar

- ✅ **Professional Grafiklar**: Chart.js yordamida yuqori sifatli geodeziya profillari
- 📄 **PDF Export**: To'liq hisobot va grafiklar
- 📊 **CSV Export**: Excel va boshqa dasturlar uchun
- 🗺️ **DXF Export**: AutoCAD va boshqa CAD dasturlar uchun
- ☁️ **Cloudinary Integration**: Grafiklarni cloud'da saqlash
- 📈 **Avtomatik Statistika**: Min/Max/Avg balandliklar, hajm hisoblari
- 🔒 **Security**: Helmet, CORS, Validation
- 💾 **MongoDB**: Ma'lumotlar bazasi
- 🎯 **TypeScript**: Type-safe development

## 📦 Texnologiyalar

- **Backend**: Node.js, Express.js, TypeScript
- **Database**: MongoDB, Mongoose
- **Charts**: Chart.js, chartjs-node-canvas
- **Export**: PDFKit, csv-writer, dxf-writer
- **Storage**: Cloudinary
- **Validation**: Joi

## 🛠️ O'rnatish

### 1. Loyihani clone qilish

```bash
git clone <repository-url>
cd survey-backend
```

### 2. Dependencies o'rnatish

```bash
npm install
```

### 3. Environment sozlash

`.env` fayl yaratish:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/survey-db

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### 4. MongoDB ishga tushirish

```bash
# Local MongoDB
mongod

# Yoki MongoDB Atlas connection string .env da
```

### 5. Serverni ishga tushirish

```bash
# Development
npm run dev

# Production build
npm run build
npm start
```

## 📚 API Documentation

### Base URL

```
http://localhost:5000/api
```

### Endpoints

#### 1. Survey CRUD Operations

**Create Survey**

```http
POST /surveys
Content-Type: application/json

{
  "projectName": "Yo'l qurish",
  "projectNumber": "YQ-2024-001",
  "surveyor": "Sardor Toshmatov",
  "location": "Toshkent",
  "points": [
    { "x": 0, "z": 100.0, "offset": 0, "designZ": 100.0 },
    { "x": 10, "z": 100.5, "offset": 0.2, "designZ": 100.7 }
  ]
}
```

**Get All Surveys**

```http
GET /surveys
```

**Get Single Survey**

```http
GET /surveys/:id
```

**Update Survey**

```http
PUT /surveys/:id
```

**Delete Survey**

```http
DELETE /surveys/:id
```

#### 2. Export Operations

**Export PDF**

```http
GET /export/pdf/:id
```

**Export CSV**

```http
GET /export/csv/:id
```

**Export DXF (AutoCAD)**

```http
GET /export/dxf/:id
```

## 📊 Response Format

### Success Response

```json
{
  "success": true,
  "message": "Survey muvaffaqiyatli yaratildi",
  "data": {
    "_id": "...",
    "projectName": "...",
    "chartImageUrl": "https://res.cloudinary.com/...",
    "statistics": {
      "minZ": 100.0,
      "maxZ": 103.0,
      "avgZ": 101.5,
      "totalCut": 0.5,
      "totalFill": 0.8
    }
  }
}
```

### Error Response

```json
{
  "success": false,
  "message": "Xato tavsifi",
  "error": "Batafsil xato"
}
```

## 🗂️ Project Structure

```
survey-backend/
├── src/
│   ├── config/          # Configuration files
│   ├── models/          # Mongoose models
│   ├── controllers/     # Route controllers
│   ├── services/        # Business logic
│   ├── routes/          # API routes
│   ├── middleware/      # Custom middleware
│   ├── types/           # TypeScript types
│   ├── utils/           # Helper functions
│   └── app.ts           # Main application
├── temp/                # Temporary export files
├── .env                 # Environment variables
├── package.json
└── tsconfig.json
```

## 🔐 Security Features

- Helmet.js - HTTP headers security
- CORS - Cross-origin resource sharing
- Input validation - Joi schemas
- Error handling - Centralized error handler
- MongoDB injection prevention

## 📈 Performance

- Efficient chart generation
- Cloudinary CDN for images
- Optimized database queries
- Proper indexing
- Error logging

## 🚀 Production Deployment

### Railway.app (Tavsiya etiladi)

1. railway.app da account ochish
2. GitHub repository ulash
3. Environment variables sozlash
4. Auto-deploy

### Heroku

```bash
heroku create survey-backend
heroku config:set MONGO_URI=your_mongodb_uri
git push heroku main
```

### Docker

```bash
docker-compose up -d
```

## 📝 Testing

Postman yoki Thunder Client ishlatish:

1. Collection import qilish
2. Environment variables sozlash
3. Testlarni ishga tushirish

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📄 License

MIT License

## 👨‍💻 Author

Professional Survey Backend System
Geodeziya va qurilish sohasida ishlatish uchun

## 📞 Support

Issues: GitHub Issues
Email: support@example.com

---

Made with ❤️ for Geodesy Professionals
