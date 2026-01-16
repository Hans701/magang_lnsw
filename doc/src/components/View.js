import axios from "axios";
import React, { useEffect, useState } from "react";
import { Form, Modal, Button } from "react-bootstrap";
import swal from "sweetalert";

const View = ({ propsView, handleCloseV, id_doc }) => {
  const [doc_uat, setDoc1] = useState([]);
  const [doc_um, setDoc2] = useState([]);
  const [doc_mi, setDoc3] = useState([]);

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
        setDoc2(result.data.data.doc_um);
        setDoc3(result.data.data.doc_mi);
      } else {
        alert("Data gagal diedit");
      }
    } catch (error) {
      console.log("ad\vscode-workspace-trusta error", error);
      return error;
    }
  };

  const uat = () => {
    return (
      <table className="table">
        <thead className="tab">
          <tr>
            <th scope="col" className="text-center" colSpan={2}>
              Dokumen UAT
            </th>
          </tr>
        </thead>
        <tbody>
          {/* ✅ check if array before calling `map()` */}
          {Array.isArray(doc_uat)
            ? doc_uat.map((doc, index) => {
                const downloadUat = () => {
                  axios.get(
                    `http://localhost:3000/aplikasi/uat/${id_doc}/${doc}`,
                    {
                      responseType: "blob",
                    }
                  );                  
                };

                const deleteUat = () => {
                  axios.put(
                    `http://localhost:3000/aplikasi/uat/${id_doc}/${doc}`
                  );
                };

                const handleClick = (id) => {
                  swal({
                    title: "Anda yakin menghapus file ini?",
                    icon: "warning",
                    buttons: true,
                    dangerMode: true,
                  }).then((willDelete) => {
                    if (willDelete) {
                      swal("Data berhasil dihapus!", {
                        icon: "success",
                      });
                      deleteUat(id);
                      window.location.reload();                      
                    } else {
                      swal("Data gagal dihapus!");
                    }
                  });
                };

                return (
                  <tr key={index}>
                    <th className="table-secondary" scope="row">
                      {doc}
                    </th>
                    <td className="table-secondary">
                      <Button variant="primary" onClick={downloadUat}>
                        Download
                      </Button>{" "}
                      <Button variant="danger" onClick={handleClick}>
                        Delete
                      </Button>
                    </td>
                  </tr>
                );
              })
            : null}
        </tbody>
      </table>
    );
  };

  const um = () => {
    return (
      <table className="table">
        <thead className="tab">
          <tr>
            <th scope="col" className="text-center" colSpan={2}>
              Dokumen User Manual
            </th>
          </tr>
        </thead>
        <tbody>
          {/* ✅ check if array before calling `map()` */}
          {Array.isArray(doc_um)
            ? doc_um.map((doc, index) => {
                const downloadUm = () => {
                  axios.get(
                    `http://localhost:3000/aplikasi/um/${id_doc}/${doc}`,
                    {
                      responseType: "blob",
                    }
                  );
                };

                const deleteUm = () => {
                  axios.put(
                    `http://localhost:3000/aplikasi/um/${id_doc}/${doc}`
                  );
                };

                const handleClick = (id) => {
                  swal({
                    title: "Anda yakin menghapus file ini?",
                    icon: "warning",
                    buttons: true,
                    dangerMode: true,
                  }).then((willDelete) => {
                    if (willDelete) {
                      swal("Data berhasil dihapus!", {
                        icon: "success",
                      });
                      deleteUm(id);
                      window.location.reload();
                    } else {
                      swal("Data gagal dihapus!");
                    }
                  });
                };

                return (
                  <tr key={index}>
                    <th className="table-secondary" scope="row">
                      {doc}
                    </th>
                    <td className="table-secondary">
                      <Button variant="primary" onClick={downloadUm}>
                        Download
                      </Button>{" "}
                      <Button variant="danger" onClick={handleClick}>
                        Delete
                      </Button>
                    </td>
                  </tr>
                );
              })
            : null}
        </tbody>
      </table>
    );
  };

  const mi = () => {
    return (
      <table className="table">
        <thead className="tab">
          <tr>
            <th scope="col" className="text-center" colSpan={2}>
              Dokumen Manual Instalasi
            </th>
          </tr>
        </thead>
        <tbody>
          {/* ✅ check if array before calling `map()` */}
          {Array.isArray(doc_mi)
            ? doc_mi.map((doc, index) => {
                const downloadMi = () => {
                  axios.get(
                    `http://localhost:3000/aplikasi/mi/${id_doc}/${doc}`,
                    {
                      responseType: "blob",
                    }
                  );
                };

                const deleteMi = () => {
                  axios.put(
                    `http://localhost:3000/aplikasi/mi/${id_doc}/${doc}`
                  );
                };

                const handleClick = (id) => {
                  swal({
                    title: "Anda yakin menghapus file ini?",
                    icon: "warning",
                    buttons: true,
                    dangerMode: true,
                  }).then((willDelete) => {
                    if (willDelete) {
                      swal("Data berhasil dihapus!", {
                        icon: "success",
                      });
                      deleteMi(id);
                      window.location.reload();
                    } else {
                      swal("Data gagal dihapus!");
                    }
                  });
                };

                return (
                  <tr key={index}>
                    <th className="table-secondary" scope="row">
                      {doc}
                    </th>
                    <td className="table-secondary">
                      <Button variant="primary" onClick={downloadMi}>
                        Download
                      </Button>{" "}
                      <Button variant="danger" onClick={handleClick}>
                        Delete
                      </Button>
                    </td>
                  </tr>
                );
              })
            : null}
        </tbody>
      </table>
    );
  };

  return (
    <Modal show={propsView} onHide={handleCloseV} size="xl">
      <Modal.Header closeButton>
        <Modal.Title>Documents</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form.Control type="hidden" name="id" value={id_doc} />
        <br></br>
        {uat()}
        <br></br>
        {um()}
        <br></br>
        {mi()}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleCloseV}>
          Cancel
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default View;
