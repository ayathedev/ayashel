package com.aya.shell.backend;

import android.content.Context;
import android.content.pm.PackageManager;
import org.json.JSONObject;
import java.util.HashMap;
import java.util.Iterator;
import java.util.Map;

/**
 * Maps ROM extensions to emulator package names.
 */
public class EmulatorMapper {
    private Map<String, String> mapping = new HashMap<>();
    private SettingsManager settings;

    public EmulatorMapper(SettingsManager settings) {
        this.settings = settings;
        load();
    }

    private void load() {
        try {
            JSONObject json = new JSONObject(settings.getEmulatorMappingJson());
            Iterator<String> keys = json.keys();
            while (keys.hasNext()) {
                String key = keys.next();
                mapping.put(key, json.getString(key));
            }
        } catch (Exception e) {
            // Default mapping
            mapping.put("gba", "com.retroarch");
            mapping.put("nds", "com.dsemu.drastic");
            mapping.put("iso", "org.ppsspp.ppsspp");
        }
    }

    public String getPackageFor(String ext) {
        return mapping.get(ext.toLowerCase());
    }

    public boolean isInstalled(Context context, String pkg) {
        if (pkg == null) return false;
        try {
            context.getPackageManager().getPackageInfo(pkg, 0);
            return true;
        } catch (PackageManager.NameNotFoundException e) {
            return false;
        }
    }

    public void setMapping(String ext, String pkg) {
        mapping.put(ext.toLowerCase(), pkg);
        save();
    }

    private void save() {
        settings.setEmulatorMappingJson(new JSONObject(mapping).toString());
    }
}
