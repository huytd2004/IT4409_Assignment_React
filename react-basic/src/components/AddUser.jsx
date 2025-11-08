import React from 'react';

/**
 * Component thêm người dùng mới
 * @param {Function} onAdd - Callback để truyền thông tin user mới lên component cha
 */
function AddUser({ onAdd }) {
  // State kiểm soát việc hiển thị/ẩn modal thêm user
  const [adding, setAdding] = React.useState(false);
  
  // State lưu thông tin user đang nhập
  const [user, setUser] = React.useState({
    name: "",
    username: "",
    email: "",
    address: { street: "", suite: "", city: "" },
    phone: "",
    website: "",
  });

  /**
   * Xử lý thay đổi giá trị input
   * - Nếu là trường address (street, suite, city): cập nhật nested object
   * - Nếu là trường thường: cập nhật trực tiếp
   */
  const handleChange = (e) => {
    const { id, value } = e.target;

    // Kiểm tra xem có phải trường address không
    if (["street", "suite", "city"].includes(id)) {
      // Cập nhật nested object address (Deep Copy)
      setUser({
        ...user,  // Sao chép toàn bộ user
        address: { ...user.address, [id]: value },  // Sao chép address và cập nhật trường cụ thể
      });
    } else {
      // Cập nhật trường thường
      setUser({ ...user, [id]: value });
    }
  };

  /**
   * Xử lý thêm user mới
   * - Validate: name và username bắt buộc
   * - Gọi callback onAdd để truyền data lên App
   * - Reset form và đóng modal
   */
  const handleAdd = () => {
    // Validation: kiểm tra các trường bắt buộc
    if (user.name === "" || user.username === "") {
      alert("Vui lòng nhập Name và Username!");
      return;
    }

    // Gọi callback để truyền user mới lên component cha (App)
    onAdd(user);

    // Reset form về trạng thái ban đầu
    setUser({
      name: "",
      username: "",
      email: "",
      address: { street: "", suite: "", city: "" },
      phone: "",
      website: "",
    });

    // Đóng modal
    setAdding(false);
  };

  return (
    <div>
      {/* Nút mở modal thêm user */}
      <button className="btn-primary" onClick={() => setAdding(true)}>Thêm người dùng</button>

      {/* Modal form thêm user - chỉ hiển thị khi adding = true */}
      {adding && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h4>Thêm người dùng</h4>

            {/* Các input field được controlled bởi state user */}
            <label htmlFor="name">Name:</label>
            <input
              id="name"
              type="text"
              value={user.name}
              onChange={handleChange}
            />

            <label htmlFor="username">Username:</label>
            <input
              id="username"
              type="text"
              value={user.username}
              onChange={handleChange}
            />

            <label htmlFor="email">Email:</label>
            <input
              id="email"
              type="email"
              value={user.email}
              onChange={handleChange}
            />

            <label htmlFor="street">Street:</label>
            <input
              id="street"
              type="text"
              value={user.address.street}
              onChange={handleChange}
            />

            <label htmlFor="suite">Suite:</label>
            <input
              id="suite"
              type="text"
              value={user.address.suite}
              onChange={handleChange}
            />

            <label htmlFor="city">City:</label>
            <input
              id="city"
              type="text"
              value={user.address.city}
              onChange={handleChange}
            />

            <label htmlFor="phone">Phone:</label>
            <input
              id="phone"
              type="text"
              value={user.phone}
              onChange={handleChange}
            />

            <label htmlFor="website">Website:</label>
            <input
              id="website"
              type="text"
              value={user.website}
              onChange={handleChange}
            />

            {/* Nút thêm user và hủy */}
            <button className="btn-primary" onClick={handleAdd}>Thêm người dùng</button>
            <button className="btn-secondary" onClick={() => setAdding(false)}>Hủy</button>
          </div>
        </div>
      )}
    </div>
  );
}
export default AddUser;