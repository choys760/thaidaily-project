package com.thaidaily.app;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** 알림 시간이 되면 알림을 띄우고 다음 날을 예약. 재부팅·업데이트 후에도 다시 예약. */
public class ReminderReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        String a = intent.getAction();
        if (Reminder.ACTION_FIRE.equals(a)) {
            Reminder.show(context);
        }
        Reminder.schedule(context);
    }
}
