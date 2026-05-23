import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Role = sequelize.define("roles", {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
});

export default Role;
