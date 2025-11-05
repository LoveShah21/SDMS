package com.seminar.dto;

import java.util.List;
import java.util.Map;

public class QueryRequest {
    private String sql;
    private List<Object> parameters;
    private Map<String, Object> data;

    public QueryRequest() {
    }

    public QueryRequest(String sql) {
        this.sql = sql;
    }

    // Getters and Setters
    public String getSql() {
        return sql;
    }

    public void setSql(String sql) {
        this.sql = sql;
    }

    public List<Object> getParameters() {
        return parameters;
    }

    public void setParameters(List<Object> parameters) {
        this.parameters = parameters;
    }

    public Map<String, Object> getData() {
        return data;
    }

    public void setData(Map<String, Object> data) {
        this.data = data;
    }
}