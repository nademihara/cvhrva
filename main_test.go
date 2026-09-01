package main

import (
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestServer(t *testing.T) {
	handler := setupServer()

	// Test static path /
	req := httptest.NewRequest("GET", "/", nil)
	rr := httptest.NewRecorder()
	handler.ServeHTTP(rr, req)

	if status := rr.Code; status != http.StatusOK {
		t.Errorf("Expected status 200 for /, got %d", status)
	}

	// Test API path /api/gallery
	reqAPI := httptest.NewRequest("GET", "/api/gallery", nil)
	rrAPI := httptest.NewRecorder()
	handler.ServeHTTP(rrAPI, reqAPI)

	if status := rrAPI.Code; status != http.StatusOK {
		t.Errorf("Expected status 200 for /api/gallery, got %d", status)
	}
}
