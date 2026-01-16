import Doc from "../models/Doc.js";
import multer from "multer";
import fs from "fs";

export const getApp = async (req, res) => {
  // let data = await Product.findAll();

  await Doc.findAll({ order: [["nama_apk", "ASC"]] })
    .then(async (data) => {
      res.json({
        Message: "Hello World app",
        data: data,
      });
    })
    .catch((err) => {
      console.log(err);
      res.sendStatus(500).json({
        Message: "Hello error app",
        data: err,
      });
    });
};

export const getAppById = async (req, res) => {
  let id = req.params.id;

  await Doc.findOne({
    where: {
      id: id,
    },
  }).then(async (data) => {
    res.json({
      Message: "Hello World app",
      data: data,
    });
  });
};

export const postApp = async (req, res) => {
  let data = req.body;
  let id = req.params.id;
  await Doc.create(data, { where: { id: id } })
    .then(async (response) => {
      res.json({
        Message: "Hello World app",
        data: response,
      });
    })
    .catch((err) => {
      res.json({
        Message: "Hello error app",
        data: data,
      });
    });

  let result = await Doc.findAll();
};

export const putApp = async (req, res) => {
  let id = req.params.id;
  let data = req.body;

  await Doc.update(data, {
    where: {
      id: id,
    },
  })
    .then(async (response) => {
      await Doc.findOne({
        where: {
          id: id_doc,
        },
      })
        .then(async (data) => {
          res.json({
            Message: message,
            data: data,
          });
        })
        .catch((err) => {
          res.json({
            Message: "Hello World gagal",
            data: err,
          });
        });
    })
    .catch((err) => {
      res.json({
        Message: "Hello World gagal app",
        data: data,
      });
    });
};

export const delApp = async (req, res) => {
  let id = req.params.id;
  let data = await Doc.findOne({
    where: {
      id: id,
    },
  });
  console.log(data.doc_uat);
  await Doc.destroy({
    where: {
      id: id,
    },
  }).then((response) => {
    if (data.doc_uat == null) {
      console.log("data null");
    } else {
      for (let i = 0; i < data.doc_uat.length; i++) {
        fs.unlink("./uploads/uat/" + data.doc_uat[i], (err) => {
          if (err) throw err;
          console.log("File deleted!");
        });
      }
    }
    if (data.doc_um == null) {
      console.log("data null");
    } else {
      for (let i = 0; i < data.doc_um.length; i++) {
        fs.unlink("./uploads/um/" + data.doc_um[i], (err) => {
          if (err) throw err;
          console.log("File deleted!");
        });
      }
    }
    if (data.doc_mi == null) {
      console.log("data null");
    } else {
      for (let i = 0; i < data.doc_mi.length; i++) {
        fs.unlink("./uploads/mi/" + data.doc_mi[i], (err) => {
          if (err) throw err;
          console.log("File deleted!");
        });
      }
    }

    res.json({
      Message: "Hello World deleteProduct berhasil",
      data: id,
    });
  });
};

export const storageUpload = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads/uat");
  },
  filename: (req, file, cb) => {
    const mimeExtension = {
      "application/pdf": ".pdf",
    };
    cb(null, Date.now() + "_" + file.originalname);
  },
});

export const upload = multer({
  storage: storageUpload,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(null, false);
      return cb(new Error("Only .pdf file are allowed!"));
    }
  },
});

export const storageUploadum = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads/um");
  },
  filename: (req, file, cb) => {
    const mimeExtension = {
      "application/pdf": ".pdf",
    };
    cb(null, Date.now() + "_" + file.originalname);
  },
});

export const uploadum = multer({
  storage: storageUploadum,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(null, false);
      return cb(new Error("Only .pdf file are allowed!"));
    }
  },
});

export const storageUploadmi = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads/mi");
  },
  filename: (req, file, cb) => {
    const mimeExtension = {
      "application/pdf": ".pdf",
    };
    cb(null, Date.now() + "_" + file.originalname);
  },
});

export const uploadmi = multer({
  storage: storageUploadmi,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(null, false);
      return cb(new Error("Only .pdf file are allowed!"));
    }
  },
});
