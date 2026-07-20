package com.hms.dao;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class DoctorDAOTest {
    @Test
    void testInstance() {
        DoctorDAO instance = new DoctorDAO();
        assertNotNull(instance);
    }
}
