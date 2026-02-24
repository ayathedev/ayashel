package com.aya.shell.backend;

import android.os.AsyncTask;
import com.aya.shell.model.RomModel;
import java.io.File;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

/**
 * Scans directories for ROM files.
 */
public class RomScanner {
    private static final Set<String> SUPPORTED_EXTENSIONS = new HashSet<>(Arrays.asList(
        "gba", "gb", "gbc", "nes", "snes", "n64", "nds", "iso", "cso", "cue", "bin", "pbp", "chd"
    ));

    public interface ScanListener {
        void onScanFinished(List<RomModel> roms);
    }

    public void scan(final Set<String> folders, final boolean showHidden, final ScanListener listener) {
        new AsyncTask<Void, Void, List<RomModel>>() {
            @Override
            protected List<RomModel> doInBackground(Void... voids) {
                List<RomModel> results = new ArrayList<>();
                for (String folder : folders) {
                    File root = new File(folder);
                    if (root.exists() && root.isDirectory()) {
                        scanRecursive(root, results, showHidden);
                    }
                }
                return results;
            }

            @Override
            protected void onPostExecute(List<RomModel> romModels) {
                if (listener != null) listener.onScanFinished(romModels);
            }
        }.execute();
    }

    private void scanRecursive(File dir, List<RomModel> results, boolean showHidden) {
        File[] files = dir.listFiles();
        if (files == null) return;
        for (File file : files) {
            if (file.isHidden() && !showHidden) continue;
            if (file.isDirectory()) {
                scanRecursive(file, results, showHidden);
            } else {
                String name = file.getName();
                int dot = name.lastIndexOf('.');
                if (dot > 0) {
                    String ext = name.substring(dot + 1).toLowerCase();
                    if (SUPPORTED_EXTENSIONS.contains(ext)) {
                        String title = name.substring(0, dot);
                        String system = mapExtensionToSystem(ext);
                        results.add(new RomModel(title, file.getAbsolutePath(), ext, system));
                    }
                }
            }
        }
    }

    private String mapExtensionToSystem(String ext) {
        switch (ext) {
            case "gba": return "Game Boy Advance";
            case "gb": return "Game Boy";
            case "gbc": return "Game Boy Color";
            case "nes": return "NES";
            case "snes": return "Super Nintendo";
            case "n64": return "Nintendo 64";
            case "nds": return "Nintendo DS";
            case "iso":
            case "cso": return "PSP / PS2 / GameCube";
            case "pbp": return "PS1 / PSP";
            default: return "Other";
        }
    }
}
