// this is okay/Done ✅
const mongoose = require('mongoose');

main().catch(err => console.log(err));

async function main() {
  // Use the newUrlParser and useUnifiedTopology options in the connect method
  await mongoose.connect('mongodb://127.0.0.1:27017/test', { useNewUrlParser: true, useUnifiedTopology: true });

  // Define the kitty schema
  const kittySchema = new mongoose.Schema({
    name: String
  });

  // Define a method for the schema
  kittySchema.methods.speak = function () {
    var greeting = this.name
    console.log(greeting);
  }
  
  // Create a Kitten model from the schema
  const Kitten = mongoose.model('Kitten', kittySchema);

  // Create a kitten instance
  const harrykitty = new Kitten({ name: 'harryKitty' });
  console.log(harrykitty.name); // 'harryKitty'

  

  // Save the kitten to the database
  await harrykitty.save();

  // Call the speak method
  harrykitty.speak();

  // Find kittens with the name 'harryKitty'
  const kittens = await Kitten.find({ name: 'harryKitty' });
  console.log(kittens);

  // Close the connection
  mongoose.connection.close();
}
