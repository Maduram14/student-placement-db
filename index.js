const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017'; // MongoDB server URL
const dbName = 'studentPlacementDB';     // Database name

async function main() {
    const client = new MongoClient(url);

    try {
        // Connect to MongoDB
        await client.connect();
        console.log('✅ Connected to MongoDB');

        const db = client.db(dbName);
        const students = db.collection('students');

        // Clear old data (optional)
        await students.deleteMany({});
        console.log('🗑️ Old records removed');

        // Insert sample students
        await students.insertMany([
            { name: 'Alice', course: 'Engineering', placement: 'Company A' },
            { name: 'Bob', course: 'Science', placement: 'Company B' },
            { name: 'Charlie', course: 'Math', placement: 'Company C' }
        ]);
        console.log('📥 Sample students inserted');

        // Fetch all students
        const allStudents = await students.find().toArray();
        console.log('📋 All students:', allStudents);

    } catch (err) {
        console.error('❌ Error:', err);
    } finally {
        await client.close();
        console.log('🔒 Connection closed');
    }
}

main();