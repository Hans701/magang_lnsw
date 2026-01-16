import express from "express";
import {
    getApp,
    getAppById,
    postApp,
    putApp,
    delApp,
} from "../controllers/Apk.js";

const routes = express.Router();

routes.get('/', (req, res) => {
    res.send('Assalamualaikum World');
})

routes.get('/aplikasi', getApp);
routes.get('/aplikasi/:id', getAppById);
routes.post('/aplikasi/', postApp);
routes.put('/aplikasi/:id', putApp);
routes.delete('/aplikasi/:id', delApp);

export default routes;