 import axios from "axios";
import React, { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import Add from "./Add.js";
import Edit from "./Edit.js";
import Navbar from "./Navbar";
import UploadUat from "./Upload_1";
import UploadUm from "./Upload_2";
import UploadMi from "./Upload.js";
import View from "./View.js";
import swal from "sweetalert";
import { Card } from "react-bootstrap";
import {CircularProgressbar} from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

// Radial separators
// import RadialSeparators from "./RadialSeparators";

const Table = () => {
  const [aplikasi, setAplikasi] = useState([]);
  const [id_doc, setId] = useState();

  const fetchData = async () => {
    try {
      const result = await axios.get("http://localhost:3000/aplikasi", {
        headers: {
          "content-type": "application/json",
        },
      });
      if (result.status === 200) {
        setAplikasi(result.data.data);
      } else {
        console.log("http request terjadi error");
      }
    } catch (error) {
      console.log("error", error);
      return error;
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // FUNCTION BUTTON DELETE
  const deleteAplikasi = async (id_doc) => {
    try {
      const result = await axios.delete(
        `http://localhost:3000/aplikasi/${id_doc}`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (result.status === 200) {
        fetchData();
      } else {
        alert("Data gagal dihapus");
      }
    } catch (error) {
      console.log("ada error", error);
      return error;
    }
  };

  const handleClick = (id) => {
    swal({
      title: "Anda yakin menghapus data?",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) { 
        swal("Data berhasil dihapus!", {
          icon: "success",
        });
        deleteAplikasi(id);
        fetchData();
      } else {
        swal("Data gagal dihapus!");
      }
    });
  };

  //BUTTON EDIT & DELETE
  const renderAction = (params) => {
    return (
      <div type="button">
        <Button
          variant="warning"
          size="sm"
          onClick={() => {
            setId(params.id_doc);
            handleShowEdit();
          }}
        >
          <i className="bi bi-pencil-square">Edit</i>
        </Button>
        {"  "}
        <Button
          variant="danger"
          size="sm"
          onClick={() => handleClick(params.id_doc)}
        >
          <i className="bi bi-trash"></i>Delete
        </Button>
        {" "}
        <Button 
          variant="success" 
          size="sm" 
          onClick={() =>{
            setId(params.id_doc); 
            handleShowV();
          }}
        >
          <i className="bi bi-folder"></i>View
        </Button>
      </div>
    );
  };

  //BUTTON UNGGAH FILE
  const renderAction1 = (params) => {
    return (
      <div type="button">
        <Button
          className="btn btn-secondary btn-sm btn-center"
          onClick={() => {
            setId(params.id_doc);
            handleShowUpload1();
          }}
        >
          <i className="bi bi-filetype-pdf">Unggah</i>
        </Button>
      </div>
    );
  };
  const renderAction2 = (params) => {
    return (
      <div type="button">
        <button
          className="btn btn-secondary btn-sm btn-center"
          onClick={() => {
            setId(params.id_doc);
            handleShowUpload2();
          }}
        >
          <i className="bi bi-filetype-pdf">Unggah</i>
        </button>
      </div>
    );
  };
  const renderAction3 = (params) => {
    return (
      <div type="button">
        <button
          className="btn btn-secondary btn-sm btn-center"
          onClick={() => {
            setId(params.id_doc);
            handleShowUpload();
          }}
        >
          <i className="bi bi-filetype-pdf">Unggah</i>
        </button>
      </div>
    );
  };

  // Fungsi button Modal ADD
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // Fungsi button Modal EDIT
  const [showEdit, setShowEdit] = useState(false);
  const handleCloseEdit = () => setShowEdit(false);
  const handleShowEdit = () => setShowEdit(true);

  // Fungsi button Modal UNGGAH FILE
  const [props, setUpload] = useState(false);
  const handleCloseUpload = () => setUpload(false);
  const handleShowUpload = () => setUpload(true);
  const [props2, setUpload2] = useState(false);
  const handleCloseUpload2 = () => setUpload2(false);
  const handleShowUpload2 = () => setUpload2(true);
  const [props1, setUpload1] = useState(false);
  const handleCloseUpload1 = () => setUpload1(false);
  const handleShowUpload1 = () => setUpload1(true);

  // Fungsi button Modal View
  const [propsView, setView] = useState(false);
  const handleCloseV = () => setView(false);
  const handleShowV = () => setView(true);

  return (
    <div className="bg">
      <Navbar />
      <div className="container-fluid">
        <br />
        <Card>
          <Card.Body>
            {/* Fungsi Memanggil Component ADD */}
            <Add
              show={show}
              handleClose={handleClose}
              // handleSubmitAplikasi={handleSubmitAplikasi}
              fetchData={fetchData}
            />
            {/* Fungsi Memanggil Component EDIT */}
            <Edit
              showEdit={showEdit}
              handleCloseEdit={handleCloseEdit}
              id_doc={id_doc}
            />
            {/* Fungsi Memanggil Component Upload File */}
            <UploadUat
              props1={props1}
              handleCloseUpload1={handleCloseUpload1}
              id_doc={id_doc}
            />
            <UploadUm
              props2={props2}
              handleCloseUpload2={handleCloseUpload2}
              id_doc={id_doc}
            />
            <UploadMi
              props={props}
              handleCloseUpload={handleCloseUpload}
              id_doc={id_doc}
            />

            <View
              propsView={propsView}
              handleCloseV={handleCloseV}
              id_doc={id_doc}
            />

            <div className="container">
              <br />
              <div className="d-grid gap-2 d-sm-flex justify-content-sm-end">
                {/* Button ADD */}
                <Button variant="primary" onClick={handleShow}>
                  <i className="bi bi-plus">Add</i>
                </Button>
                <br />
              </div>
              <br />
              {/* TABEL */}
              <table className="table">
                <thead className="tab">
                  <tr>
                    <th scope="col" className="text-center">
                      No.
                    </th>
                    <th scope="col" className="text-center">
                      Nama Aplikasi
                    </th>
                    <th scope="col" className="text-center">
                      UAT
                    </th>
                    <th scope="col" className="text-center">
                      User Manual
                    </th>
                    <th scope="col" className="text-center">
                      Manual Instalasi
                    </th>
                    <th scope="col" className="text-center">
                      Progress
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {aplikasi.map((value, index) => {
                    let progress = 0;
                    if (!!value.doc_uat && !!value.doc_um && !!value.doc_mi) {
                      progress = 100;
                    } else if (
                      (!!value.doc_uat && (!!value.doc_um || !!value.doc_mi)) ||
                      (!!value.doc_um && !!value.doc_mi)
                    ) {
                      progress = 66;
                    } else if (
                      !!value.doc_uat ||
                      !!value.doc_um ||
                      !!value.doc_mi
                    ) {
                      progress = 33;                      
                    }

                    // Tanda File terpenuhi
                    let buttonuat;
                    let buttonum;
                    let buttonmi;
                    if (!!value.doc_uat) {
                      buttonuat = <h1><i className="bi bi-check-circle text-success"></i></h1>;                      
                    } else {
                      buttonuat = <h1><i className="bi bi-x-circle text-danger"></i></h1>;
                    }

                    if (!!value.doc_um) {
                      buttonum = <h1><i className="bi bi-check-circle text-success"></i></h1>;
                    } else {
                      buttonum = <h1><i className="bi bi-x-circle text-danger"></i></h1>;
                    }

                    if (!!value.doc_mi) {
                      buttonmi = <h1><i className="bi bi-check-circle text-success"></i></h1>;                    
                    } else {
                      buttonmi = <h1><i className="bi bi-x-circle text-danger"></i></h1>;
                    }

                    return (
                      <tr key={index}>
                        <th className="table-secondary text-center" scope="row">
                          {(index += 1)}
                        </th>
                        <td className="table-light">
                          {value.nama_apk} <br/>
                          {renderAction(value)} <br/>
                        </td>
                        <td className="text-center">
                          {renderAction1(value)} <br></br>
                          {buttonuat}
                        </td>
                        <td className="text-center">
                          {renderAction2(value)} <br></br>
                          {buttonum}
                        </td>
                        <td className="text-center">
                          {renderAction3(value)} <br></br>
                          {buttonmi}
                        </td>
                        <td className="text-center">
                          <div style={{ width: 85, height: 85 }}>
                            <CircularProgressbar value={progress} text={`${progress * 1}%`} />
                          </div>                      
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
};

export default Table;
