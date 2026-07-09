import  mongoose  from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
          minlength: 6
  },
role: {
      type: String,
      enum: ["admin", "customer"],
      default: "customer"
    }
},{timestamps: true});




export const userModel = mongoose.model('User', UserSchema);
