import axios from "axios";
import React, { useEffect, useState } from "react";
import { Form, Modal, Button } from "react-bootstrap";

const Upload = ({ props1, handleCloseUpload1, id_doc }) => {
  const [doc_uat, setDoc1] = useState([]);

  useEffect(() => {
    if (id_doc) {
      fetchDataById(id_doc);
    }
  }, [id_doc]);

  const fetchDataById = async (id) => {
    try {
      const result = await axios.get(`http://localhost:3000/aplikasi/${id}`);
      // console.log({result});
      if (result.status === 200) {
        setDoc1(result.data.data.doc_uat);
      } else {
        alert("Data gagal diedit");
      }
    } catch (error) {
      console.log("ada error", error);
      return error;
    }
  };

  const onSubmit = async () => {
    const data = new FormData();
    data.append("doc_uat", doc_uat);
    const result = axios.put(`http://localhost:3000/uat/${id_doc}`, data);
    if (result.status === 200) {
      alert("Jenis file tidak sesuai");
      window.location.reload();
    } else {
      alert("File berhasil diupload");
      window.location.reload();
    }
  };

  return (
    <Modal show={props1} onHide={handleCloseUpload1} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Add Document</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form.Control type="hidden" name="id" value={id_doc} />
        <Form.Control
          type="file"
          placeholder="Text input"
          name="doc_uat"
          onChange={(e) => setDoc1(e.target.files[0])}
          multiple
        />
        Only .pdf file are allowed!
      </Modal.Body>
      <Modal.Footer>
        <Button variant="primary" type="submit" onClick={onSubmit}>
          Save
        </Button>
        <Button variant="secondary" onClick={handleCloseUpload1}>
          Cancel
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default Upload;
