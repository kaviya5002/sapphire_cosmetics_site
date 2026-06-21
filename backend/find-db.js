require('dotenv').config()
const mongoose = require('mongoose')

const findDatabase = async () => {
  try {
    console.log('🔄 Connecting to MongoDB Atlas...')
    await mongoose.connect(process.env.MONGO_URI)
    console.log('✅ Connected to MongoDB Atlas')

    const admin = mongoose.connection.db.admin()
    const databases = await admin.listDatabases()
    
    console.log('\n📊 Available databases:')
    for (const db of databases.databases) {
      console.log(`\n🗄️ Database: ${db.name}`)
      
      const database = mongoose.connection.client.db(db.name)
      const collections = await database.listCollections().toArray()
      
      for (const collection of collections) {
        const coll = database.collection(collection.name)
        const count = await coll.countDocuments()
        console.log(`  📁 ${collection.name}: ${count} documents`)
        
        if (collection.name === 'products' && count > 0) {
          const sample = await coll.findOne()
          console.log(`    Sample: ${sample.name} - ₹${sample.price}`)
        }
      }
    }

    process.exit(0)
  } catch (error) {
    console.error('❌ Error:', error.message)
    process.exit(1)
  }
}

findDatabase()