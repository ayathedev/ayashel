package com.aya.shell.ui;

import android.widget.ImageView;
import com.aya.shell.R;

/**
 * Controls the Akorn mascot sprite.
 */
public class AkornSpriteController {
    private ImageView imageView;

    public AkornSpriteController(ImageView imageView) {
        this.imageView = imageView;
        setIdle();
    }

    public void setIdle() {
        // In a real app, these would be actual drawable resources
        // imageView.setImageResource(R.drawable.akorn_idle);
    }

    public void setFocus() {
        // imageView.setImageResource(R.drawable.akorn_focus);
    }

    public void setLaunch() {
        // imageView.setImageResource(R.drawable.akorn_launch);
    }

    public void setError() {
        // imageView.setImageResource(R.drawable.akorn_error);
    }
}
