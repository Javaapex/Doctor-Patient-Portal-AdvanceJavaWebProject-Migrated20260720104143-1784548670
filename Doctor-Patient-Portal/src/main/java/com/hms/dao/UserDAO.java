package com.hms.dao;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

import com.hms.entity.User;

public class UserDAO {

    private final Connection conn;

    public UserDAO(Connection conn) {
        this.conn = conn;
    }

    public boolean userRegister(User user) {
        boolean f = false;

        try {
            String sql = "insert into user_details(full_name, email, password) values(?,?,?)";

            try (PreparedStatement pstmt = conn.prepareStatement(sql)) {
                pstmt.setString(1, user.getFullName());
                pstmt.setString(2, user.getEmail());
                pstmt.setString(3, user.getPassword());

                pstmt.executeUpdate();

                f = true;
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

        return f;
    }

    public User loginUser(String email, String password) {
        User user = null;

        try {
            String sql = "select * from user_details where email=? and password=?";

            try (PreparedStatement pstmt = conn.prepareStatement(sql)) {
                pstmt.setString(1, email);
                pstmt.setString(2, password);

                try (ResultSet resultSet = pstmt.executeQuery()) {
                    if (resultSet.next()) {
                        user = new User();

                        user.setId(resultSet.getInt("id"));
                        user.setFullName(resultSet.getString("full_name"));
                        user.setEmail(resultSet.getString("email"));
                        user.setPassword(resultSet.getString("password"));
                    }
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

        return user;
    }

    public boolean checkOldPassword(int userId, String oldPassword) {
        boolean f = false;

        try {
            String sql = "select * from user_details where id=? and password=?";
            try (PreparedStatement pstmt = conn.prepareStatement(sql)) {
                pstmt.setInt(1, userId);
                pstmt.setString(2, oldPassword);

                try (ResultSet resultSet = pstmt.executeQuery()) {
                    f = resultSet.next();
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

        return f;
    }

    public boolean changePassword(int userId, String newPassword) {
        boolean f = false;

        try {
            String sql = "update user_details set password=? where id=?";
            try (PreparedStatement pstmt = conn.prepareStatement(sql)) {
                pstmt.setString(1, newPassword);
                pstmt.setInt(2, userId);

                pstmt.executeUpdate();

                f = true;
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

        return f;
    }
}