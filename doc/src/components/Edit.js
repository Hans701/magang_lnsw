import axios from "axios";
import React, { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import { Button } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import swal from "sweetalert";

const Edit = ({ showEdit, handleCloseEdit, id_doc }) => {
  const [nama_apk, setApk] = useState("");

  useEffect(() => {
    if (id_doc) {
      fetchDataById(id_doc);
    }
  }, [id_doc]);

  const fetchDataById = async (id) => {
    try {
      const result = await axios.get(`http://localhost:3000/aplikasi/${id}`);
      console.log({ result });
      if (result.status === 200) {
        setApk(result.data.data.nama_apk);
      } else {
        alert("Data gagal diedit");
      }
    } catch (error) {
      console.log("ada error", error);
      return error;
    }
  };

  const handleEditAplikasi = async (payload) => {
    try {
      const result = await axios.put(
        `http://localhost:3000/aplikasi/${id_doc}`,
        payload
      );
      if (result.status === 200) {
        // alert("Data berhasil diedit");
        window.location.reload(false);
      } else {
        // alert("Data gagal diedit");
      }
      console.log(result);
    } catch (error) {
      console.log("ada error", error);
      return error;
    }
  };

  const editAplikasi = async (e) => {
    e.preventDefault();
    console.log("data tersimpan");
    if (nama_apk === "") {
      alert("nama tidak boleh kosong");
      return false;
    }
    const payload = {
      nama_apk,
    };

    handleEditAplikasi(payload, id_doc);
  };

  const handleSubmit = (id) => {
    swal({
      title: "Anda yakin mengedit data?",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((result) => {
      if (result) {
        swal("Data berhasil ditambahkan!", {
          icon: "success",
        });
        editAplikasi(id);
        
      } else {
        swal("Data gagal diedit!");
      }
    });
  };

  return (
    <div>
      <Modal show={showEdit} onHide={handleCloseEdit}>
        <Modal.Header closeButton>
          <Modal.Title>Form Edit Aplikasi</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form onSubmit={editAplikasi}>
            <div className="mb-3">
              <Form.Group className="mb-3" controlId="formBasicPassword">
                <Form.Label>Nama Aplikasi</Form.Label>
                <Form.Control type="hidden" name="id" value={id_doc} />
                <Form.Control
                  type="text"
                  placeholder="Text input"
                  name="apk"
                  onChange={(e) => setApk(e.target.value)}
                  value={nama_apk}
                />
              </Form.Group>
            </div>
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="warning" type="submit" onClick={handleSubmit}>
            Edit
          </Button>
          <Button variant="secondary" onClick={handleCloseEdit} type="button">
            Cancel
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Edit;
