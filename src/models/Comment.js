const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/database");

class Comment extends Model {}

Comment.init({
  content: DataTypes.TEXT,
  postId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  sequelize,
  modelName: "comments"
});

module.exports = Comment;
