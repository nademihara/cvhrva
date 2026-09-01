package main

import (
	"embed"
	"io/fs"
	"log"
	"net/http"
	"os"

	"github.com/a-h/templ"
	"portori/views"
)

//go:embed dist/*
var distFS embed.FS

func setupServer() http.Handler {
	mux := http.NewServeMux()

	images := []views.Image{
		{Src: "/img/oguri.gif", Alt: "oguri"},
		{Src: "/img/pop.gif", Alt: "pop"},
		{Src: "/img/hewwo.gif", Alt: "hewwo"},
		{Src: "/img/arch.webp", Alt: "arch"},
		{Src: "/img/rin.webp", Alt: "rin"},
		{Src: "/img/womp.webp", Alt: "womp"},
		{Src: "/img/cook.webp", Alt: "cook"},
		{Src: "/img/mambo.webp", Alt: "mambo"},
	}

	// Dynamic HTML Render via Templ!
	mux.Handle("/", templ.Handler(views.IndexPage(images)))

	// API Endpoint
	mux.HandleFunc("/api/gallery", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.Write([]byte(`[
			{"src": "/img/oguri.gif", "alt": "oguri"},
			{"src": "/img/pop.gif", "alt": "pop"}
		]`))
	})

	// Static asset server (_astro, img, font)
	sub, err := fs.Sub(distFS, "dist")
	if err != nil {
		log.Fatal(err)
	}
	mux.Handle("/_astro/", http.FileServer(http.FS(sub)))
	mux.Handle("/img/", http.FileServer(http.FS(sub)))
	mux.Handle("/font/", http.FileServer(http.FS(sub)))

	return mux
}

func main() {
	handler := setupServer()

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("Server running on http://localhost:%s\n", port)
	if err := http.ListenAndServe(":"+port, handler); err != nil {
		log.Fatal(err)
	}
}
