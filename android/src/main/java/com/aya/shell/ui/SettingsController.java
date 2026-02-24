package com.aya.shell.ui;

import android.view.View;
import android.widget.Button;
import android.widget.CheckBox;
import android.widget.TextView;
import com.aya.shell.R;
import com.aya.shell.backend.SettingsManager;

/**
 * Manages the Settings Screen.
 */
public class SettingsController {
    private View screen;
    private SettingsManager settings;
    private CheckBox autoRescan, showHidden;
    private Button saveBtn;
    private OnSettingsClosedListener listener;

    public interface OnSettingsClosedListener {
        void onSettingsClosed();
    }

    public SettingsController(View screen, SettingsManager settings, OnSettingsClosedListener listener) {
        this.screen = screen;
        this.settings = settings;
        this.listener = listener;
        
        autoRescan = screen.findViewById(R.id.settings_auto_rescan);
        showHidden = screen.findViewById(R.id.settings_show_hidden);
        saveBtn = screen.findViewById(R.id.settings_save_btn);
        
        saveBtn.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                save();
                if (SettingsController.this.listener != null) SettingsController.this.listener.onSettingsClosed();
            }
        });
    }

    public void show() {
        autoRescan.setChecked(settings.isAutoRescanEnabled());
        showHidden.setChecked(settings.showHiddenFiles());
        screen.setVisibility(View.VISIBLE);
        saveBtn.requestFocus();
    }

    public void hide() {
        screen.setVisibility(View.GONE);
    }

    private void save() {
        settings.setAutoRescan(autoRescan.isChecked());
        settings.setShowHidden(showHidden.isChecked());
    }
}
