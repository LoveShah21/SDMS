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
@RequestMapping("/query")
@Tag(name = "Raw Query Execution", description = "Execute raw SQL queries safely")
@CrossOrigin(origins = "http://localhost:3000")
public class QueryController {

    @Autowired
    private DatabaseService databaseService;

    @PostMapping("/execute")
    @Operation(summary = "Execute raw SQL", description = "Execute a parameterized SQL query")
    public ResponseEntity<QueryResponse> executeQuery(@RequestBody QueryRequest request) {
        QueryResponse response = databaseService.executeQuery(request.getSql(), request.getParameters());
        return ResponseEntity.ok(response);
    }
}