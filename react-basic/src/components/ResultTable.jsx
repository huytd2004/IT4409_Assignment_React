import React from 'react';

/**
 * Component hiển thị bảng danh sách người dùng
 * Chức năng: Hiển thị, tìm kiếm, sửa, xóa người dùng
 * @param {string} keyword - Từ khóa tìm kiếm
 * @param {Object} user - User mới được thêm từ AddUser component
 * @param {Function} onAdded - Callback được gọi sau khi thêm user thành công
 */
export default function ResultTable({ keyword, user, onAdded }) {
  // State lưu danh sách tất cả người dùng
  const [users, setUsers] = React.useState([]);
  
  // State kiểm soát trạng thái loading khi fetch API
  const [loading, setLoading] = React.useState(true);
  
  // State lưu thông tin user đang được chỉnh sửa
  // null = không có user nào đang sửa, object = có user đang được sửa
  const [editing, setEditing] = React.useState(null);

  /**
   * useEffect: Fetch danh sách user từ API khi component mount lần đầu
   * Dependencies: [] - chỉ chạy 1 lần khi component được render
   */
  React.useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);  // Lưu dữ liệu vào state
        setLoading(false);  // Tắt loading
      });
  }, []);

  /**
   * useEffect: Thêm user mới vào danh sách khi có user từ AddUser
   * Dependencies: [user] - chạy mỗi khi prop user thay đổi
   */
  React.useEffect(() => {
    if (user) {
      // Thêm user mới vào cuối danh sách với id = length + 1
      setUsers((prev) => [...prev, { ...user, id: prev.length + 1 }]);
      
      // Gọi callback để báo cho App biết đã thêm xong (reset newUser về null)
      onAdded?.(); // Optional chaining: chỉ gọi nếu onAdded tồn tại
    }
  }, [user]);

  /**
   * Sao chép dữ liệu user sang state editing để chỉnh sửa
   * Sử dụng Deep Copy để tránh thay đổi dữ liệu gốc trong bảng
   * @param {Object} user - User cần chỉnh sửa
   */
  function editUser(user) {
    // Deep Copy: sao chép cả object user và nested object address
    setEditing({ ...user, address: { ...user.address } });
  }

  /**
   * Cập nhật dữ liệu khi người dùng sửa trên form
   * @param {string} field - Tên trường cần cập nhật
   * @param {string} value - Giá trị mới
   */
  function handleEditChange(field, value) {
    // Kiểm tra xem có phải trường address không
    if (["street", "suite", "city"].includes(field)) {
      // Cập nhật nested object address
      setEditing({
        ...editing,
        address: { ...editing.address, [field]: value },
      });
    } else {
      // Cập nhật trường thường
      setEditing({ ...editing, [field]: value });
    }
  }

  /**
   * Lưu thông tin user sau khi chỉnh sửa
   * Sử dụng Array.map() để tìm và thay thế user có id trùng khớp
   */
  function saveUser() {
    // Duyệt qua mảng users, thay thế user có id trùng với editing
    setUsers((prev) => prev.map((u) => (u.id === editing.id ? editing : u)));
    
    // Đóng modal chỉnh sửa
    setEditing(null);
  }

  /**
   * Hủy chỉnh sửa và đóng modal
   */
  function cancelEdit() {
    setEditing(null);
  }

  /**
   * Xóa người dùng khỏi danh sách
   * Sử dụng Array.filter() để tạo mảng mới không chứa user có id cần xóa
   * @param {number} id - ID của user cần xóa
   */
  function removeUser(id) {
    // Giữ lại tất cả người dùng có id khác với id cần xóa
    setUsers((prev) => prev.filter((u) => u.id !== id));
  }

  /**
   * Lọc danh sách users theo từ khóa tìm kiếm
   * Tìm kiếm trong cả name và username (không phân biệt hoa thường)
   */
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(keyword.toLowerCase()) ||
      u.username.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <div>
      {/* Modal chỉnh sửa user - chỉ hiển thị khi editing khác null */}
      {editing && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h4>Sửa người dùng</h4>

            {/* Các input field được controlled bởi state editing */}
            <label htmlFor="name">Name:</label>
            <input
              id="name"
              type="text"
              value={editing.name}
              onChange={(e) => handleEditChange("name", e.target.value)}
            />

            <label htmlFor="username">Username:</label>
            <input
              id="username"
              type="text"
              value={editing.username}
              onChange={(e) => handleEditChange("username", e.target.value)}
            />

            <label htmlFor="email">Email:</label>
            <input
              id="email"
              type="email"
              value={editing.email}
              onChange={(e) => handleEditChange("email", e.target.value)}
            />

            <label htmlFor="street">Street:</label>
            <input
              id="street"
              type="text"
              value={editing.address?.street || ""}
              onChange={(e) => handleEditChange("street", e.target.value)}
            />

            <label htmlFor="suite">Suite:</label>
            <input
              id="suite"
              type="text"
              value={editing.address?.suite || ""}
              onChange={(e) => handleEditChange("suite", e.target.value)}
            />

            <label htmlFor="city">City:</label>
            <input
              id="city"
              type="text"
              value={editing.address?.city || ""}
              onChange={(e) => handleEditChange("city", e.target.value)}
            />

            <label htmlFor="phone">Phone:</label>
            <input
              id="phone"
              type="text"
              value={editing.phone || ""}
              onChange={(e) => handleEditChange("phone", e.target.value)}
            />

            <label htmlFor="website">Website:</label>
            <input
              id="website"
              type="text"
              value={editing.website || ""}
              onChange={(e) => handleEditChange("website", e.target.value)}
            />

            {/* Nút lưu và hủy */}
            <button className="btn-primary" onClick={saveUser}>Lưu</button>
            <button className="btn-secondary" onClick={cancelEdit}>Hủy</button>
          </div>
        </div>
      )}

      {/* Bảng hiển thị danh sách người dùng */}
      <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Username</th>
          <th>Email</th>
          <th>City</th>
          <th>Hành động</th>
        </tr>
      </thead>

      <tbody>
        {/* Render danh sách users đã được lọc */}
        {filteredUsers.map((u) => (
          <tr key={u.id}>
            <td>{u.id}</td>
            <td>{u.name}</td>
            <td>{u.username}</td>
            <td>{u.email}</td>
            {/* Optional chaining: hiển thị 'N/A' nếu address.city không tồn tại */}
            <td>{u.address?.city || 'N/A'}</td>
            <td>
              {/* Nút sửa và xóa */}
              <button className="btn-edit" onClick={() => editUser(u)}>Sửa</button>
              <button className="btn-delete" onClick={() => removeUser(u.id)}>Xóa</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
}
