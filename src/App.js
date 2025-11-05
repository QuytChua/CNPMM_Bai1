import React, { useState } from "react";
import "./App.css";
import avatar from "./assets/avatar.svg";

function App() {
  const [selectedImage, setSelectedImage] = useState(avatar);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(imageUrl);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Thông tin cá nhân</h1>
        <img src={selectedImage} alt="Ảnh đại diện" className="avatar" />
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="avatar-input"
          id="avatar-input"
        />
        <label htmlFor="avatar-input" className="avatar-upload-button">
          Chọn ảnh đại diện
        </label>

        <div className="info-list">
          <div className="info-item">
            <span className="label">👤 Họ và tên: </span>
            <span>Nguyễn Quốc Tuấn</span>
          </div>
          <div className="info-item">
            <span className="label">📅 Ngày sinh: </span>
            <span>12/06/2004</span>
          </div>
          <div className="info-item">
            <span className="label">📧 Email: </span>
            <span>nguyennquoctuann1122@gmail.com</span>
          </div>
          <div className="info-item">
            <span className="label">💼 Công việc: </span>
            <span>Sinh viên</span>
          </div>
        </div>

        <button>Liên hệ tôi</button>
      </header>
    </div>
  );
}

export default App;
