const bcrypt = require('bcrypt');
const saltRounds = 10;
const password = '1234';

bcrypt.hash(password, saltRounds, function(err, hash) {
  if (err) throw err;
  console.log('Hashed password:', hash);
});