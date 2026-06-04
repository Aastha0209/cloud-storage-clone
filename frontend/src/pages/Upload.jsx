import { useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";

function Upload() {
    const [file, setFile] = useState(null);
    const [message, setMessage] = useState("");

    const handleUpload = async () => {
        if (!file) {
            setMessage("Please select a file");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        try {
            const token = localStorage.getItem("token");

            const response = await API.post(
                "/files/upload",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            setMessage(response.data.message);
            setFile(null);
        } catch (error) {
            console.error(error);
            setMessage("Upload failed");
        }
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                backgroundColor: "#f5f7fa",
            }}
        >
            <Navbar />

            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    paddingTop: "50px",
                }}
            >
                <div
                    style={{
                        background: "white",
                        padding: "30px",
                        borderRadius: "10px",
                        width: "500px",
                        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                    }}
                >
                    <h1>Upload File</h1>

                    <input
                        type="file"
                        onChange={(e) =>
                            setFile(e.target.files[0])
                        }
                    />

                    <br />
                    <br />

                    {file && (
                        <p>
                            Selected File: {file.name}
                        </p>
                    )}

                    <button
                        onClick={handleUpload}
                        style={{
                            padding: "10px 20px",
                            backgroundColor: "#2563eb",
                            color: "white",
                            border: "none",
                            borderRadius: "5px",
                            cursor: "pointer",
                        }}
                    >
                        Upload
                    </button>

                    <p>{message}</p>
                </div>
            </div>
        </div>
    );
}

export default Upload;