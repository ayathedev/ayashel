package com.aya.shell.backend;

import android.app.AlertDialog;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import com.aya.shell.model.RomModel;
import java.io.File;

/**
 * Launches ROMs via Android intents.
 */
public class RomLauncher {
    private Context context;
    private EmulatorMapper mapper;

    public RomLauncher(Context context, EmulatorMapper mapper) {
        this.context = context;
        this.mapper = mapper;
    }

    public void launch(RomModel rom) {
        String pkg = mapper.getPackageFor(rom.getExtension());
        if (pkg == null || !mapper.isInstalled(context, pkg)) {
            new AlertDialog.Builder(context)
                .setTitle("AyaShell")
                .setMessage("Emulator not installed for " + rom.getExtension())
                .setPositiveButton("OK", null)
                .show();
            return;
        }

        try {
            Intent intent = new Intent(Intent.ACTION_VIEW);
            intent.setDataAndType(Uri.fromFile(new File(rom.getPath())), "application/octet-stream");
            intent.setPackage(pkg);
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            context.startActivity(intent);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
