package com.aya.shell.ui;

import android.view.View;
import android.widget.Button;
import android.widget.ImageView;
import android.widget.TextView;
import com.aya.shell.R;
import com.aya.shell.model.RomModel;

/**
 * Manages the Game Details Panel.
 */
public class GameDetailsController {
    private View panel;
    private TextView title, system, description;
    private ImageView boxart;
    private Button launchBtn, backBtn;
    private AkornSpriteController akorn;
    private OnActionRequestedListener listener;

    public interface OnActionRequestedListener {
        void onLaunch(RomModel rom);
        void onBack();
    }

    public GameDetailsController(View panel, OnActionRequestedListener listener) {
        this.panel = panel;
        this.listener = listener;
        
        title = panel.findViewById(R.id.details_title);
        system = panel.findViewById(R.id.details_system);
        description = panel.findViewById(R.id.details_description);
        boxart = panel.findViewById(R.id.details_boxart);
        launchBtn = panel.findViewById(R.id.details_launch_btn);
        backBtn = panel.findViewById(R.id.details_back_btn);
        
        akorn = new AkornSpriteController((ImageView) panel.findViewById(R.id.details_akorn));
        
        backBtn.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                if (GameDetailsController.this.listener != null) GameDetailsController.this.listener.onBack();
            }
        });
    }

    public void show(final RomModel rom) {
        title.setText(rom.getTitle());
        system.setText(rom.getSystem().toUpperCase());
        description.setText(rom.getDescription() != null ? rom.getDescription() : "No description available.");
        
        launchBtn.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                if (listener != null) listener.onLaunch(rom);
            }
        });
        
        panel.setVisibility(View.VISIBLE);
        panel.setAlpha(0f);
        panel.animate().alpha(1f).setDuration(200).start();
        
        launchBtn.requestFocus();
        akorn.setFocus();
    }

    public void hide() {
        panel.animate().alpha(0f).setDuration(200).withEndAction(new Runnable() {
            @Override
            public void run() {
                panel.setVisibility(View.GONE);
            }
        }).start();
    }
}
