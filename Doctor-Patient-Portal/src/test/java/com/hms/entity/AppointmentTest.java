package com.hms.entity;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class AppointmentTest {
    @Test
    void testInstance() {
        Appointment instance = new Appointment();
        assertNotNull(instance);
    }
}
