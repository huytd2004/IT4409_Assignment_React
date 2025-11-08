import React from 'react';
import SearchForm from './components/SearchForm.jsx';
import ResultTable from './components/ResultTable.jsx';
import AddUser from './components/AddUser.jsx';
import './App.css';

/**
 * Component chính của ứng dụng - Quản lý User
 * Chức năng: Tìm kiếm, thêm, sửa, xóa người dùng
 */
function App() { 
  // State lưu từ khóa tìm kiếm từ SearchForm
  const [kw, setKeyword] = React.useState(""); 
  
  // State lưu thông tin user mới được thêm từ AddUser
  // null = chưa có user mới, object = có user mới cần thêm vào bảng
  const [newUser, setNewUser] = React.useState(null); 
  
  return ( 
    <div> 
      {/* Component tìm kiếm - truyền hàm setKeyword để nhận từ khóa */}
      <SearchForm onChangeValue={setKeyword} /> 
      
      {/* Component thêm user - truyền hàm setNewUser để nhận user mới */}
      <AddUser onAdd={setNewUser} /> 
      
      {/* Component hiển thị bảng user */}
      <ResultTable 
        keyword={kw}  // Truyền từ khóa tìm kiếm
        user={newUser}  // Truyền user mới để thêm vào bảng
        onAdded={() => setNewUser(null)}  // Callback để reset newUser sau khi đã thêm
      /> 
    </div> 
  ); 
} 

export default App
