package com.hms.db;

import java.sql.Connection;
import java.sql.DriverManager;
import jakarta.annotation.PreDestroy;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class DBConnection {

    private static Connection conn;
    private static final ExecutorService executor = Executors.newVirtualThreadPerTaskExecutor();

    public static Connection getConn() {
        return executor.submit(() -> {
            try {
                //step:1 for connection - load the driver class 
                Class.forName("org.h2.Driver");
                
                //step:2- create a connection
                conn = DriverManager.getConnection("jdbc:h2:mem:testdb;DB_CLOSE_DELAY=-1;MODE=MySQL","root","wasim");
                
            } catch (Exception e) {
                e.printStackTrace();
                // TODO: handle exception
            }
            
            return conn;
        }).get();
    }

    @PreDestroy
    public static void shutdown() {
        executor.shutdownNow();
    }
}