// הגדרות החיבור ל-ArcGIS Online.
// service: כתובת ה-FeatureServer של השאלון (בלי מספר שכבה בסוף). השכבות והטבלאות מזוהות אוטומטית.
// השאירו ריק כדי להציג נתוני דמו מ-data.json.
window.DASH_CONFIG={
  service: "https://desheoli.maps.arcgis.com/home/item.html?id=a98fc7c6dfe741a2aa2eb90c490f9c63#overview",
  // polygons: "https://services7.arcgis.com/.../FeatureServer/0",   // ברירת מחדל: שכבת הפוליגונים הקיימת
  refreshMinutes: 5,
  label: "נתונים חיים"
  // token: ""   // רק אם השכבות אינן ציבוריות
};
