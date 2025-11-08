import React from 'react';

/**
 * Component form tìm kiếm người dùng
 * @param {Function} onChangeValue - Callback để truyền giá trị tìm kiếm lên component cha
 */
export default function SearchForm({ onChangeValue }) { 
    return ( 
    <div className="search-form">
      <input 
        type="text" 
        placeholder="Tìm theo name, username" 
        // Mỗi khi người dùng gõ, gọi onChangeValue để cập nhật từ khóa tìm kiếm
        onChange={(e) => onChangeValue(e.target.value)} 
      /> 
    </div>
  ); 
} 
