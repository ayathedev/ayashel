package com.aya.shell.model;

public class Game {
    private String id;
    private String title;
    private String developer;
    private String year;
    private String description;
    private String filePath;
    private String category;
    private String extension;
    private String bannerPath;
    private String iconPath;

    public Game(String title, String developer, String year, String category, String extension) {
        this.title = title;
        this.developer = developer;
        this.year = year;
        this.category = category;
        this.extension = extension;
    }

    // Getters and Setters
    public String getTitle() { return title; }
    public String getDeveloper() { return developer; }
    public String getYear() { return year; }
    public String getCategory() { return category; }
    public String getExtension() { return extension; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getFilePath() { return filePath; }
    public void setFilePath(String filePath) { this.filePath = filePath; }
    public String getBannerPath() { return bannerPath; }
    public void setBannerPath(String bannerPath) { this.bannerPath = bannerPath; }
}
