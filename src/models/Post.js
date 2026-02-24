const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/database");

class Post extends Model {}

Post.init({
  title: DataTypes.STRING,
  content: DataTypes.TEXT
}, {
  sequelize,
  modelName: "posts"
});

module.exports = Post;

