import mongoose from 'mongoose';
const { Schema } = mongoose;

// defining the schema 
const CategorySchema = new Schema({
  title: String, // String is shorthand for {type: String}
  description: String,
  status: Boolean,
});
const Category = mongoose.model('Category', CategorySchema);   // model vaneko table hoo like sql ma 
export default Category