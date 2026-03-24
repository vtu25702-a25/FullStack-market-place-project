const mysql = require('mysql2/promise');

const passwordsToTest = [
    '____akhilesh123_____',
    '___akhilesh123___',
    '__akhilesh123__',
    '_akhilesh123_',
    'akhilesh123',
    'root',
    '',
    'password'
];

async function testPasswords() {
    for (const pwd of passwordsToTest) {
        console.log(`Testing password: "${pwd}"`);
        try {
            const connection = await mysql.createConnection({
                host: 'localhost',
                user: 'root',
                password: pwd
            });
            console.log(`\n\nSUCCESS! The password is: "${pwd}"\n\n`);
            await connection.end();
            process.exit(0);
        } catch (error) {
            // failed, try next
        }
    }
    console.log('None of the passwords worked.');
    process.exit(1);
}

testPasswords();
