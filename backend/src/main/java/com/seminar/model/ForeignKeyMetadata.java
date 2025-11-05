package com.seminar.model;

public class ForeignKeyMetadata {
    private String columnName;
    private String referencedTable;
    private String referencedColumn;
    private String constraintName;

    public ForeignKeyMetadata() {
    }

    public ForeignKeyMetadata(String columnName, String referencedTable, String referencedColumn,
            String constraintName) {
        this.columnName = columnName;
        this.referencedTable = referencedTable;
        this.referencedColumn = referencedColumn;
        this.constraintName = constraintName;
    }

    // Getters and Setters
    public String getColumnName() {
        return columnName;
    }

    public void setColumnName(String columnName) {
        this.columnName = columnName;
    }

    public String getReferencedTable() {
        return referencedTable;
    }

    public void setReferencedTable(String referencedTable) {
        this.referencedTable = referencedTable;
    }

    public String getReferencedColumn() {
        return referencedColumn;
    }

    public void setReferencedColumn(String referencedColumn) {
        this.referencedColumn = referencedColumn;
    }

    public String getConstraintName() {
        return constraintName;
    }

    public void setConstraintName(String constraintName) {
        this.constraintName = constraintName;
    }
}