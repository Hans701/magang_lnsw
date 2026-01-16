import React, { useState } from "react";
import axios from "axios";
import { Modal } from "react-bootstrap";
import { Button } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import swal from "sweetalert";

const Add = ({ show, handleClose, fetchData }) => {
  const [nama_apk, setApk] = useState("");

  const handleSubmitAplikasi = async (payload) => {
    try {
      const result = await axios.post(
        "http://localhost:3000/aplikasi",
        payload
      );
      if (result.status === 200) {
        // alert("Data berhasil ditambahkan");
        window.location.reload(false);
      }
    } catch (error) {
      console.log("ada error", error);
      return error;
    }
  };

  const saveAplikasi = (e) => {
    e.preventDefault();
    console.log("data berhasil ditambah");
    if (nama_apk === "") {
      alert("nama tidak boleh kosong");
      return false;
    }

    const payload = {
      nama_apk,
    };

    handleSubmitAplikasi(payload);
  };

  const handleSubmit = (payload, dispatch) => {
    swal({
      title: "Anda yakin menambahkan data?",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((result) => {
      if (result) {
        swal("Data berhasil ditambahkan!", {
          icon: "success",
        });
        saveAplikasi(payload);
        fetchData();
      } else {
        swal("Data gagal ditambahkan!");
      }
    });
  };

  return (
    <>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Form Add Aplikasi</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form onSubmit={saveAplikasi}>
            <div className="mb-3">
              <Form.Group className="mb-3" controlId="formBasicPassword">
                <Form.Label>Nama Aplikasi</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Text input"
                  onChange={(e) => setApk(e.target.value)}
                  value={nama_apk}
                />
              </Form.Group>
            </div>
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" type="submit" onClick={handleSubmit}>
            Save
          </Button>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Add;
