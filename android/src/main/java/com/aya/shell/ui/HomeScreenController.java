package com.aya.shell.ui;

import android.content.Context;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.HorizontalScrollView;
import android.widget.LinearLayout;
import android.widget.TextView;
import com.aya.shell.R;
import com.aya.shell.model.RomModel;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Manages the Home Screen UI.
 */
public class HomeScreenController {
    private Context context;
    private LinearLayout container;
    private OnRomSelectedListener listener;

    public interface OnRomSelectedListener {
        void onRomSelected(RomModel rom);
    }

    public HomeScreenController(View rootView, OnRomSelectedListener listener) {
        this.context = rootView.getContext();
        this.container = rootView.findViewById(R.id.home_rows_container);
        this.listener = listener;
    }

    public void updateRoms(List<RomModel> roms) {
        container.removeAllViews();
        Map<String, List<RomModel>> grouped = new HashMap<>();
        for (RomModel rom : roms) {
            String system = rom.getSystem();
            if (!grouped.containsKey(system)) {
                grouped.put(system, new ArrayList<RomModel>());
            }
            grouped.get(system).add(rom);
        }

        for (String system : grouped.keySet()) {
            addRow(system, grouped.get(system));
        }
    }

    private void addRow(String title, List<RomModel> roms) {
        LayoutInflater inflater = LayoutInflater.from(context);
        View rowView = inflater.inflate(R.layout.home_row, container, false);
        
        TextView titleView = rowView.findViewById(R.id.row_title);
        titleView.setText(title.toUpperCase());
        
        LinearLayout tilesContainer = rowView.findViewById(R.id.row_tiles_container);
        for (final RomModel rom : roms) {
            View tile = inflater.inflate(R.layout.rom_tile, tilesContainer, false);
            TextView tView = tile.findViewById(R.id.tile_title);
            TextView sView = tile.findViewById(R.id.tile_system);
            tView.setText(rom.getTitle());
            sView.setText(rom.getSystem());
            
            tile.setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View v) {
                    if (listener != null) listener.onRomSelected(rom);
                }
            });

            tile.setOnFocusChangeListener(new View.OnFocusChangeListener() {
                @Override
                public void onFocusChange(View v, boolean hasFocus) {
                    if (hasFocus) {
                        v.animate().scaleX(1.05f).scaleY(1.05f).setDuration(150).start();
                        v.findViewById(R.id.tile_container).setBackgroundColor(0xFF2C3138);
                    } else {
                        v.animate().scaleX(1.0f).scaleY(1.0f).setDuration(150).start();
                        v.findViewById(R.id.tile_container).setBackgroundColor(0xFF1A1D22);
                    }
                }
            });
            
            tilesContainer.addView(tile);
        }
        
        container.addView(rowView);
    }
}
