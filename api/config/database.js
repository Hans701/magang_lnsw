// import { Sequelize } from "sequelize";

// const db = new Sequelize('nswdbgen2', 'devgen2', 'R@has14', {
//     host: '10.239.9.12',
//     dialect: 'postgres',
//     port: 5432,
//     logging: console.log,
// })

// export default db;

import { Sequelize } from "sequelize";

const db = new Sequelize('postgres', 'postgres', '123', {
    host: 'localhost',
    dialect: 'postgres',
    port: 5432,
    logging: console.log,
})

export default db;
