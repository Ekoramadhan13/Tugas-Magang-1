const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Post = sequelize.define("posts", {
  title: DataTypes.STRING,
  content: DataTypes.TEXT
});

module.exports = Post;

