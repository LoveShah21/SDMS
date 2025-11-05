package com.seminar.controller;

import com.seminar.dto.QueryRequest;
import com.seminar.dto.QueryResponse;
import com.seminar.service.DatabaseService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/ddl")
@Tag(name = "Data Definition", description = "DDL operations for database schema management")
@CrossOrigin(origins = "http://localhost:3000")
public class DDLController {

    @Autowired
    private DatabaseService databaseService;

    @PostMapping("/create-table")
    @Operation(summary = "Create table", description = "Create a new table with specified columns")
    public ResponseEntity<QueryResponse> createTable(@RequestBody QueryRequest request) {
        QueryResponse response = databaseService.executeQuery(request.getSql(), request.getParameters());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/alter-table")
    @Operation(summary = "Alter table", description = "Modify an existing table structure")
    public ResponseEntity<QueryResponse> alterTable(@RequestBody QueryRequest request) {
        QueryResponse response = databaseService.executeQuery(request.getSql(), request.getParameters());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/drop-table")
    @Operation(summary = "Drop table", description = "Delete a table from the database")
    public ResponseEntity<QueryResponse> dropTable(@RequestBody QueryRequest request) {
        QueryResponse response = databaseService.executeQuery(request.getSql(), request.getParameters());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/create-index")
    @Operation(summary = "Create index", description = "Create an index on specified columns")
    public ResponseEntity<QueryResponse> createIndex(@RequestBody QueryRequest request) {
        QueryResponse response = databaseService.executeQuery(request.getSql(), request.getParameters());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/drop-index")
    @Operation(summary = "Drop index", description = "Remove an index from the database")
    public ResponseEntity<QueryResponse> dropIndex(@RequestBody QueryRequest request) {
        QueryResponse response = databaseService.executeQuery(request.getSql(), request.getParameters());
        return ResponseEntity.ok(response);
    }
}