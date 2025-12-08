-- 1. Ver Todas las Tablas y Vistas 📊

[
  {
    "table_name": "completed_missions",
    "table_type": "BASE TABLE"
  },
  {
    "table_name": "feedback",
    "table_type": "BASE TABLE"
  },
  {
    "table_name": "profiles",
    "table_type": "BASE TABLE"
  }
]

-- Consulta SQL para Relaciones (Claves Foráneas):

[
  {
    "tabla_origen": "completed_missions",
    "columna_origen": "user_id",
    "tabla_destino": "profiles",
    "columna_destino": "id",
    "nombre_restriccion": "completed_missions_user_id_fkey"
  },
  {
    "tabla_origen": "feedback",
    "columna_origen": "user_id",
    "tabla_destino": "profiles",
    "columna_destino": "id",
    "nombre_restriccion": "feedback_user_id_fkey"
  }
]