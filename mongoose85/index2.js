// getting-started.js
const mongoose = require('mongoose');

main().catch(err => console.log(err));

async function main() {
  // Use the newUrlParser and useUnifiedTopology options in the connect method
  await mongoose.connect('mongodb://127.0.0.1:27017/test', { useNewUrlParser: true, useUnifiedTopology: true });

  // Define the Kitten schema
  const kittySchema = new mongoose.Schema({
    name: String
  });

  // Define a method for the Kitten schema
  kittySchema.methods.speak = function () {
    const greeting = this.name;
    console.log(greeting);
  };

  // Define the Kitten model using the schema
  const Kitten = mongoose.model('harrykitty', kittySchema);

  // Create a new instance of the Kitten model
  const harryKitten = new Kitten({ name: 'harryKitty' });

  // Access the correct property name (harryKitten, not harrykitty)
  console.log(harryKitten.name); // 'harryKitty'

  // Save the harryKitten instance to the database
  await saveKitten(harryKitten);
}

async function saveKitten(kitten) {
  try {
    await kitten.save();
    kitten.speak(); // Call the speak method after saving
    console.log('Kitten saved successfully!');
  } catch (err) {
    console.error(err);
  }
}

Kitten.find( { name: "harryKitty" }, function (err, kittens) {
    if (err) return console.error(err);
    console.log(kittens);
})
