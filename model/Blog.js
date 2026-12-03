import mongoose from 'mongoose';
const { Schema } = mongoose;

// defining the schema 
const blogSchema = new Schema({
  title: String, // String is shorthand for {type: String}
  author: String,
  body: String,
  status: Boolean,
  likes: Number
});
const Blog = mongoose.model('Blog', blogSchema);   // model vaneko table hoo like sql ma 
export default Blog