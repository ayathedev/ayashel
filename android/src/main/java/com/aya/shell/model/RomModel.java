package com.aya.shell.model;

/**
 * Data model for a ROM file.
 */
public class RomModel {
    private String title;
    private String path;
    private String extension;
    private String system;
    private String boxArtPath;
    private String description;
    private String developer;
    private int year;
    private String genre;

    public RomModel(String title, String path, String extension, String system) {
        this.title = title;
        this.path = path;
        this.extension = extension;
        this.system = system;
    }

    // Getters and Setters
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getPath() { return path; }
    public String getExtension() { return extension; }
    public String getSystem() { return system; }
    public String getBoxArtPath() { return boxArtPath; }
    public void setBoxArtPath(String boxArtPath) { this.boxArtPath = boxArtPath; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getDeveloper() { return developer; }
    public void setDeveloper(String developer) { this.developer = developer; }
    public int getYear() { return year; }
    public void setYear(int year) { this.year = year; }
    public String getGenre() { return genre; }
    public void setGenre(String genre) { this.genre = genre; }
}
