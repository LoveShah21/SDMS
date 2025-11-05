package com.seminar.controller;

import com.seminar.dto.QueryResponse;
import com.seminar.service.DatabaseService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/dml")
@Tag(name = "Data Manipulation", description = "CRUD operations on database tables")
@CrossOrigin(origins = "http://localhost:3000")
public class DMLController {

    @Autowired
    private DatabaseService databaseService;

    @GetMapping("/{tableName}")
    @Operation(summary = "Get table data", description = "Retrieve paginated data from a table")
    public ResponseEntity<Map<String, Object>> getTableData(
            @PathVariable String tableName,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String sortBy,
            @RequestParam(defaultValue = "ASC") String sortDir) {

        List<Map<String, Object>> data = databaseService.getTableData(tableName, page, size, sortBy, sortDir);
        int totalRows = databaseService.getTableRowCount(tableName);

        Map<String, Object> response = Map.of(
                "data", data,
                "totalRows", totalRows,
                "page", page,
                "size", size,
                "totalPages", (int) Math.ceil((double) totalRows / size));

        return ResponseEntity.ok(response);
    }

    @PostMapping("/{tableName}/insert")
    @Operation(summary = "Insert record", description = "Insert a new record into the specified table")
    public ResponseEntity<QueryResponse> insertRecord(
            @PathVariable String tableName,
            @RequestBody Map<String, Object> data) {

        StringBuilder sql = new StringBuilder("INSERT INTO ").append(tableName).append(" (");
        StringBuilder values = new StringBuilder(" VALUES (");

        List<Object> parameters = new java.util.ArrayList<>();

        int i = 0;
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            if (i > 0) {
                sql.append(", ");
                values.append(", ");
            }
            sql.append(entry.getKey());
            values.append("?");
            parameters.add(entry.getValue());
            i++;
        }

        sql.append(")").append(values).append(")");

        QueryResponse response = databaseService.executeQuery(sql.toString(), parameters);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{tableName}/update/{id}")
    @Operation(summary = "Update record", description = "Update a record in the specified table")
    public ResponseEntity<QueryResponse> updateRecord(
            @PathVariable String tableName,
            @PathVariable String id,
            @RequestBody Map<String, Object> data) {

        StringBuilder sql = new StringBuilder("UPDATE ").append(tableName).append(" SET ");
        List<Object> parameters = new java.util.ArrayList<>();

        int i = 0;
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            if (i > 0) {
                sql.append(", ");
            }
            sql.append(entry.getKey()).append(" = ?");
            parameters.add(entry.getValue());
            i++;
        }

        // Assume first column is the primary key
        sql.append(" WHERE ").append(getFirstColumnName(tableName)).append(" = ?");
        parameters.add(id);

        QueryResponse response = databaseService.executeQuery(sql.toString(), parameters);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{tableName}/delete/{id}")
    @Operation(summary = "Delete record", description = "Delete a record from the specified table")
    public ResponseEntity<QueryResponse> deleteRecord(
            @PathVariable String tableName,
            @PathVariable String id) {

        String sql = "DELETE FROM " + tableName + " WHERE " + getFirstColumnName(tableName) + " = ?";
        List<Object> parameters = List.of(id);

        QueryResponse response = databaseService.executeQuery(sql, parameters);
        return ResponseEntity.ok(response);
    }

    private String getFirstColumnName(String tableName) {
        // Simple implementation - in production, you'd want to get the actual primary
        // key
        return databaseService.getTableColumns(tableName).get(0).getColumnName();
    }
}