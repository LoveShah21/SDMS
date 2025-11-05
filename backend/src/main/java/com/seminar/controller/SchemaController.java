package com.seminar.controller;

import com.seminar.model.ColumnMetadata;
import com.seminar.model.TableMetadata;
import com.seminar.service.DatabaseService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/schema")
@Tag(name = "Schema Management", description = "Database schema introspection APIs")
@CrossOrigin(origins = "http://localhost:3000")
public class SchemaController {

    @Autowired
    private DatabaseService databaseService;

    @GetMapping("/tables")
    @Operation(summary = "Get all tables", description = "Retrieve metadata for all tables in the database")
    public ResponseEntity<List<TableMetadata>> getAllTables() {
        List<TableMetadata> tables = databaseService.getAllTables();
        return ResponseEntity.ok(tables);
    }

    @GetMapping("/{tableName}/columns")
    @Operation(summary = "Get table columns", description = "Retrieve column metadata for a specific table")
    public ResponseEntity<List<ColumnMetadata>> getTableColumns(@PathVariable String tableName) {
        List<ColumnMetadata> columns = databaseService.getTableColumns(tableName);
        return ResponseEntity.ok(columns);
    }
}