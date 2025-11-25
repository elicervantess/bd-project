import { pool, query } from './lib/db.js';

async function testConnection() {
  console.log('🔍 Probando conexión a PostgreSQL...\n');
  
  try {
    // Test 1: Conexión básica
    const result = await pool.query('SELECT NOW() as now');
    console.log('✅ Conexión exitosa!');
    console.log('📅 Fecha/hora del servidor:', result.rows[0].now);
    
    // Test 2: Verificar versión de PostgreSQL
    const version = await pool.query('SELECT version()');
    console.log('🐘 PostgreSQL:', version.rows[0].version.split(',')[0]);
    
    // Test 3: Listar tablas
    const tables = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);
    
    console.log('\n📊 Tablas en la base de datos:');
    if (tables.rowCount > 0) {
      tables.rows.forEach(row => {
        console.log(`  - ${row.table_name}`);
      });
    } else {
      console.log('  ⚠️  No hay tablas. Ejecuta el schema.sql primero.');
    }
    
    // Test 4: Contar registros si existen tablas
    if (tables.rowCount > 0) {
      console.log('\n📈 Cantidad de registros:');
      
      const tableNames = tables.rows.map(row => row.table_name);
      
      for (const tableName of tableNames) {
        try {
          const count = await pool.query(`SELECT COUNT(*) as total FROM ${tableName}`);
          console.log(`  - ${tableName}: ${count.rows[0].total} registros`);
        } catch (err) {
          console.log(`  - ${tableName}: Error al contar`);
        }
      }
    }
    
    console.log('\n✨ Todas las pruebas completadas exitosamente!\n');
    
  } catch (error) {
    console.error('\n❌ Error de conexión:');
    console.error('Mensaje:', error.message);
    console.error('\n💡 Verifica que:');
    console.error('  1. PostgreSQL esté ejecutándose');
    console.error('  2. Las credenciales en .env.local sean correctas');
    console.error('  3. La base de datos "veterinaria" exista');
    console.error('\nPara crear la base de datos, ejecuta:');
    console.error('  psql -U postgres -c "CREATE DATABASE veterinaria;"\n');
  } finally {
    await pool.end();
  }
}

testConnection();
