package com.hms.dao;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class AppointmentDAOTest {
    @Test
    void testInstance() {
        AppointmentDAO instance = new AppointmentDAO();
        assertNotNull(instance);
    }
}
