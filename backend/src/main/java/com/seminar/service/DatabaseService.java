package com.seminar.service;

import com.seminar.model.ColumnMetadata;
import com.seminar.model.ForeignKeyMetadata;
import com.seminar.model.TableMetadata;
import com.seminar.dto.QueryResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.sql.*;
import java.util.*;

@Service
public class DatabaseService {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public List<TableMetadata> getAllTables() {
        List<TableMetadata> tables = new ArrayList<>();
        
        try (Connection connection = jdbcTemplate.getDataSource().getConnection()) {
            DatabaseMetaData metaData = connection.getMetaData();
            
            try (ResultSet rs = metaData.getTables(null, "public", "%", new String[]{"TABLE"})) {
                while (rs.next()) {
                    String tableName = rs.getString("TABLE_NAME");
                    String tableType = rs.getString("TABLE_TYPE");
                    
                    TableMetadata table = new TableMetadata(tableName, tableType);
                    table.setColumns(getTableColumns(tableName, metaData));
                    table.setPrimaryKeys(getPrimaryKeys(tableName, metaData));
                    table.setForeignKeys(getForeignKeys(tableName, metaData));
                    
                    tables.add(table);
                }
            }
        } catch (SQLException e) {
            throw new RuntimeException("Error retrieving table metadata", e);
        }
        
        return tables;
    }

    public List<ColumnMetadata> getTableColumns(String tableName) {
        try (Connection connection = jdbcTemplate.getDataSource().getConnection()) {
            DatabaseMetaData metaData = connection.getMetaData();
            return getTableColumns(tableName, metaData);
        } catch (SQLException e) {
            throw new RuntimeException("Error retrieving columns for table: " + tableName, e);
        }
    }

    private List<ColumnMetadata> getTableColumns(String tableName, DatabaseMetaData metaData) throws SQLException {
        List<ColumnMetadata> columns = new ArrayList<>();
        
        try (ResultSet rs = metaData.getColumns(null, "public", tableName, "%")) {
            while (rs.next()) {
                ColumnMetadata column = new ColumnMetadata();
                column.setColumnName(rs.getString("COLUMN_NAME"));
                column.setDataType(rs.getString("TYPE_NAME"));
                column.setNullable(rs.getInt("NULLABLE") == DatabaseMetaData.columnNullable);
                column.setDefaultValue(rs.getString("COLUMN_DEF"));
                column.setColumnSize(rs.getInt("COLUMN_SIZE"));
                column.setDecimalDigits(rs.getInt("DECIMAL_DIGITS"));
                
                columns.add(column);
            }
        }
        
        return columns;
    }

    private List<String> getPrimaryKeys(String tableName, DatabaseMetaData metaData) throws SQLException {
        List<String> primaryKeys = new ArrayList<>();
        
        try (ResultSet rs = metaData.getPrimaryKeys(null, "public", tableName)) {
            while (rs.next()) {
                primaryKeys.add(rs.getString("COLUMN_NAME"));
            }
        }
        
        return primaryKeys;
    }

    private List<ForeignKeyMetadata> getForeignKeys(String tableName, DatabaseMetaData metaData) throws SQLException {
        List<ForeignKeyMetadata> foreignKeys = new ArrayList<>();
        
        try (ResultSet rs = metaData.getImportedKeys(null, "public", tableName)) {
            while (rs.next()) {
                ForeignKeyMetadata fk = new ForeignKeyMetadata();
                fk.setColumnName(rs.getString("FKCOLUMN_NAME"));
                fk.setReferencedTable(rs.getString("PKTABLE_NAME"));
                fk.setReferencedColumn(rs.getString("PKCOLUMN_NAME"));
                fk.setConstraintName(rs.getString("FK_NAME"));
                
                foreignKeys.add(fk);
            }
        }
        
        return foreignKeys;
    }

    public QueryResponse executeQuery(String sql, List<Object> parameters) {
        long startTime = System.currentTimeMillis();
        QueryResponse response = new QueryResponse();
        
        try {
            if (sql.trim().toUpperCase().startsWith("SELECT")) {
                return executeSelectQuery(sql, parameters, startTime);
            } else {
                return executeUpdateQuery(sql, parameters, startTime);
            }
        } catch (DataAccessException e) {
            response.setSuccess(false);
            response.setMessage("SQL Error: " + e.getMessage());
            response.setExecutionTime(System.currentTimeMillis() - startTime);
            return response;
        }
    }

    private QueryResponse executeSelectQuery(String sql, List<Object> parameters, long startTime) {
        QueryResponse response = new QueryResponse();
        
        List<Map<String, Object>> results = jdbcTemplate.queryForList(sql, 
            parameters != null ? parameters.toArray() : new Object[0]);
        
        response.setSuccess(true);
        response.setData(results);
        response.setRowCount(results.size());
        
        if (!results.isEmpty()) {
            response.setColumns(new ArrayList<>(results.get(0).keySet()));
        }
        
        response.setExecutionTime(System.currentTimeMillis() - startTime);
        response.setMessage("Query executed successfully");
        
        return response;
    }

    private QueryResponse executeUpdateQuery(String sql, List<Object> parameters, long startTime) {
        QueryResponse response = new QueryResponse();
        
        int rowsAffected = jdbcTemplate.update(sql, 
            parameters != null ? parameters.toArray() : new Object[0]);
        
        response.setSuccess(true);
        response.setRowCount(rowsAffected);
        response.setExecutionTime(System.currentTimeMillis() - startTime);
        response.setMessage(rowsAffected + " row(s) affected");
        
        return response;
    }

    public List<Map<String, Object>> getTableData(String tableName, int page, int size, String sortBy, String sortDir) {
        String sql = "SELECT * FROM " + tableName;
        
        if (sortBy != null && !sortBy.isEmpty()) {
            sql += " ORDER BY " + sortBy + " " + (sortDir != null ? sortDir : "ASC");
        }
        
        sql += " LIMIT ? OFFSET ?";
        
        return jdbcTemplate.queryForList(sql, size, page * size);
    }

    public int getTableRowCount(String tableName) {
        return jdbcTemplate.queryForObject("SELECT COUNT(*) FROM " + tableName, Integer.class);
    }
}