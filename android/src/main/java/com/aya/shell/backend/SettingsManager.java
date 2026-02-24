package com.aya.shell.backend;

import android.content.Context;
import android.content.SharedPreferences;
import java.util.HashSet;
import java.util.Set;

/**
 * Manages AyaShell settings and persistence.
 */
public class SettingsManager {
    private static final String PREFS_NAME = "AyaShellPrefs";
    private static final String KEY_FOLDERS = "rom_folders";
    private static final String KEY_MAPPING = "emulator_mapping";
    private static final String KEY_ACCENT = "accent_color";
    private static final String KEY_AUTO_RESCAN = "auto_rescan";
    private static final String KEY_SHOW_HIDDEN = "show_hidden";

    private SharedPreferences prefs;

    public SettingsManager(Context context) {
        prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
    }

    public Set<String> getRomFolders() {
        return prefs.getStringSet(KEY_FOLDERS, new HashSet<String>());
    }

    public void setRomFolders(Set<String> folders) {
        prefs.edit().putStringSet(KEY_FOLDERS, folders).apply();
    }

    public String getEmulatorMappingJson() {
        return prefs.getString(KEY_MAPPING, "{}");
    }

    public void setEmulatorMappingJson(String json) {
        prefs.edit().putString(KEY_MAPPING, json).apply();
    }

    public String getAccentColor() {
        return prefs.getString(KEY_ACCENT, "#4CC2FF");
    }

    public void setAccentColor(String color) {
        prefs.edit().putString(KEY_ACCENT, color).apply();
    }

    public boolean isAutoRescanEnabled() {
        return prefs.getBoolean(KEY_AUTO_RESCAN, true);
    }

    public void setAutoRescan(boolean enabled) {
        prefs.edit().putBoolean(KEY_AUTO_RESCAN, enabled).apply();
    }

    public boolean showHiddenFiles() {
        return prefs.getBoolean(KEY_SHOW_HIDDEN, false);
    }

    public void setShowHidden(boolean show) {
        prefs.edit().putBoolean(KEY_SHOW_HIDDEN, show).apply();
    }
}
