package com.hms.dao;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class SpecialistDAOTest {
    @Test
    void testInstance() {
        SpecialistDAO instance = new SpecialistDAO();
        assertNotNull(instance);
    }
}
