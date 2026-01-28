const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    index: true //  speeds up search by name
  },
  email: {
    type: String,
    unique: true,
    index: true //  speeds up login
  },
  password: String,
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user"
  }
});

//  compound index (real-world optimization)
userSchema.index({ name: 1, email: 1 });

module.exports = mongoose.model("User", userSchema);
