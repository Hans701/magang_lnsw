import { Sequelize } from "sequelize";

//import database connection
import db from "../config/database.js"

const {DataTypes} = Sequelize;

const Doc = db.define('web_doc_management', {
    id_doc:{
        type:DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
        field: 'id'
    },
    nama_apk:{
        type:DataTypes.STRING,
    },
    doc_uat:{  
        type:DataTypes.JSON
    },
    doc_um:{
        type:DataTypes.JSON
    },
    doc_mi:{
        type:DataTypes.JSON
    },
    created_at:{
        type:DataTypes.DATE
    },
    updated_at:{
        type:DataTypes.DATE
    }
}, {
    schema: 'magang',
    freezeTableName: true,
    timestamps: true,
    underscored: true
})

export default Doc
