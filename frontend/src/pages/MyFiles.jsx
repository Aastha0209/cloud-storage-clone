import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";

function MyFiles() {
    const [files, setFiles] = useState([]);
    const [shareLink, setShareLink] = useState("");

    useEffect(() => {
        fetchFiles();
    }, []);

    const fetchFiles = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get(
                "/files/my-files",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setFiles(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const deleteFile = async (id) => {
        try {
            const token = localStorage.getItem("token");

            await API.delete(`/files/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            alert("File deleted successfully");
            fetchFiles();
        } catch (error) {
            console.error(error);
            alert("Delete failed");
        }
    };

    const shareFile = async (id) => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.post(
                `/files/share/${id}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setShareLink(response.data.shareLink);
        } catch (error) {
            console.error(error);
            alert("Share failed");
        }
    };

    const copyLink = () => {
        navigator.clipboard.writeText(shareLink);
        alert("Link copied");
    };

    const downloadFile = async (id, fileName) => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get(
                `/files/download/${id}`,
                {
                    responseType: "blob",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const url = window.URL.createObjectURL(
                new Blob([response.data])
            );

            const link = document.createElement("a");

            link.href = url;
            link.setAttribute("download", fileName);

            document.body.appendChild(link);

            link.click();

            link.remove();

            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error(error);
            alert("Download failed");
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

            <div style={{ padding: "30px" }}>
                <h1>My Files</h1>

                {shareLink && (
                    <div
                        style={{
                            background: "white",
                            padding: "15px",
                            borderRadius: "10px",
                            marginBottom: "20px",
                            boxShadow:
                                "0 2px 10px rgba(0,0,0,0.1)",
                        }}
                    >
                        <h3>Public Share Link</h3>

                        <input
                            type="text"
                            value={shareLink}
                            readOnly
                            style={{
                                width: "70%",
                                padding: "8px",
                            }}
                        />

                        <button
                            onClick={copyLink}
                            style={{
                                marginLeft: "10px",
                                padding: "8px 15px",
                            }}
                        >
                            Copy Link
                        </button>
                    </div>
                )}

                {files.length === 0 ? (
                    <p>No files uploaded.</p>
                ) : (
                    files.map((file) => (
                        <div
                            key={file.id}
                            style={{
                                background: "white",
                                padding: "20px",
                                marginBottom: "15px",
                                borderRadius: "10px",
                                boxShadow:
                                    "0 2px 10px rgba(0,0,0,0.1)",
                            }}
                        >
                            <h3>{file.original_name}</h3>

                            <p>
                                Size: {file.file_size} bytes
                            </p>

                            <button
                                onClick={() =>
                                    downloadFile(
                                        file.id,
                                        file.original_name
                                    )
                                }
                            >
                                Download
                            </button>

                            {" "}

                            <button
                                onClick={() =>
                                    shareFile(file.id)
                                }
                            >
                                Share
                            </button>

                            {" "}

                            <button
                                onClick={() =>
                                    deleteFile(file.id)
                                }
                            >
                                Delete
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default MyFiles;