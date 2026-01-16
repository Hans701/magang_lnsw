import express from "express";
import cors from "cors";
import db from "./config/database.js";
import route from "./routes/routes.js";
import Doc from "./models/Doc.js";
import { upload, uploadmi, uploadum } from "./controllers/Apk.js";
import fs from "fs";

const app = express();
app.use(express.json());
app.use(cors());
app.use(route);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Upload file Uat
app.put("/uat/:id", upload.array("doc_uat"), async (req, res) => {
  const files = req.files.map((file) => {
    return file.filename;
  });
  if (!files) {
    res.status(400).send("Please upload a file!");
  } else {
    const data = await Doc.findOne({ where: { id: req.params.id } });
    if (data.doc_uat === null) {
      await Doc.update({ doc_uat: files }, { where: { id: req.params.id } });
    } else {
      await Doc.update(
        { doc_uat: data.doc_uat.concat(files) },
        { where: { id: req.params.id } }
      );
    }
  }
});

// Upload file Um
app.put("/um/:id", uploadum.array("doc_um"), async (req, res) => {
  const files = req.files.map((file) => {
    return file.filename;
  });
  res.send(files);
  if (!files) {
    res.status(400).send("Please upload a file!");
  } else {
    const data = await Doc.findOne({ where: { id: req.params.id } });
    if (data.doc_um === null) {
      await Doc.update({ doc_um: files }, { where: { id: req.params.id } });
    } else {
      await Doc.update(
        { doc_um: data.doc_um.concat(files) },
        { where: { id: req.params.id } }
      );
    }
  }
});

// Upload file Mi
app.put("/mi/:id", uploadmi.array("doc_mi"), async (req, res) => {
  const files = req.files.map((file) => {
    return file.filename;
  });
  res.send(files);
  if (!files) {
    res.status(400).send("Please upload a file!");
  } else {
    const data = await Doc.findOne({ where: { id: req.params.id } });
    if (data.doc_mi === null) {
      await Doc.update({ doc_mi: files }, { where: { id: req.params.id } });
    } else {
      await Doc.update(
        { doc_mi: data.doc_mi.concat(files) },
        { where: { id: req.params.id } }
      );
    }
  }
});

// Mendownload file uat
app.get("/aplikasi/uat/:id/:doc_uat", async (req, res) => {
  const data = await Doc.findOne({ where: { id: req.params.id } });
  const file = Object.values(data.doc_uat);
  fs.createReadStream("./uploads/uat/" + req.params["doc_uat"]).pipe(res);
});

// Mendownload file um
app.get("/aplikasi/um/:id/:doc_um", async (req, res) => {
  const data = await Doc.findOne({ where: { id: req.params.id } });
  const file = Object.values(data.doc_um);
  fs.createReadStream("./uploads/um/" + req.params["doc_um"]).pipe(res);
});

// Mendownload file mi
app.get("/aplikasi/mi/:id/:doc_mi", async (req, res) => {
  const data = await Doc.findOne({ where: { id: req.params.id } });
  const file = Object.values(data.doc_mi);
  fs.createReadStream("./uploads/mi/" + req.params["doc_mi"]).pipe(res);
});

//delete file uat
app.put("/aplikasi/uat/:id/:doc_uat", async (req, res) => {
  const data = await Doc.findOne({ where: { id: req.params.id } });
  const file = Object.values(data.doc_uat).length;
  for (let i = 0; i < file; i++) {
    if (data.doc_uat[i] === req.params["doc_uat"]) {
      if (data.doc_uat.length === 1) {
        fs.unlink("./uploads/uat/" + data.doc_uat[i], (err) => {
          Doc.update({ doc_uat: null }, { where: { id: req.params.id } });
        });
      } else {
        fs.unlink("./uploads/uat/" + data.doc_uat[i], (err) => {
          const del = data.doc_uat.splice(i, 1);
          Doc.update(
            { doc_uat: data.doc_uat },
            { where: { id: req.params.id } }
          );
        });
      }
    }
  }
});

//delete file um
app.put("/aplikasi/um/:id/:doc_um", async (req, res) => {
  const data = await Doc.findOne({ where: { id: req.params.id } });
  const file = Object.values(data.doc_um).length;
  for (let i = 0; i < file; i++) {
    if (data.doc_um[i] === req.params["doc_um"]) {
      if (data.doc_um.length === 1) {
        fs.unlink("./uploads/um/" + data.doc_um[i], (err) => {
          Doc.update({ doc_um: null }, { where: { id: req.params.id } });
        });
      } else {
        fs.unlink("./uploads/um/" + data.doc_um[i], (err) => {
          const del = data.doc_um.splice(i, 1);
          Doc.update({ doc_um: data.doc_um }, { where: { id: req.params.id } });
        });
      }
    }
  }
});

//delete file mi
app.put("/aplikasi/mi/:id/:doc_mi", async (req, res) => {
  const data = await Doc.findOne({ where: { id: req.params.id } });
  const file = Object.values(data.doc_mi).length;
  for (let i = 0; i < file; i++) {
    if (data.doc_mi[i] === req.params["doc_mi"]) {
      if (data.doc_mi.length === 1) {
        fs.unlink("./uploads/mi/" + data.doc_mi[i], (err) => {
          Doc.update({ doc_mi: null }, { where: { id: req.params.id } });
        });
      } else {
        fs.unlink("./uploads/mi/" + data.doc_mi[i], (err) => {
          const del = data.doc_mi.splice(i, 1);
          Doc.update({ doc_mi: data.doc_mi }, { where: { id: req.params.id } });
        });
      }
    }
  }
});

db.authenticate()
  .then(() => console.log("Connection has been established successfully."))
  .catch((err) => console.log("Unable to connect to the database:", err));

app.listen(3000, function () {
  console.log("Server started on port 3000");
});
