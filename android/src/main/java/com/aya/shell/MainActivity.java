package com.aya.shell;

import android.app.Activity;
import android.os.Bundle;
import android.view.KeyEvent;
import android.view.View;
import android.widget.TextView;
import com.aya.shell.backend.*;
import com.aya.shell.model.RomModel;
import com.aya.shell.ui.*;
import java.util.List;
import java.util.Set;

/**
 * Main Activity for AyaShell.
 */
public class MainActivity extends Activity {
    private SettingsManager settings;
    private RomDatabase db;
    private RomScanner scanner;
    private EmulatorMapper mapper;
    private RomLauncher launcher;

    private HomeScreenController homeController;
    private GameDetailsController detailsController;
    private SettingsController settingsController;

    private TextView timeView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        // Backend init
        settings = new SettingsManager(this);
        db = new RomDatabase(this);
        scanner = new RomScanner();
        mapper = new EmulatorMapper(settings);
        launcher = new RomLauncher(this, mapper);

        // UI init
        timeView = findViewById(R.id.top_bar_time);
        
        detailsController = new GameDetailsController(findViewById(R.id.details_panel), new GameDetailsController.OnActionRequestedListener() {
            @Override
            public void onLaunch(RomModel rom) {
                launcher.launch(rom);
            }

            @Override
            public void onBack() {
                detailsController.hide();
            }
        });

        settingsController = new SettingsController(findViewById(R.id.settings_screen), settings, new SettingsController.OnSettingsClosedListener() {
            @Override
            public void onSettingsClosed() {
                settingsController.hide();
                startScan(); // Rescan if settings changed
            }
        });

        homeController = new HomeScreenController(findViewById(R.id.main_content), new HomeScreenController.OnRomSelectedListener() {
            @Override
            public void onRomSelected(RomModel rom) {
                detailsController.show(rom);
            }
        });

        // Initial load
        List<RomModel> cached = db.loadRoms();
        if (!cached.isEmpty()) {
            homeController.updateRoms(cached);
        }

        if (settings.isAutoRescanEnabled()) {
            startScan();
        }
    }

    private void startScan() {
        Set<String> folders = settings.getRomFolders();
        if (folders.isEmpty()) {
            // Default folder if none selected
            // folders.add("/storage/emulated/0/Roms");
        }
        scanner.scan(folders, settings.showHiddenFiles(), new RomScanner.ScanListener() {
            @Override
            public void onScanFinished(final List<RomModel> roms) {
                runOnUiThread(new Runnable() {
                    @Override
                    public void run() {
                        db.saveRoms(roms);
                        homeController.updateRoms(roms);
                    }
                });
            }
        });
    }

    @Override
    public boolean onKeyDown(int keyCode, KeyEvent event) {
        if (keyCode == KeyEvent.KEYCODE_BACK || keyCode == KeyEvent.KEYCODE_BUTTON_B) {
            if (findViewById(R.id.details_panel).getVisibility() == View.VISIBLE) {
                detailsController.hide();
                return true;
            }
            if (findViewById(R.id.settings_screen).getVisibility() == View.VISIBLE) {
                settingsController.hide();
                return true;
            }
        }
        if (keyCode == KeyEvent.KEYCODE_MENU || keyCode == KeyEvent.KEYCODE_BUTTON_START) {
            settingsController.show();
            return true;
        }
        return super.onKeyDown(keyCode, event);
    }
}
