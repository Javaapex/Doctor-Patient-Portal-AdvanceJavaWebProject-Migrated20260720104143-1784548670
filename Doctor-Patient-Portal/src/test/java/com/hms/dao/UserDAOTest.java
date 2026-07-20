package com.hms.dao;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class UserDAOTest {
    @Test
    void testInstance() {
        UserDAO instance = new UserDAO();
        assertNotNull(instance);
    }
}
