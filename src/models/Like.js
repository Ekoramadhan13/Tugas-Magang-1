const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/database");

class Like extends Model {}

Like.init({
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
  modelName: "likes"
});

module.exports = Like;
