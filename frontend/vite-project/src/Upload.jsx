import  { useState } from "react";
import axios from "axios";

function Upload() {
  const [file, setFile] = useState(null);
  const [imageUrl, setImageUrl] = useState("");

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append("image", file);

    const res = await axios.post("http://localhost:5000/upload", formData);
    setImageUrl(res.data.imageUrl);
  };
  console.log("Current imageUrl:", imageUrl);
  return (
    <div>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload</button>

      {imageUrl && <img src={imageUrl} alt="uploaded" width="300" />}
    </div>
  );
}

export default Upload;