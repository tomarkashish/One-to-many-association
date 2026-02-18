const express = require('express');
const sequelize = require('./config/database');
const User = require('./models/user.model');
const Post = require('./models/post.model');
const userRoutes = require('./routes/user.routes');

const app = express();
app.use(express.json());
//one to many
User.hasMany(Post);
Post.belongsTo(User);

app.use('/users', userRoutes);

async function start() {
  await sequelize.sync({ force: true });
  app.listen(3000, () => {
    console.log("Server running on port 3000");
  });
}

start();
