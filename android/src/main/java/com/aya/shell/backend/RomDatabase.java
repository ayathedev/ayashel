package com.aya.shell.backend;

import android.content.Context;
import com.aya.shell.model.RomModel;
import org.json.JSONArray;
import org.json.JSONObject;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

/**
 * Lightweight JSON-based database for ROMs.
 */
public class RomDatabase {
    private static final String DB_NAME = "roms.json";
    private Context context;

    public RomDatabase(Context context) {
        this.context = context;
    }

    public synchronized void saveRoms(List<RomModel> roms) {
        try {
            JSONArray array = new JSONArray();
            for (RomModel rom : roms) {
                JSONObject obj = new JSONObject();
                obj.put("title", rom.getTitle());
                obj.put("path", rom.getPath());
                obj.put("extension", rom.getExtension());
                obj.put("system", rom.getSystem());
                obj.put("boxArtPath", rom.getBoxArtPath());
                array.put(obj);
            }
            FileOutputStream fos = context.openFileOutput(DB_NAME, Context.MODE_PRIVATE);
            fos.write(array.toString().getBytes(StandardCharsets.UTF_8));
            fos.close();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public synchronized List<RomModel> loadRoms() {
        List<RomModel> roms = new ArrayList<>();
        try {
            File file = new File(context.getFilesDir(), DB_NAME);
            if (!file.exists()) return roms;
            FileInputStream fis = context.openFileInput(DB_NAME);
            byte[] data = new byte[(int) file.length()];
            fis.read(data);
            fis.close();
            String json = new String(data, StandardCharsets.UTF_8);
            JSONArray array = new JSONArray(json);
            for (int i = 0; i < array.length(); i++) {
                JSONObject obj = array.getJSONObject(i);
                RomModel rom = new RomModel(
                    obj.getString("title"),
                    obj.getString("path"),
                    obj.getString("extension"),
                    obj.getString("system")
                );
                rom.setBoxArtPath(obj.optString("boxArtPath", null));
                roms.add(rom);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return roms;
    }
}
